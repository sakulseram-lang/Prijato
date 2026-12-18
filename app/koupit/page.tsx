import Link from 'next/link';
import { redirect } from 'next/navigation';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { EmailForm } from '@/components/EmailGate';
import { isPlan, type Plan } from '@/lib/billing';
import { BuyButton } from '@/components/BuyButton';
import { PRICE, kc } from '@/lib/prices';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Koupit balíček – Přijato' };
// Stránka pro koupi: vyká (platí hlavně rodiče). Nahoře vždy co se kupuje a za kolik.
const PLAN: Record<Plan, { name: string; desc: string; price: number }> = {
  komplet: { name: 'Komplet', desc: 'matematika i čeština', price: PRICE.komplet },
  matematika: { name: 'Matematika', desc: 'celá příprava na test z matiky', price: PRICE.ma },
  cestina: { name: 'Čeština', desc: 'celá příprava na test z češtiny', price: PRICE.cz },
};
const NOTE = `Platíte jednou, nic se samo neobnovuje. Do ${SITE.vraceniDni}\u00a0dnů od zaplacení vrátíme celou částku.`;

const Box = ({ children }: { children: React.ReactNode }) => (
  <section className="card" style={{ padding: 'clamp(22px,4vw,36px)', maxWidth: 560, width: '100%', margin: '24px auto', display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</section>
);
function Summary({ plan }: { plan: Plan }) {
  const x = PLAN[plan];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto', alignItems: 'center', gap: '8px 16px', padding: '14px 18px', borderRadius: 14, background: 'var(--soft)' }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span className="small muted">Kupujete</span>
        <b style={{ fontSize: 19 }}>Balíček {x.name}</b>
        <span className="small muted">{x.desc}, jednorázově do přijímaček</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <b style={{ fontSize: 28, letterSpacing: '-.02em', whiteSpace: 'nowrap' }}>{kc(x.price)}&nbsp;Kč</b>
        <Link className="small" href="/cenik" style={{ fontWeight: 700 }}>změnit balíček</Link>
      </div>
    </div>
  );
}

export default async function Koupit({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  if (!isPlan(plan)) redirect('/cenik');
  if (!authConfigured()) return <Box><Summary plan={plan} /><h1 style={{ margin: 0 }}>Platby zatím nejsou zapnuté</h1><p style={{ margin: 0 }}><Link href="/cenik">Zpět na ceník</Link></p></Box>;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return (
    <Box>
      <Summary plan={plan} />
      <h1 style={{ margin: 0, fontSize: 'clamp(24px,3.6vw,32px)' }}>Zadejte e-mail a pokračujte k platbě</h1>
      <p className="muted" style={{ margin: 0 }}>Pošleme vám odkaz do schránky, bez hesla. Po kliknutí se vrátíte sem a zaplatíte kartou. Na tenhle e-mail se pak bude dítě přihlašovat.</p>
      <EmailForm next={`/koupit?plan=${plan}`} formal note={NOTE} />
    </Box>
  );
  const { data: me } = await sb.from('profiles').select('role').eq('id', user.id).single();
  const { data: links } = me?.role === 'rodic' ? await sb.from('guardian_links').select('child_id').eq('parent_id', user.id).eq('state', 'active') : { data: [] };
  const ids = (links ?? []).map((l) => l.child_id).filter((x): x is string => !!x);
  const { data: kids } = ids.length ? await sb.from('profiles').select('id, name').in('id', ids) : { data: [] };
  if (me?.role === 'rodic' && !ids.length) return <Box><Summary plan={plan} /><h1 style={{ margin: 0 }}>Nejdřív propojte dítě</h1><p style={{ margin: 0 }}>Balíček se kupuje pro konkrétní dítě. <Link href="/ucet">Propojit v účtu</Link></p></Box>;
  return (
    <Box>
      <Summary plan={plan} />
      <h1 style={{ margin: 0, fontSize: 'clamp(24px,3.6vw,32px)' }}>Zaplaťte kartou</h1>
      <p className="muted" style={{ margin: 0 }}>Platba proběhne na zabezpečené stránce Stripe. Hned potom se balíček odemkne.</p>
      <BuyButton plan={plan} label={`Zaplatit ${kc(PLAN[plan].price)}\u00a0Kč`} kids={(kids ?? []).map((k) => ({ id: k.id, name: k.name || 'Dítě' }))} />
      <p className="small muted" style={{ margin: 0 }}>{NOTE}</p>
    </Box>
  );
}
