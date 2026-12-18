// Platby přes Stripe (bez knihovny: jen REST a ověření podpisu webhooku). Cena i dny garance jdou z prostředí.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { PRICE } from '@/lib/prices';
import { SITE } from '@/lib/site';

export const PLANS = ['matematika', 'cestina', 'komplet'] as const;
export type Plan = (typeof PLANS)[number];
export const isPlan = (x: unknown): x is Plan => PLANS.includes(x as Plan);
/** Cena v haléřích podle lib/prices.ts (jediné místo, kde se cena mění). */
export const amountHaler = (plan: Plan) => ({ matematika: PRICE.ma, cestina: PRICE.cz, komplet: PRICE.komplet })[plan] * 100;
export const PLAN_LABEL: Record<Plan, string> = { matematika: 'Přijato – Matematika', cestina: 'Přijato – Čeština', komplet: 'Přijato – Komplet' };
export const guaranteeDays = () => Number(process.env.GUARANTEE_DAYS ?? SITE.vraceniDni);
/** Konec sezóny přijímaček (výchozí 30. 6. následujícího školního roku). */
export function validUntil(now = new Date()): string {
  const env = process.env.SEASON_END; // YYYY-MM-DD
  if (env) return env;
  const y = now.getUTCMonth() >= 6 ? now.getUTCFullYear() + 1 : now.getUTCFullYear();
  return `${y}-06-30`;
}

/** Ověří hlavičku Stripe-Signature (t=…,v1=…) nad surovým tělem. Tolerance 5 minut. */
export function verifyStripeSignature(body: string, header: string | null, secret: string, nowSec = Math.floor(Date.now() / 1000)): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = Number(parts.t);
  if (!t || Math.abs(nowSec - t) > 300) return false;
  const exp = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  return header.split(',').filter((p) => p.startsWith('v1=')).some((p) => {
    const got = p.slice(3);
    return got.length === exp.length && timingSafeEqual(Buffer.from(got), Buffer.from(exp));
  });
}

export async function stripe(path: string, params: Record<string, string>) {
  const r = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.error?.message ?? 'Stripe error');
  return j;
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
