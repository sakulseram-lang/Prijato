import { NextResponse } from 'next/server';
import { sendMail } from '@/lib/mail/send';
import { invitationEmail, paymentEmail } from '@/lib/mail/templates';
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
    if (!isPlan(m.plan) || !m.payer_id || !(m.beneficiary_id || m.beneficiary_email)) return NextResponse.json({ ok: true, ignored: true });
    const parents = String(m.parent_emails ?? '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean).slice(0, 3);
    const r = await sbAdmin('subscriptions', { method: 'POST', prefer: 'resolution=ignore-duplicates', body: JSON.stringify({
      payer_id: m.payer_id, beneficiary_id: m.beneficiary_id || null, beneficiary_email: m.beneficiary_id ? null : String(m.beneficiary_email).toLowerCase(), parent_emails: parents, plan: m.plan, provider: 'stripe', provider_payment_id: String(o.payment_intent ?? o.id),
      valid_until: validUntil(), guarantee_until: new Date(Date.now() + guaranteeDays() * 864e5).toISOString() }) });
    if (!r.ok) return NextResponse.json({ error: 'db' }, { status: 500 }); // Stripe zkusí znovu
    // Propojení účtů: když dítě už účet má, nabídky propojení se založí hned, jinak při jeho prvním přihlášení (claim_my_purchase_links).
    const pid = String(o.payment_intent ?? o.id);
    await sbAdmin('rpc/claim_links_for_payment', { method: 'POST', body: JSON.stringify({ p_payment: pid }) }).catch(() => {});
    const nameOf = async (id?: string) => (id ? (await sbAdmin(`profiles?id=eq.${encodeURIComponent(id)}&select=name`).then((x) => x.json()).catch(() => []))?.[0]?.name : '') ?? '';
    const childEmail = m.beneficiary_id ? '' : String(m.beneficiary_email).toLowerCase();
    // E-maily: dítěti od platícího rodiče (když platil rodič) a dalším rodičům od dítěte. Platí-li žák sám, pošle se jen rodičům.
    if (childEmail) await sendMail(childEmail, invitationEmail(await nameOf(m.payer_id), 'rodic', childEmail)).catch(() => {});
    const childName = m.beneficiary_id ? await nameOf(m.beneficiary_id) : '';
    for (const pe of parents) await sendMail(pe, invitationEmail(childName, 'zak', pe)).catch(() => {});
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
