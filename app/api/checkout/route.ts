import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { PRODEJ } from '@/lib/site';
import { createPayment, gopayOn, isPlan } from '@/lib/billing';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

// Žák zaplatí balíček pro sebe. Rodič zaplatí pro propojené dítě, nebo na e-mail dítěte (dítě pak stačí přihlásit tímto e-mailem).
export async function POST(req: Request) {
  const { plan, child, childEmail, parentEmails } = await req.json().catch(() => ({}));
  if (!isPlan(plan)) return NextResponse.json({ error: 'Neplatný balíček.' }, { status: 400 });
  if (!PRODEJ || !gopayOn()) return NextResponse.json({ error: 'Platby zatím nejsou zapnuté.' }, { status: 503 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Nejdřív se přihlaste.' }, { status: 401 });
  const { data: me } = await sb.from('profiles').select('role').eq('id', user.id).single();
  if (!user.email) return NextResponse.json({ error: 'U účtu chybí e-mail.' }, { status: 400 });
  const who: { beneficiary_id?: string; beneficiary_email?: string } = {};
  if (me?.role === 'rodic') {
    if (child) { // propojené dítě: rodič musí být s dítětem aktivně propojený
      const { data } = await sb.from('guardian_links').select('id').eq('parent_id', user.id).eq('child_id', child).eq('state', 'active').maybeSingle();
      if (!data) return NextResponse.json({ error: 'Dítě není propojené s vaším účtem.' }, { status: 403 });
      who.beneficiary_id = String(child);
    } else {
      const em = typeof childEmail === 'string' ? childEmail.trim().toLowerCase() : '';
      if (!EMAIL.test(em) || em.length > 200) return NextResponse.json({ error: 'Zadejte e-mail dítěte.' }, { status: 400 });
      if (em === (user.email ?? '').toLowerCase()) return NextResponse.json({ error: 'To je váš e-mail. Zadejte e-mail dítěte, na který se bude přihlašovat.' }, { status: 400 });
      who.beneficiary_email = em;
    }
  } else {
    who.beneficiary_id = user.id; // žák platí sám sobě
  }
  // Další rodiče, kteří uvidí pokrok dítěte (max. 3). Platící rodič a samotné dítě se vynechají.
  const skip = new Set([(user.email ?? '').toLowerCase(), who.beneficiary_email ?? '']);
  const parents = [...new Set((Array.isArray(parentEmails) ? parentEmails : []).map((x: unknown) => String(x).trim().toLowerCase()).filter((x: string) => x && !skip.has(x)))] as string[];
  if (parents.some((x) => !EMAIL.test(x) || x.length > 120)) return NextResponse.json({ error: 'Některý e-mail rodiče nevypadá správně.' }, { status: 400 });
  if (parents.length > 3) return NextResponse.json({ error: 'Rodičů můžete zadat nejvýš tři.' }, { status: 400 });
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  try {
    return NextResponse.json({ url: await createPayment({ plan, payer_id: user.id, payer_email: user.email, ...who, parent_emails: parents }, origin) });
  } catch (e) {
    console.error('GoPay platba', (e as Error).message);
    return NextResponse.json({ error: 'Platební brána teď neodpovídá. Zkuste to za chvíli.' }, { status: 502 });
  }
}
