import { NextResponse } from 'next/server';
import { sendMail } from '@/lib/mail/send';
import { paymentEmail } from '@/lib/mail/templates';
import { guaranteeDays, isPlan, sbAdmin, validUntil, verifyStripeSignature } from '@/lib/billing';

export async function POST(req: Request) {
  const body = await req.text();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !verifyStripeSignature(body, req.headers.get('stripe-signature'), secret)) return NextResponse.json({ error: 'bad signature' }, { status: 400 });
  const ev = JSON.parse(body);
  // idempotence: stejnou událost zpracujeme jen jednou
  const ins = await sbAdmin('payment_events', { method: 'POST', prefer: 'resolution=ignore-duplicates,return=representation', body: JSON.stringify({ provider_event_id: ev.id, payload: ev }) });
  if (ins.ok && (await ins.json()).length === 0) return NextResponse.json({ ok: true, duplicate: true });

  if (ev.type === 'checkout.session.completed' && ev.data.object.payment_status === 'paid') {
    const o = ev.data.object, m = o.metadata ?? {};
    if (!isPlan(m.plan) || !m.payer_id || !m.beneficiary_id) return NextResponse.json({ ok: true, ignored: true });
    const r = await sbAdmin('subscriptions', { method: 'POST', prefer: 'resolution=ignore-duplicates', body: JSON.stringify({
      payer_id: m.payer_id, beneficiary_id: m.beneficiary_id, plan: m.plan, provider: 'stripe', provider_payment_id: String(o.payment_intent ?? o.id),
      valid_until: validUntil(), guarantee_until: new Date(Date.now() + guaranteeDays() * 864e5).toISOString() }) });
    if (!r.ok) return NextResponse.json({ error: 'db' }, { status: 500 }); // Stripe zkusí znovu
    const to = o.customer_details?.email ?? o.customer_email;
    if (to) await sendMail(to, paymentEmail(m.plan, Math.round((o.amount_total ?? 0) / 100), validUntil())).catch(() => {});
  }
  if (ev.type === 'charge.refunded' && ev.data.object.payment_intent) {
    const r = await sbAdmin(`subscriptions?provider_payment_id=eq.${encodeURIComponent(ev.data.object.payment_intent)}`, { method: 'PATCH', body: JSON.stringify({ status: 'refunded' }) });
    if (!r.ok) return NextResponse.json({ error: 'db' }, { status: 500 });
  }
  await sbAdmin(`payment_events?provider_event_id=eq.${encodeURIComponent(ev.id)}`, { method: 'PATCH', body: JSON.stringify({ processed_at: new Date().toISOString() }) });
  return NextResponse.json({ ok: true });
}
