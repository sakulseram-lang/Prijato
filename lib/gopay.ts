import 'server-only';

// Tenký klient GoPay REST API. Přihlašovací údaje jsou jen v env: GOPAY_GOID, GOPAY_CLIENT_ID, GOPAY_CLIENT_SECRET,
// GOPAY_ENV=production (jinak testovací brána sandbox).
const base = () => (process.env.GOPAY_ENV === 'production' ? 'https://gate.gopay.cz/api' : 'https://gw.sandbox.gopay.com/api');
export const gopayConfigured = () => !!process.env.GOPAY_GOID && !!process.env.GOPAY_CLIENT_ID && !!process.env.GOPAY_CLIENT_SECRET;

async function token(): Promise<string> {
  const auth = Buffer.from(`${process.env.GOPAY_CLIENT_ID}:${process.env.GOPAY_CLIENT_SECRET}`).toString('base64');
  const r = await fetch(`${base()}/oauth2/token`, {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: 'grant_type=client_credentials&scope=payment-create',
    cache: 'no-store',
  });
  const j = (await r.json().catch(() => null)) as { access_token?: string } | null;
  if (!r.ok || !j?.access_token) throw new Error(`GoPay token: ${r.status}`);
  return j.access_token;
}

export type GopayPayment = { id: number; state: string; gw_url?: string; amount?: number; currency?: string; order_number?: string };

export async function createPayment(o: { amountHaler: number; orderNumber: string; description: string; email: string; returnUrl: string; notifyUrl: string }): Promise<GopayPayment> {
  const t = await token();
  const r = await fetch(`${base()}/payments/payment`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${t}`, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      payer: { default_payment_instrument: 'PAYMENT_CARD', allowed_payment_instruments: ['PAYMENT_CARD', 'BANK_ACCOUNT', 'GPAY', 'APPLE_PAY'], contact: { email: o.email } },
      target: { type: 'ACCOUNT', goid: Number(process.env.GOPAY_GOID) },
      amount: o.amountHaler, currency: 'CZK', order_number: o.orderNumber, order_description: o.description,
      items: [{ type: 'ITEM', name: o.description, amount: o.amountHaler, count: 1 }],
      callback: { return_url: o.returnUrl, notification_url: o.notifyUrl },
      lang: 'CS',
    }),
    cache: 'no-store',
  });
  const j = (await r.json().catch(() => null)) as GopayPayment | null;
  if (!r.ok || !j?.id || !j.gw_url) throw new Error(`GoPay create: ${r.status}`);
  return j;
}

/** Stav platby se vždy ověřuje dotazem na GoPay (notifikace nese jen id, nikomu se nevěří na slovo). */
export async function getPayment(id: string): Promise<GopayPayment> {
  const t = await token();
  const r = await fetch(`${base()}/payments/payment/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${t}`, Accept: 'application/json' }, cache: 'no-store' });
  const j = (await r.json().catch(() => null)) as GopayPayment | null;
  if (!r.ok || !j?.id) throw new Error(`GoPay get: ${r.status}`);
  return j;
}
