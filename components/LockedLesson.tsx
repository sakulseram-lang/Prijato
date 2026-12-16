import cards from '@/content/data/cards.json';
import { LESSON_META, CZ_META, moduleOf, CZECH_MODULES } from '@/lib/content-meta';
import { PackageOffer } from '@/components/PackageOffer';

type Kind = 'lekce' | 'mini' | 'karticky';

const LEAD: Record<Kind, string> = {
  lekce: 'Krátký výklad po krocích, vyřešené příklady a mini-test na konci. Co nejde, ti vysvětlíme slovy.',
  mini: 'Šest úloh s čísly, která se pokaždé vygenerují nová. Po každé chybě uvidíš krok za krokem, kde to ujelo.',
  karticky: 'Kartičky na opakování: otočíš, zkusíš si vzpomenout a řekneš, jak ti to šlo. Co nejde, se vrátí dřív.',
};

/** Zobrazí se místo placené lekce. Nenese žádný text výkladu ani řešení: jen název, názvy kroků a počty. Server komponenta. */
export function LockedLesson({ id, name, subject, loggedIn, kind = 'lekce' }: { id: string; name: string; subject: 'ma' | 'cz'; loggedIn: boolean; kind?: Kind }) {
  const cz = subject === 'cz';
  const meta = (cz ? CZ_META : LESSON_META)[id];
  const mod = cz ? CZECH_MODULES.find((m) => m.les.some(([x]) => x === id)) : moduleOf(id);
  const freeId = mod?.les[0]?.[0];
  const freeName = freeId ? (cz ? CZ_META : LESSON_META)[freeId]?.name : undefined;
  const nCards = (cards as Record<string, unknown[]>)[id]?.length ?? 0;
  const base = cz ? '/cestina/lekce' : '/lekce';
  const col = cz ? '#DC2626' : '#6D4AFF';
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

      <PackageOffer subject={subject} loggedIn={loggedIn} free={freeId && freeId !== id ? { href: `${base}/${freeId}`, label: `Nejdřív zdarma: lekce ${freeId} ${freeName}` } : undefined} />
    </div>
  );
}
