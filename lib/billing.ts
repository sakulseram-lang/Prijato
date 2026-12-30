// Platby přes GoPay. Cena je v lib/prices.ts, dny garance v lib/site.ts.
import { randomUUID } from 'node:crypto';
import { sendMail } from '@/lib/mail/send';
import { invitationEmail, paymentEmail } from '@/lib/mail/templates';
import { PRICE } from '@/lib/prices';
import { SITE } from '@/lib/site';

export const PLANS = ['matematika', 'cestina', 'komplet'] as const;
export type Plan = (typeof PLANS)[number];
export const isPlan = (x: unknown): x is Plan => PLANS.includes(x as Plan);
/** Cena v haléřích podle lib/prices.ts (jediné místo, kde se cena mění). */
export const amountHaler = (plan: Plan) => ({ matematika: PRICE.ma, cestina: PRICE.cz, komplet: PRICE.komplet })[plan] * 100;
export const PLAN_LABEL: Record<Plan, string> = { matematika: 'Přijato – Matematika', cestina: 'Přijato – Čeština', komplet: 'Přijato – Komplet' };
export const guaranteeDays = () => SITE.vraceniDni;
/** Konec sezóny přijímaček (výchozí 30. 6. následujícího školního roku). */
export function validUntil(now = new Date()): string {
  const env = process.env.SEASON_END; // YYYY-MM-DD
  if (env) return env;
  const y = now.getUTCMonth() >= 6 ? now.getUTCFullYear() + 1 : now.getUTCFullYear();
  return `${y}-06-30`;
}

/* ---------- GoPay (REST, bez knihovny) ----------
 * Klíče: GOPAY_GOID, GOPAY_CLIENT_ID, GOPAY_CLIENT_SECRET. Ostrý provoz zapíná GOPAY_OSTRA=1, jinak se platí jen zkušebně. */
const gopayApi = () => process.env.GOPAY_API ?? (process.env.GOPAY_OSTRA === '1' ? 'https://gate.gopay.cz/api' : 'https://gw.sandbox.gopay.com/api');
export const gopayOn = () => !!(process.env.GOPAY_GOID && process.env.GOPAY_CLIENT_ID && process.env.GOPAY_CLIENT_SECRET && process.env.SUPABASE_SERVICE_ROLE_KEY);
export const isPaymentId = (x: unknown): x is string => typeof x === 'string' && /^\d{1,20}$/.test(x);

async function gopay(path: string, init: RequestInit) {
  const r = await fetch(gopayApi() + path, { ...init, cache: 'no-store', signal: AbortSignal.timeout(12000) });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j) throw new Error(`GoPay ${r.status}`);
  return j;
}
async function gopayToken(): Promise<string> {
  const basic = Buffer.from(`${process.env.GOPAY_CLIENT_ID}:${process.env.GOPAY_CLIENT_SECRET}`).toString('base64');
  const j = await gopay('/oauth2/token', { method: 'POST', headers: { Accept: 'application/json', Authorization: `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=client_credentials&scope=payment-create' });
  return j.access_token;
}

/** Co se kupuje a komu se to odemkne. Do GoPay to neposíláme, uloží se do payment_events pod číslem platby. */
export type Order = { plan: Plan; payer_id: string; payer_email: string; beneficiary_id?: string; beneficiary_email?: string; parent_emails: string[]; amount: number; order_number: string };
const eventId = (id: string) => `gopay:${id}`;

/** Založí platbu a vrátí adresu platební brány. */
export async function createPayment(o: Omit<Order, 'amount' | 'order_number'>, origin: string): Promise<string> {
  const order: Order = { ...o, amount: amountHaler(o.plan), order_number: `PR${randomUUID().replaceAll('-', '').slice(0, 16)}` };
  const token = await gopayToken();
  const p = await gopay('/payments/payment', {
    method: 'POST', headers: { Accept: 'application/json', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      payer: { contact: { email: o.payer_email } }, target: { type: 'ACCOUNT', goid: Number(process.env.GOPAY_GOID) },
      amount: order.amount, currency: 'CZK', order_number: order.order_number, order_description: PLAN_LABEL[o.plan],
      items: [{ type: 'ITEM', name: PLAN_LABEL[o.plan], amount: order.amount, count: 1 }], lang: 'CS',
      callback: { return_url: `${origin}/api/gopay/navrat`, notification_url: `${origin}/api/gopay` },
    }),
  });
  const r = await sbAdmin('payment_events', { method: 'POST', body: JSON.stringify({ provider_event_id: eventId(String(p.id)), payload: order }) });
  if (!r.ok) throw new Error(`objednávka se neuložila (${r.status})`); // bez ní by po zaplacení nebylo co odemknout
  return p.gw_url;
}

/** Zjistí u GoPay skutečný stav platby a podle něj balíček odemkne, nebo po vrácení peněz zamkne. Volat jde opakovaně. */
export async function settlePayment(id: string): Promise<string | null> {
  const found = await sbAdmin(`payment_events?provider_event_id=eq.${encodeURIComponent(eventId(id))}&select=payload`);
  if (!found.ok) throw new Error(`db ${found.status}`);
  const o = (await found.json())[0]?.payload as Order | undefined;
  if (!o) return null;
  const s = await gopay(`/payments/payment/${id}`, { headers: { Accept: 'application/json', Authorization: `Bearer ${await gopayToken()}` } });
  if (String(s.id) !== id || s.order_number !== o.order_number || s.amount !== o.amount || s.currency !== 'CZK') { console.error('GoPay: platba nesedí s objednávkou', id); return null; }
  if (s.state === 'PAID') await unlock(id, o);
  if (s.state === 'REFUNDED') {
    const r = await sbAdmin(`subscriptions?provider_payment_id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ status: 'refunded' }) });
    if (!r.ok) throw new Error(`db ${r.status}`);
  }
  return s.state;
}

async function unlock(id: string, o: Order) {
  const r = await sbAdmin('subscriptions?on_conflict=provider_payment_id', { method: 'POST', prefer: 'resolution=ignore-duplicates,return=representation', body: JSON.stringify({
    payer_id: o.payer_id, beneficiary_id: o.beneficiary_id ?? null, beneficiary_email: o.beneficiary_id ? null : o.beneficiary_email, parent_emails: o.parent_emails, plan: o.plan, provider: 'gopay', provider_payment_id: id,
    valid_until: validUntil(), guarantee_until: new Date(Date.now() + guaranteeDays() * 864e5).toISOString() }) });
  if (!r.ok) throw new Error(`db ${r.status}`);
  if (!(await r.json()).length) return; // už odemčeno dřív, e-maily znovu neposíláme
  // Propojení účtů: když dítě už účet má, nabídky propojení se založí hned, jinak při jeho prvním přihlášení (claim_my_purchase_links).
  await sbAdmin('rpc/claim_links_for_payment', { method: 'POST', body: JSON.stringify({ p_payment: id }) }).catch(() => {});
  const nameOf = async (uid: string): Promise<string> => (await sbAdmin(`profiles?id=eq.${encodeURIComponent(uid)}&select=name`).then((x) => x.json()).catch(() => []))?.[0]?.name ?? '';
  // E-maily: dítěti od platícího rodiče a dalším rodičům od dítěte. Platí-li žák sám, pošle se jen rodičům.
  if (!o.beneficiary_id && o.beneficiary_email) await sendMail(o.beneficiary_email, invitationEmail(await nameOf(o.payer_id), 'rodic', o.beneficiary_email)).catch(() => {});
  const childName = o.beneficiary_id ? await nameOf(o.beneficiary_id) : '';
  for (const pe of o.parent_emails) await sendMail(pe, invitationEmail(childName, 'zak', pe)).catch(() => {});
  await sendMail(o.payer_email, paymentEmail(o.plan, Math.round(o.amount / 100), validUntil())).catch(() => {});
  await sbAdmin(`payment_events?provider_event_id=eq.${encodeURIComponent(eventId(id))}`, { method: 'PATCH', body: JSON.stringify({ processed_at: new Date().toISOString() }) }).catch(() => {});
}

/** Zápis do Supabase přes service_role (jen na serveru). */
export async function sbAdmin(path: string, init: RequestInit & { prefer?: string } = {}) {
  const { prefer, ...rest } = init;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/${path}`, {
    ...rest,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(prefer ? { Prefer: prefer } : {}), ...(rest.headers ?? {}) },
  });
}
