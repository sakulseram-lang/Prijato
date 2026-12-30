import Link from 'next/link';
import { redirect } from 'next/navigation';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { EmailForm } from '@/components/EmailGate';
import { isPlan, type Plan } from '@/lib/billing';
import { WaitButton } from '@/components/WaitButton';
import { BuyButton } from '@/components/BuyButton';
import { PRICE, kc } from '@/lib/prices';
import { SITE, PRODEJ } from '@/lib/site';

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
        <span className="small muted">{PRODEJ ? 'Kupujete' : 'Máte zájem o'}</span>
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
  if (!PRODEJ) {
    // Prodej ještě neběží: místo platby jen e-mail, na který dáme vědět (profiles.news_opt_in).
    const news = user ? (await sb.from('profiles').select('news_opt_in').eq('id', user.id).single()).data?.news_opt_in === true : false;
    return (
      <Box>
        <Summary plan={plan} />
        <h1 style={{ margin: 0, fontSize: 'clamp(24px,3.6vw,32px)' }}>Prodej spustíme brzy</h1>
        <p className="muted" style={{ margin: 0 }}>Nechte nám e-mail a dáme vám vědět, až půjde balíček koupit. Teď nic neplatíte a k ničemu se nezavazujete.</p>
        {user ? <WaitButton done={news} /> : <EmailForm next={`/koupit?plan=${plan}`} formal wait note="Vznikne vám účet zdarma, bez hesla. E-maily o novinkách jde kdykoli vypnout v účtu." />}
        <p style={{ margin: 0 }}>Mezitím si zdarma vyzkoušejte <Link href="/rychly-test" style={{ fontWeight: 700 }}>5 úloh z přijímaček</Link>. Nepotřebujete ani e-mail.</p>
      </Box>
    );
  }
  if (!user) return (
    <Box>
      <Summary plan={plan} />
      <h1 style={{ margin: 0, fontSize: 'clamp(24px,3.6vw,32px)' }}>Zadejte e-mail a pokračujte k platbě</h1>
      <EmailForm next={`/koupit?plan=${plan}`} formal note={NOTE} />
    </Box>
  );
  const { data: me } = await sb.from('profiles').select('role').eq('id', user.id).single();
  const { data: links } = me?.role === 'rodic' ? await sb.from('guardian_links').select('child_id').eq('parent_id', user.id).eq('state', 'active') : { data: [] };
  const ids = (links ?? []).map((l) => l.child_id).filter((x): x is string => !!x);
  const { data: kids } = ids.length ? await sb.from('profiles').select('id, name').in('id', ids) : { data: [] };
  return (
    <Box>
      <Summary plan={plan} />
      <h1 style={{ margin: 0, fontSize: 'clamp(24px,3.6vw,32px)' }}>{me?.role === 'rodic' ? 'Zaplaťte za dítě' : 'Zaplaťte balíček'}</h1>
      <p className="muted" style={{ margin: 0 }}>Platba proběhne na zabezpečené stránce GoPay, kartou nebo převodem. Hned potom se balíček odemkne{me?.role === 'rodic' ? ' dítěti' : ''}.</p>
      <BuyButton plan={plan} parent={me?.role === 'rodic'} selfEmail={user.email ?? ''} label={`Zaplatit ${kc(PLAN[plan].price)}\u00a0Kč`} kids={(kids ?? []).map((k) => ({ id: k.id, name: k.name || 'Dítě' }))} />
      <p className="small muted" style={{ margin: 0 }}>{NOTE} Zaplacením souhlasíte s <Link href="/podminky">podmínkami</Link>.</p>
    </Box>
  );
}
