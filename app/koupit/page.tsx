import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BuyForm } from '@/components/BuyForm';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { adminConfigured, supabaseAdmin } from '@/lib/supabase/admin';
import { gopayConfigured } from '@/lib/gopay';
import { PLAN_NAME, parsePlan, planPrice } from '@/lib/payments';
import { kc } from '@/lib/prices';
export const metadata = { title: 'Koupit balíček – Přijato' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; platba?: string }> }) {
  const sp = await searchParams;
  const plan = parsePlan(sp.plan);
  const wrap = (c: React.ReactNode) => <main className="wrap" style={{ padding: '32px 16px' }}>{c}</main>;
  if (!plan) return wrap(<><h1>Vyber balíček</h1><p><Link href="/cenik#balicky">Zpět na ceník</Link></p></>);
  if (!authConfigured() || !adminConfigured() || !gopayConfigured()) return wrap(<><h1>Platby zatím nejsou zapnuté</h1><p>Zkus to prosím později. <Link href="/cenik">Zpět na ceník</Link></p></>);
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect(`/prihlaseni?next=${encodeURIComponent(`/koupit?plan=${plan}`)}`);
  // Rodič může platit za propojené dítě.
  const admin = supabaseAdmin();
  const { data: links } = await admin.from('guardian_links').select('child_id').eq('parent_id', user.id).eq('state', 'active');
  const ids = (links ?? []).map((l) => l.child_id as string);
  const { data: kids } = ids.length ? await admin.from('profiles').select('id, name').in('id', ids) : { data: [] };
  return wrap(<>
    {sp.platba === 'nezaplaceno' && <p style={{ color: '#DC2626', textAlign: 'center' }}>Platba nedošla. Můžeš to zkusit znovu, nic ti nebylo strženo.</p>}
    <BuyForm plan={sp.plan!} name={PLAN_NAME[plan]} price={kc(planPrice(plan))} children={(kids ?? []).map((k) => ({ id: k.id as string, name: (k.name as string) ?? '' }))} />
  </>);
}
