import { NextResponse } from 'next/server';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { adminConfigured, supabaseAdmin } from '@/lib/supabase/admin';
import { createPayment, gopayConfigured } from '@/lib/gopay';
import { PLAN_NAME, parsePlan, planPrice, toHaler } from '@/lib/payments';

// Založí platbu v GoPay a vrátí adresu platební brány. Cena se bere na serveru podle plánu.
// Rodič může platit za propojené dítě (beneficiary), jinak přístup dostane plátce sám.
export async function POST(req: Request) {
  if (!authConfigured() || !adminConfigured() || !gopayConfigured()) return NextResponse.json({ error: 'Platby zatím nejsou zapnuté.' }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { plan?: unknown; beneficiary?: unknown } | null;
  const plan = parsePlan(body?.plan);
  if (!plan) return NextResponse.json({ error: 'Neznámý balíček.' }, { status: 400 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user?.email) return NextResponse.json({ error: 'Nejdřív se přihlas.' }, { status: 401 });

  const admin = supabaseAdmin();
  let beneficiary = user.id;
  if (typeof body?.beneficiary === 'string' && body.beneficiary !== user.id) {
    const { data: link } = await admin.from('guardian_links').select('id').eq('parent_id', user.id).eq('child_id', body.beneficiary).eq('state', 'active').maybeSingle();
    if (!link) return NextResponse.json({ error: 'Toto dítě nemáš propojené.' }, { status: 403 });
    beneficiary = body.beneficiary;
  }
  const site = (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin).replace(/\/$/, '');
  try {
    const pay = await createPayment({
      amountHaler: toHaler(planPrice(plan)), orderNumber: `P-${Date.now()}`, description: `Přijato – ${PLAN_NAME[plan]}`, email: user.email,
      returnUrl: `${site}/api/platba/navrat`, notifyUrl: `${site}/api/platba/notifikace`,
    });
    await admin.from('payment_events').insert({ provider_event_id: `gopay:${pay.id}`, payload: { plan, payer: user.id, beneficiary, email: user.email } });
    return NextResponse.json({ url: pay.gw_url });
  } catch {
    return NextResponse.json({ error: 'Platbu se nepodařilo založit. Zkus to prosím za chvíli.' }, { status: 502 });
  }
}
