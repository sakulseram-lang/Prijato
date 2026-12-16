'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { H } from '@/components/ui';
import { recordExtra } from '@/lib/client/progress';
import { back, current, isDone, mark, shuffle, startRound, toRepeat, type Item, type Round } from '@/lib/engine/deck';

export type LessonOpt = { id: string; name: string; count: number };

export function CardsDeck({ items, lessons, lessonId, lessonName, backHref, subject = 'ma' }: { items: Item[]; lessons?: LessonOpt[]; lessonId?: string; lessonName?: string; backHref?: string; subject?: 'ma' | 'cj' }) {
  const [lesson, setLesson] = useState('');             // '' = všechny lekce
  const [mixed, setMixed] = useState(false);
  const [round, setRound] = useState<Round>(() => startRound(items));
  const [flip, setFlip] = useState(false);

  const pool = useCallback((l: string) => (l ? items.filter((x) => x.lesson === l) : items), [items]);
  const begin = useCallback((list: Item[], mix: boolean) => { setRound(startRound(mix ? shuffle(list) : list)); setFlip(false); }, []);

  const total = round.items.length;
  const it = current(round);
  const done = isDone(round);
  const answer = useCallback((knew: boolean) => { setRound((r) => mark(r, knew)); setFlip(false); if (lessonId) recordExtra(subject, knew); }, [lessonId, subject]);
  const step = useCallback(() => { setRound((r) => back(r)); setFlip(false); }, []);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('select, input, textarea') || e.metaKey || e.ctrlKey || e.altKey || done) return;
      const onButton = !!t.closest('button, a');
      if (e.key === 'ArrowLeft') { e.preventDefault(); flip ? answer(false) : step(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); flip ? answer(true) : undefined; }
      else if ((e.key === ' ' || e.key === 'ArrowUp' || e.key === 'ArrowDown') && !(onButton && e.key === ' ')) { e.preventDefault(); setFlip((f) => !f); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [flip, done, answer, step]);

    const repeat = toRepeat(round);

  return (
    <div className="kd">
      {lessonId ? (
        <div className="crumb"><Link href={backHref ?? `/lekce/${lessonId}`}>← Zpět do lekce</Link><span aria-hidden="true">/</span><span>Kartičky · {lessonId} {lessonName}</span></div>
      ) : null}
      <div className="kd-top">
        <h1>Kartičky</h1>
        <div className="kd-tools">
          {lessons && (
            <label className="kd-sel"><span className="sr">Lekce</span>
              <select value={lesson} onChange={(e) => { setLesson(e.target.value); begin(pool(e.target.value), mixed); }}>
                <option value="">Všechny lekce · {items.length}</option>
                {lessons.map((l) => <option key={l.id} value={l.id}>{l.id} {l.name} · {l.count}</option>)}
              </select>
            </label>
          )}
          <button type="button" className={`kd-chip${mixed ? ' on' : ''}`} aria-pressed={mixed} onClick={() => { const m = !mixed; setMixed(m); begin(pool(lesson), m); }}>🔀 Zamíchat</button>
        </div>
      </div>

      {!total ? <p className="muted">V téhle lekci zatím nejsou žádné kartičky.</p> : done ? (
        <section className="kd-end">
          <span className="kd-emoji" aria-hidden="true">🎉</span>
          <h2>Kolo máš za sebou</h2>
          <div className="kd-sum">
            <div className="kd-pill no"><b>{round.learning.length}</b> Nevěděl jsem</div>
            <div className="kd-pill ok"><b>{round.known.length}</b> Věděl jsem</div>
          </div>
          <span className="smbar kd-bar" aria-hidden="true"><i style={{ flex: round.known.length || 0.0001, background: 'var(--ok)' }} /><i style={{ flex: round.learning.length || 0.0001, background: '#F59E0B' }} /></span>
          <div className="kd-btns">
            {repeat.length > 0 && <button type="button" className="btn pri big" onClick={() => begin(mixed ? shuffle(repeat) : repeat, false)}>Procvičit, co jsem nevěděl ({repeat.length})</button>}
            <button type="button" className="btn big" onClick={() => begin(pool(lesson), mixed)}>Začít znovu</button>
          </div>
          {lessonId && <div className="kd-btns"><Link className="btn" href={`/lekce/${lessonId}`}>Zpět do lekce</Link><Link className="btn" href={`/mini/${lessonId}`}>Mini-test →</Link></div>}
        </section>
      ) : it && (
        <>
          <div className="kd-prog" aria-live="polite">
            <span className="kd-pill no" title="Nevěděl jsem"><b>{round.learning.length}</b></span>
            <span className="kd-count">{round.i + 1} / {total}</span>
            <span className="kd-pill ok" title="Věděl jsem"><b>{round.known.length}</b></span>
          </div>
          <span className="smbar kd-bar" aria-hidden="true"><i style={{ flex: round.i || 0.0001, background: 'var(--blue)' }} /><i style={{ flex: total - round.i, background: 'var(--soft)' }} /></span>

          <button type="button" className={`kd-card${flip ? ' flip' : ''}`} onClick={() => setFlip((f) => !f)} aria-label={flip ? 'Odpověď. Kliknutím kartičku otočíš zpět na otázku.' : 'Otázka. Kliknutím kartičku otočíš na odpověď.'}>
            <span className="kd-in">
              <span className="kd-face front" aria-hidden={flip}>
                <span className="kd-tag">Otázka · {it.lesson}</span>
                <H as="span" className="kd-txt" html={it.q} />
                <span className="kd-hint">Klikni a otoč</span>
              </span>
              <span className="kd-face back" aria-hidden={!flip}>
                <span className="kd-tag">Odpověď</span>
                <H as="span" className="kd-txt kd-ans" html={it.a} />
                {it.why && <H as="span" className="kd-why" html={it.why} />}
              </span>
            </span>
          </button>

          <div className="kd-nav">
            <button type="button" className="kd-no" onClick={() => answer(false)} disabled={!flip}><span aria-hidden="true">✗</span> Nevěděl jsem</button>
            <button type="button" className="kd-back" onClick={step} disabled={round.i === 0} aria-label="Předchozí kartička">←</button>
            <button type="button" className="kd-yes" onClick={() => answer(true)} disabled={!flip}><span aria-hidden="true">✓</span> Věděl jsem</button>
          </div>
          <p className="small muted kd-keys">{flip ? 'Dál: ← nevěděl jsem · → věděl jsem' : 'Nejdřív si odpověď řekni nahlas, pak kartičku otoč (mezerník).'}</p>
        </>
      )}
    </div>
  );
}
