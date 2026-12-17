import Link from 'next/link';
import { redirect } from 'next/navigation';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { EmailGate } from '@/components/EmailGate';
import { isPlan } from '@/lib/billing';
import { BuyButton } from '@/components/BuyButton';

export const metadata = { title: 'Koupit balíček – Přijato' };
const NAME = { matematika: 'Matematika', cestina: 'Čeština', komplet: 'Komplet' } as const;

export default async function Koupit({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  if (!isPlan(plan)) redirect('/cenik');
  if (!authConfigured()) return <div className="card art" style={{ marginTop: 16, maxWidth: 560 }}><h1>Platby zatím nejsou zapnuté</h1><p><Link href="/cenik">Zpět na ceník</Link></p></div>;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return <EmailGate title="Zadej e-mail a pokračuj k platbě" lead="Pošleme ti odkaz do schránky, bez hesla." next={`/koupit?plan=${plan}`} />;
  const { data: me } = await sb.from('profiles').select('role').eq('id', user.id).single();
  const { data: links } = me?.role === 'rodic' ? await sb.from('guardian_links').select('child_id').eq('parent_id', user.id).eq('state', 'active') : { data: [] };
  const ids = (links ?? []).map((l) => l.child_id).filter((x): x is string => !!x);
  const { data: kids } = ids.length ? await sb.from('profiles').select('id, name').in('id', ids) : { data: [] };
  if (me?.role === 'rodic' && !ids.length) return <div className="card art" style={{ marginTop: 16, maxWidth: 560 }}><h1>Nejdřív propojte dítě</h1><p>Balíček se kupuje pro konkrétní dítě. <Link href="/ucet">Propojit v účtu</Link></p></div>;
  return <div className="card art" style={{ marginTop: 16, maxWidth: 560 }}>
    <h1 style={{ margin: 0 }}>Balíček {NAME[plan]}</h1>
    <p className="muted">Jednorázová platba, žádné předplatné. Platí do konce sezóny přijímaček.</p>
    <BuyButton plan={plan} kids={(kids ?? []).map((k) => ({ id: k.id, name: k.name || 'Dítě' }))} />
  </div>;
}
