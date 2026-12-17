import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { PLAN_LABEL, amountHaler, isPlan, stripe } from '@/lib/billing';

// Přihlášený uživatel zaplatí balíček pro sebe (žák) nebo pro propojené dítě (rodič).
export async function POST(req: Request) {
  const { plan, child } = await req.json().catch(() => ({}));
  if (!isPlan(plan)) return NextResponse.json({ error: 'Neplatný balíček.' }, { status: 400 });
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: 'Platby zatím nejsou zapnuté.' }, { status: 503 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Nejdřív se přihlas.' }, { status: 401 });
  let beneficiary = user.id;
  if (child && child !== user.id) { // rodič platí za dítě jen když je s ním aktivně propojený
    const { data } = await sb.from('guardian_links').select('id').eq('parent_id', user.id).eq('child_id', child).eq('state', 'active').maybeSingle();
    if (!data) return NextResponse.json({ error: 'Dítě není propojené.' }, { status: 403 });
    beneficiary = child;
  }
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  const s = await stripe('checkout/sessions', {
    mode: 'payment', 'line_items[0][price_data][currency]': 'czk', 'line_items[0][price_data][unit_amount]': String(amountHaler(plan)), 'line_items[0][price_data][product_data][name]': PLAN_LABEL[plan], 'line_items[0][quantity]': '1',
    client_reference_id: user.id, customer_email: user.email ?? '',
    'metadata[payer_id]': user.id, 'metadata[beneficiary_id]': beneficiary, 'metadata[plan]': plan,
    success_url: `${origin}/ucet?zaplaceno=1`, cancel_url: `${origin}/cenik`,
  });
  return NextResponse.json({ url: s.url });
}
