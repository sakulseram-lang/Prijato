import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { PRODEJ } from '@/lib/site';
import { PLAN_LABEL, amountHaler, isPlan, stripe } from '@/lib/billing';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

// Žák zaplatí balíček pro sebe. Rodič zaplatí pro propojené dítě, nebo na e-mail dítěte (dítě pak stačí přihlásit tímto e-mailem).
export async function POST(req: Request) {
  const { plan, child, childEmail, parentEmails } = await req.json().catch(() => ({}));
  if (!isPlan(plan)) return NextResponse.json({ error: 'Neplatný balíček.' }, { status: 400 });
  if (!PRODEJ || !process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: 'Platby zatím nejsou zapnuté.' }, { status: 503 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Nejdřív se přihlaste.' }, { status: 401 });
  const { data: me } = await sb.from('profiles').select('role').eq('id', user.id).single();
  const meta: Record<string, string> = { 'metadata[payer_id]': user.id, 'metadata[plan]': plan };
  if (me?.role === 'rodic') {
    if (child) { // propojené dítě: rodič musí být s dítětem aktivně propojený
      const { data } = await sb.from('guardian_links').select('id').eq('parent_id', user.id).eq('child_id', child).eq('state', 'active').maybeSingle();
      if (!data) return NextResponse.json({ error: 'Dítě není propojené s vaším účtem.' }, { status: 403 });
      meta['metadata[beneficiary_id]'] = String(child);
    } else {
      const em = typeof childEmail === 'string' ? childEmail.trim().toLowerCase() : '';
      if (!EMAIL.test(em) || em.length > 200) return NextResponse.json({ error: 'Zadejte e-mail dítěte.' }, { status: 400 });
      if (em === (user.email ?? '').toLowerCase()) return NextResponse.json({ error: 'To je váš e-mail. Zadejte e-mail dítěte, na který se bude přihlašovat.' }, { status: 400 });
      meta['metadata[beneficiary_email]'] = em;
    }
  } else {
    meta['metadata[beneficiary_id]'] = user.id; // žák platí sám sobě
  }
  // Další rodiče, kteří uvidí pokrok dítěte (max. 3). Platící rodič a samotné dítě se vynechají.
  const skip = new Set([(user.email ?? '').toLowerCase(), meta['metadata[beneficiary_email]'] ?? '']);
  const parents = [...new Set((Array.isArray(parentEmails) ? parentEmails : []).map((x: unknown) => String(x).trim().toLowerCase()).filter((x: string) => x && !skip.has(x)))] as string[];
  if (parents.some((x) => !EMAIL.test(x) || x.length > 120)) return NextResponse.json({ error: 'Některý e-mail rodiče nevypadá správně.' }, { status: 400 });
  if (parents.length > 3) return NextResponse.json({ error: 'Rodičů můžete zadat nejvýš tři.' }, { status: 400 });
  if (parents.length) meta['metadata[parent_emails]'] = parents.join(',');
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  const s = await stripe('checkout/sessions', {
    mode: 'payment', 'line_items[0][price_data][currency]': 'czk', 'line_items[0][price_data][unit_amount]': String(amountHaler(plan)), 'line_items[0][price_data][product_data][name]': PLAN_LABEL[plan], 'line_items[0][quantity]': '1',
    client_reference_id: user.id, customer_email: user.email ?? '', ...meta,
    success_url: `${origin}/ucet?zaplaceno=1`, cancel_url: `${origin}/cenik`,
  });
  return NextResponse.json({ url: s.url });
}
