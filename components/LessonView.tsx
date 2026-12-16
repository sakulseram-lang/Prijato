'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Lesson } from '@/lib/content';
import { markStep, useProgress } from '@/lib/client/progress';

const Html = ({ html, className }: { html: string; className?: string }) => <div className={className} dangerouslySetInnerHTML={{ __html: html }} />; // obsah je náš (content/data), ne od uživatele

export function LessonView({ id, lesson, moduleLabel, cardCount = 0, cz = false }: { id: string; lesson: Lesson; moduleLabel: string; cardCount?: number; cz?: boolean }) {
  const pk = cz ? 'c' + id : id; // klíč pokroku: čeština má předponu c, ať se nepletou čísla lekcí
  const mini = cz ? `/cestina/mini/${id}` : `/mini/${id}`;
  const back = cz ? '/cestina' : '/prehled';
  const n = lesson.steps.length;
  const p = useProgress();
  const done = Math.min(p.steps[pk] ?? 0, n);
  const [i, setI] = useState(0);
  useEffect(() => { setI(Math.min(done, n - 1)); /* jen při prvním načtení */ // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const st = lesson.steps[i];
  const go = (k: number) => { setI(k); window.scrollTo({ top: 0 }); };

  return (
    <>
      <div className="crumb"><Link href={back}>← Lekce</Link><span aria-hidden="true">/</span><span>{moduleLabel}</span><span style={{ marginLeft: 'auto' }}>Krok {i + 1} z {n}</span></div>
      <div className="lesson">
        <nav className="card steps" aria-label="Kroky lekce">
          <p className="sg" style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 700 }}>{id} {lesson.name}</p>
          {lesson.steps.map((x, k) => (
            <button key={k} type="button" className={k === i ? 'on' : ''} onClick={() => go(k)}>
              <span className={`dot ${k === i ? 'cur' : k < done ? 'done' : ''}`}>{k + 1}</span>{x.title}
            </button>
          ))}
          {cardCount > 0 && <Link href={cz ? `/cestina/karticky/${id}` : `/karticky/${id}`} style={{ marginTop: 8, background: 'var(--blueT)', color: 'var(--blueD)', fontWeight: 600 }}>🃏 Kartičky · {cardCount}</Link>}
          <Link href={mini} style={{ marginTop: 8, background: 'var(--warnT)', color: 'var(--warn)', fontWeight: 600 }}>Mini-test · 6 úloh</Link>
        </nav>
        <article className="card art">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="eyebrow">Krok {i + 1} · {st.title}</p>
            <h1 style={{ margin: 0, fontSize: 'clamp(26px,3.5vw,34px)' }} dangerouslySetInnerHTML={{ __html: st.heading.replace(': ', ':<br>') }} />
          </div>
          <Html html={st.html} />
          {st.examples.map((e, k) => (
            <section key={k} className="exm" aria-label="Vyřešený příklad">
              <span className="tag">{st.examples.length > 1 ? `Příklad ${k + 1} · ` : 'Příklad · '}jako z přijímaček · {e.typ}</span>
              <p className="zad" dangerouslySetInnerHTML={{ __html: e.q }} />
              {e.z && <Html className="math" html={e.z} />}
              <details>
                <summary>Nejdřív si to zkus, pak ukaž řešení krok za krokem</summary>
                <ol>{e.s.map(([h, t], j) => <li key={j}><div><b className="h">{h}</b><span dangerouslySetInnerHTML={{ __html: t }} /></div></li>)}</ol>
                <div className="res">Výsledek: <span style={{ fontSize: 20, color: 'var(--ok)' }} dangerouslySetInnerHTML={{ __html: e.r }} /></div>
              </details>
            </section>
          ))}
          <div className="navrow">
            {i > 0 ? <button className="btn" onClick={() => go(i - 1)}>← Předchozí krok</button> : <span />}
            {i < n - 1
              ? <button className="btn pri" onClick={() => { markStep(pk, i + 1); go(i + 1); }}>Další krok →</button>
              : <Link className="btn pri" href={mini} onClick={() => markStep(pk, n)}>Hotovo, jdu na mini-test →</Link>}
          </div>
        </article>
      </div>
    </>
  );
}
