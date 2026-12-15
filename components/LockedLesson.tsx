import Link from 'next/link';
import cards from '@/content/data/cards.json';
import marketing from '@/content/data/marketing.json';
import { LESSON_META, CZ_META, moduleOf, CZECH_MODULES } from '@/lib/content-meta';

type Kind = 'lekce' | 'mini' | 'karticky';
type Pkg = { id: string; name: string; desc: string; price: string; note: string; items: string[]; was?: string; col: string };
const PKGS = marketing.PKGS as Pkg[];

const LEAD: Record<Kind, string> = {
  lekce: 'Krátký výklad po krocích, vyřešené příklady a mini-test na konci. Co nejde, ti vysvětlíme slovy.',
  mini: 'Šest úloh s čísly, která se pokaždé vygenerují nová. Po každé chybě uvidíš krok za krokem, kde to ujelo.',
  karticky: 'Kartičky na opakování: otočíš, zkusíš si vzpomenout a řekneš, jak ti to šlo. Co nejde, se vrátí dřív.',
};

/** Zobrazí se místo placené lekce. Nenese žádný text výkladu ani řešení: jen název, názvy kroků a počty. Server komponenta. */
export function LockedLesson({ id, name, subject, loggedIn, kind = 'lekce' }: { id: string; name: string; subject: 'ma' | 'cz'; loggedIn: boolean; kind?: Kind }) {
  const cz = subject === 'cz';
  const meta = (cz ? CZ_META : LESSON_META)[id];
  const pkg = PKGS.find((p) => p.id === (cz ? 'cj' : 'mat'))!;
  const full = PKGS.find((p) => p.id === 'komplet')!;
  const mod = cz ? CZECH_MODULES.find((m) => m.les.some(([x]) => x === id)) : moduleOf(id);
  const freeId = mod?.les[0]?.[0];
  const freeName = freeId ? (cz ? CZ_META : LESSON_META)[freeId]?.name : undefined;
  const nCards = (cards as Record<string, unknown[]>)[id]?.length ?? 0;
  const base = cz ? '/cestina/lekce' : '/lekce';
  const col = pkg.col;
  const facts: [string, string][] = [
    [String(meta?.n ?? 0), 'kroků výkladu'],
    [String(meta?.ex ?? 0), 'vyřešené příklady'],
    ...(nCards ? [[String(nCards), 'kartiček na opakování'] as [string, string]] : []),
    ['6', 'úloh v mini-testu'],
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 16 }}>
      <section className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', background: `linear-gradient(160deg, #fff 55%, ${col}14)` }}>
        <p className="eyebrow" style={{ margin: 0 }}>🔒 {mod ? `Modul ${mod.num} · ${mod.name} · ` : ''}Lekce {id}</p>
        <h1 className="h1" style={{ margin: 0, fontSize: 'clamp(30px,4.5vw,46px)' }}>{name}</h1>
        <p style={{ margin: 0, fontSize: 19, maxWidth: 640 }}>{LEAD[kind]}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {facts.map(([n, t]) => (
            <div key={t} style={{ background: '#fff', border: '1px solid var(--line, #E4E0F5)', borderRadius: 14, padding: '10px 14px', minWidth: 112 }}>
              <b style={{ fontSize: 26, color: col, display: 'block', lineHeight: 1.1 }}>{n}</b>
              <span className="small muted">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {meta && meta.titles.length > 0 && (
        <section className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10 }} aria-label="Co je v lekci">
          <b className="sg" style={{ fontSize: 18 }}>Co se v téhle lekci naučíš</b>
          {meta.titles.map((t, i) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 12, background: 'var(--soft, #F5F3FF)' }}>
              <span style={{ width: 28, height: 28, borderRadius: 99, background: `${col}22`, color: col, display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 14, flex: 'none' }}>{i + 1}</span>
              <span style={{ flex: 1, fontWeight: 600 }}>{t}</span>
              <span aria-hidden="true" style={{ opacity: 0.55 }}>🔒</span>
            </div>
          ))}
          {/* kostra lekce: jen šedé pruhy, žádný skutečný text */}
          <div aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6, opacity: 0.7 }}>
            {[92, 78, 86, 54].map((w, i) => <div key={i} style={{ height: 12, width: `${w}%`, borderRadius: 99, background: 'var(--soft, #EDEAFB)' }} />)}
          </div>
        </section>
      )}

      <section className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14, border: `2px solid ${col}` }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'baseline', justifyContent: 'space-between' }}>
          <b className="sg" style={{ fontSize: 22 }}>Odemkni celý balíček {pkg.name}</b>
          <span><b style={{ fontSize: 26, color: col }}>{pkg.price}</b> <span className="small muted">{pkg.note}</span></span>
        </div>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
          {pkg.items.map((x) => <li key={x} style={{ display: 'flex', gap: 10 }}><span style={{ color: '#16A34A', fontWeight: 800 }}>✓</span><span>{x}</span></li>)}
        </ul>
        <p className="small muted" style={{ margin: 0 }}>Platíš jednou, nic se samo neobnovuje. Když ti balíček do [14] dní nevyhovuje, vrátíme celou částku. Bez vysvětlování.</p>
        <div className="navrow">
          <Link className="btn pri" href="/cenik" style={{ fontSize: 18, padding: '14px 24px' }}>Odemknout {pkg.name} →</Link>
          {freeId && freeId !== id && <Link className="btn" href={`${base}/${freeId}`}>Nejdřív zdarma: lekce {freeId} {freeName}</Link>}
        </div>
        <p className="small" style={{ margin: 0, padding: '10px 14px', borderRadius: 12, background: `${full.col}14` }}>
          <b>Chceš i češtinu?</b> {full.name}: {full.desc}{full.was ? ` (${full.was})` : ''} <Link href="/cenik" style={{ fontWeight: 700 }}>Porovnat balíčky</Link>
        </p>
        <p className="small muted" style={{ margin: 0 }}>
          {loggedIn ? 'Tvůj účet zatím nemá žádný balíček. Po zaplacení se lekce odemkne hned.' : <>Už balíček máš? <Link href="/prihlaseni" style={{ fontWeight: 700 }}>Přihlas se</Link>. Jsi tu poprvé? Udělej si zdarma <Link href="/test/vstup" style={{ fontWeight: 700 }}>vstupní test</Link> a uvidíš, kde začít.</>}
        </p>
      </section>
    </div>
  );
}
