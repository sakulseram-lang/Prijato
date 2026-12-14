'use client';
import Link from 'next/link';
import { useState } from 'react';
import type { TestDef } from '@/lib/engine/grade';
import { LESSONS } from '@/lib/content';
import { rateRow, useProgress } from '@/lib/client/progress';

const H = ({ html, className }: { html: string; className?: string }) => <div className={className} dangerouslySetInnerHTML={{ __html: html }} />; // obsah je náš (content/data)
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function TestResults({ test }: { test: TestDef }) {
  const p = useProgress();
  const list = p.results[test.key] ?? [];
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState<string | null>(null);
  const r = list[sel];
  if (!r) return (<section className="card art" style={{ marginTop: 16 }}><h1 style={{ margin: 0 }}>Zatím tu není žádný výsledek</h1><p className="muted">Napiš test a rozbor se objeví tady.</p><Link className="btn pri" href={`/test/${test.key}`}>Začít test</Link></section>);

  const pct = Math.round((r.got / r.max) * 100);
  const byLes = new Map<string, { got: number; max: number; topic: string }>();
  r.rows.forEach((x) => { const c = byLes.get(x.les) ?? { got: 0, max: 0, topic: x.topic }; c.got += x.got; c.max += x.max; byLes.set(x.les, c); });
  const weak = [...byLes.entries()].filter(([, v]) => v.got < v.max).sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max);
  const slow = [...r.rows].filter((x) => x.sec > 0).sort((a, b) => b.sec - a.sec).slice(0, 3);
  const verdict = pct >= 80 ? 'Výborně, tohle je na dobré cestě.' : pct >= 60 ? 'Slušný základ. Podívej se na slabá témata níže.' : pct >= 40 ? 'Je kam růst. Doporučení níže ti ukážou, kde začít.' : 'Nevadí, od toho tu rozbor je. Začni lekcemi níže.';

  return (
    <>
      <div className="crumb"><Link href="/testy">← Procvičování</Link><span aria-hidden="true">/</span><span>Výsledek · {test.full}</span></div>
      <section className="card" style={{ padding: 28, display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'center' }}>
        <div className="donut" style={{ ['--p' as string]: pct }}><svg viewBox="0 0 36 36" width="150" height="150"><circle cx="18" cy="18" r="15.9" fill="none" stroke="#E3E8F2" strokeWidth="3.5" /><circle cx="18" cy="18" r="15.9" fill="none" stroke={pct >= 60 ? '#16A34A' : '#F59E0B'} strokeWidth="3.5" strokeDasharray={`${pct} 100`} strokeLinecap="round" transform="rotate(-90 18 18)" /></svg><b>{pct} %</b></div>
        <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h1 style={{ margin: 0, fontSize: 32 }}>{r.got} z {r.max} bodů</h1>
          <p style={{ margin: 0 }}>{verdict}</p>
          <p className="small muted" style={{ margin: 0 }}>Čas: {mmss(r.secs)} z {test.min}:00 · {new Date(r.at).toLocaleDateString('cs-CZ')}</p>
          {list.length > 1 && <label className="small muted">Starší pokusy: <select value={sel} onChange={(e) => setSel(+e.target.value)}>{list.map((x, k) => <option key={x.at} value={k}>{new Date(x.at).toLocaleString('cs-CZ')} · {x.got}/{x.max} b</option>)}</select></label>}
          <div className="navrow" style={{ justifyContent: 'flex-start' }}><Link className="btn pri" href={`/test/${test.key}`}>Napsat znovu</Link><Link className="btn" href="/testy">Další testy</Link><Link className="btn" href="/denni">Denní procvičování</Link></div>
        </div>
      </section>

      <section className="card" style={{ padding: 24, marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>Kde ztrácíš body</h2>
        {weak.length === 0 ? <p>Všechno správně. Skvělé!</p> : (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }}>
            {weak.map(([les, v]) => (
              <li key={les} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', padding: '10px 12px', borderRadius: 12, background: 'var(--soft)' }}>
                <b>{LESSONS[les] ? `${les} ${LESSONS[les].name}` : v.topic}</b><span className="muted small">{v.got} z {v.max} b</span><span style={{ flex: 1 }} />
                {LESSONS[les] && <><Link className="btn" href={`/lekce/${les}`}>Lekce</Link><Link className="btn" href={`/mini/${les}`}>Mini-test</Link></>}
              </li>
            ))}
          </ul>
        )}
        {slow.length > 0 && <p className="small muted" style={{ marginBottom: 0 }}>Nejvíc času sis vzal na úlohy: {slow.map((x) => `${x.id} (${mmss(x.sec)})`).join(', ')}.</p>}
      </section>

      <section style={{ marginTop: 16, display: 'grid', gap: 10 }}>
        <h2 style={{ margin: '8px 0 0' }}>Rozbor úloh</h2>
        {r.rows.map((x) => {
          const t = test.tasks.find((y) => y.id === x.id);
          const full = x.got === x.max, none = x.got === 0;
          return (
            <article key={x.id} className="card" style={{ padding: 16, borderLeft: `6px solid ${full ? '#16A34A' : none ? '#DC2626' : '#F59E0B'}` }}>
              <button type="button" onClick={() => setOpen(open === x.id ? null : x.id)} style={{ all: 'unset', cursor: 'pointer', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', width: '100%' }}>
                <b>Úloha {x.id}</b><span className="muted">{x.topic}</span><span style={{ flex: 1 }} /><span className="pill" style={{ background: full ? '#E7F7EC' : none ? '#FDECEC' : 'var(--warnT)' }}>{x.got}/{x.max} b</span><span aria-hidden="true">{open === x.id ? '▲' : '▼'}</span>
              </button>
              {open === x.id && t && (
                <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
                  {t.img && <H html={t.img} />}<H html={t.q} />{t.m && <H className="math" html={t.m} />}
                  <div className="small"><b>Tvoje odpověď:</b> {x.shown} · <b>Správně:</b> {x.correct}</div>
                  {t.type === 'self' && (
                    <div className="navrow" style={{ justifyContent: 'flex-start', alignItems: 'center' }}><span className="small">Kolik bodů by ti dal Cermat?</span>
                      {Array.from({ length: x.max + 1 }, (_, k) => <button key={k} className={`btn ${x.got === k && x.shown.includes('sebehodnocení') ? 'pri' : ''}`} onClick={() => rateRow(test.key, r.at, x.id, k)}>{k} b</button>)}</div>
                  )}
                  {t.exp ? <div><b>Postup krok za krokem:</b><H html={t.exp} /></div> : null}
                  {LESSONS[x.les] && <Link className="btn" style={{ alignSelf: 'flex-start' }} href={`/lekce/${x.les}`}>Zopakovat lekci {x.les}</Link>}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </>
  );
}
