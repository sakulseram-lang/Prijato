import 'server-only';
import { getPayment } from '@/lib/gopay';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { guaranteeUntilFor, planPrice, toHaler, validUntilFor, type Plan } from '@/lib/payments';
import { paymentEmail } from '@/lib/mail/templates';
import { sendMail } from '@/lib/mail/send';

type Pending = { plan: Plan; payer: string; beneficiary: string; email: string };

/**
 * Zpracuje platbu podle stavu u GoPay. Bezpečné volat opakovaně (návrat zákazníka i notifikace):
 * předplatné se zakládá jednou (provider_payment_id je unikátní). Vrací true, když je zaplaceno.
 */
export async function processGopayPayment(id: string): Promise<boolean> {
  const sb = supabaseAdmin();
  const key = `gopay:${id}`;
  const { data: ev } = await sb.from('payment_events').select('payload').eq('provider_event_id', key).maybeSingle();
  if (!ev) return false; // platbu jsme nezaložili my
  const p = ev.payload as Pending;
  const g = await getPayment(id);
  if (g.state === 'REFUNDED') {
    await sb.from('subscriptions').update({ status: 'refunded' }).eq('provider', 'gopay').eq('provider_payment_id', id);
    return false;
  }
  if (g.state !== 'PAID') return false;
  if (g.amount !== toHaler(planPrice(p.plan)) || g.currency !== 'CZK') return false; // zaplacená částka musí sedět s ceníkem
  const now = new Date();
  const { data: ins } = await sb.from('subscriptions').upsert(
    { payer_id: p.payer, beneficiary_id: p.beneficiary, plan: p.plan, provider: 'gopay', provider_payment_id: id, status: 'active',
      valid_until: validUntilFor(now), guarantee_until: guaranteeUntilFor(now) },
    { onConflict: 'provider_payment_id', ignoreDuplicates: true },
  ).select('id');
  await sb.from('payment_events').update({ processed_at: now.toISOString() }).eq('provider_event_id', key);
  if (ins && ins.length > 0 && p.email) await sendMail(p.email, paymentEmail(p.plan, planPrice(p.plan), validUntilFor(now))); // e-mail jen při prvním zpracování
  return true;
}
