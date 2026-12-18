'use client';
// Po odevzdání testu: nejdřív řešení konstrukčních úloh a bodování. Žák si klikem ohodnotí svoje rýsování
// a teprve pak uvidí výsledek a statistiku.
import { useEffect, useState } from 'react';
import { rateRow, recordTest, type TestResult } from '@/lib/client/progress';
import { LESSON_META } from '@/lib/content';
import { bodu, type RubricLevel } from '@/lib/engine/rubric';

type Info = { id: string; q: string; m?: string; img?: string; exp?: string; rubric?: RubricLevel[] };
const H = ({ html, className, style }: { html: string; className?: string; style?: React.CSSProperties }) => <div className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />; // obsah je náš (content/data)

export const PENDING = 'zatím neohodnoceno';
/** Id konstrukčních úloh, které žák po testu ještě neohodnotil. */
export const pendingSelf = (r: TestResult | undefined, selfIds: string[]): string[] => (r ? r.rows.filter((x) => selfIds.includes(x.id) && x.shown === PENDING).map((x) => x.id) : []);

export function SelfRate({ testKey, result, ids, fixed, onDone }: { testKey: string; result: TestResult; ids: string[]; fixed: boolean; onDone: () => void }) {
  const [info, setInfo] = useState<Info[] | 'chyba' | null>(null);
  const [pick, setPick] = useState<Record<string, number>>({});
  useEffect(() => {
    let on = true;
    fetch(`/api/test/rozbor?key=${encodeURIComponent(testKey)}`, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { tasks: Info[] }) => on && setInfo(j.tasks.filter((t) => ids.includes(t.id))))
      .catch(() => on && setInfo('chyba'));
    return () => { on = false; };
  }, [testKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = Array.isArray(info) ? info : [];
  const ready = list.length > 0 && list.every((t) => pick[t.id] != null);
  const finish = () => {
    ids.forEach((id) => rateRow(testKey, result.at, id, pick[id] ?? 0));
    if (fixed) { // vstupní test a testy nanečisto posouvají denní plán: konstrukce se započítá až teď, podle vlastního hodnocení
      const rows = result.rows.filter((x) => ids.includes(x.id) && LESSON_META[x.les]);
      if (rows.length) recordTest(rows.map((x) => ({ les: x.les, ok: (pick[x.id] ?? 0) >= x.max })));
    }
    onDone();
    window.scrollTo({ top: 0 }); // výsledky začínají nahoře, ne tam, kde žák hodnotil konstrukce
  };

  return (
    <>
      <section className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Test odevzdán</p>
        <h1 style={{ margin: 0, fontSize: 'clamp(26px,4vw,36px)' }}>Nejdřív si ohodnoť rýsování</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 720 }}>Konstrukce počítač nezkontroluje. Podívej se na správné řešení, porovnej ho se svým výkresem a klikni, kolik bodů by ti dal Cermat. Pak uvidíš výsledek celého testu.</p>
      </section>
      {info === null && <p className="muted" role="status">Načítám řešení…</p>}
      {info === 'chyba' && <p role="alert" style={{ color: 'var(--bad)', fontWeight: 600 }}>Řešení se nepodařilo načíst. Obnov stránku a zkus to znovu.</p>}
      {list.map((t) => {
        const max = result.rows.find((x) => x.id === t.id)?.max ?? Math.max(0, ...(t.rubric ?? []).map((r) => r.pts));
        return (
          <section key={t.id} className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 14px' }}><h2 style={{ margin: 0, fontSize: 22 }}>Úloha {t.id}</h2><span className="muted">{result.rows.find((x) => x.id === t.id)?.topic}</span><span className="pill" style={{ background: 'var(--soft)' }}>{String(max).replace('.', ',')} {bodu(max)}</span></div>
            {t.img && <H className="fig2" html={t.img} />}
            <H style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.5 }} html={t.q} />
            <div className="fb ok" style={{ gap: 8 }}><b>Správné řešení krok za krokem:</b>{t.exp ? <H style={{ fontSize: 17 }} html={t.exp} /> : <span>Řešení není k dispozici.</span>}</div>
            <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <legend style={{ fontWeight: 700, fontSize: 18, padding: 0, marginBottom: 6 }}>Kolik bodů ti patří? Klikni na to, co sedí na tvůj výkres.</legend>
              {(t.rubric ?? []).map((r) => (
                <label key={r.pts} className="opt" style={{ alignItems: 'flex-start', borderColor: pick[t.id] === r.pts ? 'var(--blue)' : undefined, background: pick[t.id] === r.pts ? 'var(--blueT)' : undefined }}>
                  <input type="radio" name={`self-${t.id}`} checked={pick[t.id] === r.pts} onChange={() => setPick((x) => ({ ...x, [t.id]: r.pts }))} />
                  <span><b>{r.pts} {bodu(r.pts)}</b>{' – '}{r.text.charAt(0).toUpperCase() + r.text.slice(1)}</span>
                </label>
              ))}
            </fieldset>
          </section>
        );
      })}
      <div className="tbtns"><button type="button" className="btn pri big" disabled={!ready} onClick={finish}>Potvrdit body a ukázat výsledek ▶</button>{!ready && list.length > 0 && <span className="small muted">Vyber body u každé konstrukce.</span>}</div>
    </>
  );
}
