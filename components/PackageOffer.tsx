import Link from 'next/link';
import marketing from '@/content/data/marketing.json';
import { SITE, PRODEJ } from '@/lib/site';

type Pkg = { id: string; name: string; desc: string; price: string; note: string; items: string[]; was?: string; col: string };
const PKGS = marketing.PKGS as Pkg[];
export type OfferFor = 'ma' | 'cz' | 'both';

/** Nabídka balíčku: co je v něm, cena, garance a tlačítka. Server komponenta, bere ceny z marketing.json. */
export function PackageOffer({ subject, loggedIn, free }: { subject: OfferFor; loggedIn: boolean; free?: { href: string; label: string } }) {
  const pkg = PKGS.find((p) => p.id === (subject === 'ma' ? 'mat' : subject === 'cz' ? 'cj' : 'komplet'))!;
  const full = PKGS.find((p) => p.id === 'komplet')!;
  const col = pkg.col;
  return (
    <section className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14, border: `2px solid ${col}` }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'baseline', justifyContent: 'space-between' }}>
        <b className="sg" style={{ fontSize: 22 }}>Odemkni celý balíček {pkg.name}</b>
        <span><b style={{ fontSize: 26, color: col }}>{pkg.price}</b> <span className="small muted">{pkg.note}</span></span>
      </div>
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
        {pkg.items.map((x) => <li key={x} style={{ display: 'flex', gap: 10 }}><span style={{ color: '#16A34A', fontWeight: 800 }}>✓</span><span>{x}</span></li>)}
      </ul>
      <p className="small muted" style={{ margin: 0 }}>Platíš jednou, nic se samo neobnovuje. Když ti balíček do {SITE.vraceniDni} dnů nevyhovuje, vrátíme celou částku. Bez vysvětlování.</p>
      <div className="navrow">
        <Link className="btn pri" href={`/koupit?plan=${subject === 'ma' ? 'matematika' : subject === 'cz' ? 'cestina' : 'komplet'}`} style={{ fontSize: 18, padding: '14px 24px' }}>{PRODEJ ? `Odemknout ${pkg.name}` : 'Dej mi vědět o spuštění'}</Link>
        {free && <Link className="btn" href={free.href}>{free.label}</Link>}
      </div>
      {subject !== 'both' && (
        <p className="small" style={{ margin: 0, padding: '10px 14px', borderRadius: 12, background: `${full.col}14` }}>
          <b>Chceš {subject === 'ma' ? 'i češtinu' : 'i matematiku'}?</b> {full.name}: {full.desc} <Link href="/cenik" style={{ fontWeight: 700 }}>Porovnat balíčky</Link>
        </p>
      )}
      <p className="small muted" style={{ margin: 0 }}>
        {loggedIn ? PRODEJ ? 'Tvůj účet zatím nemá žádný balíček. Po zaplacení se vše odemkne hned.' : 'Prodej balíčků teprve spustíme. Zatím můžeš používat všechno, co je zdarma.' : <>Už balíček máš? <Link href="/prihlaseni" style={{ fontWeight: 700 }}>Přihlas se</Link>. Jsi tu poprvé? Udělej si zdarma <Link href="/test/vstup" style={{ fontWeight: 700 }}>vstupní test</Link> a uvidíš, kde začít.</>}
      </p>
    </section>
  );
}
