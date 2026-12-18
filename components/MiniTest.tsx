'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MINI, type MiniTask } from '@/lib/generators/mini';
import { withSeed } from '@/lib/generators/rng';
import { checkAnswer, formatNum, parseNum } from '@/lib/engine/answers';
import { recordExtra, saveScore } from '@/lib/client/progress';

type Fb = { cls: 'ok' | 'warn' | 'bad'; title: string; html: string; val: string };

export function MiniTest({ id, name }: { id: string; name: string }) {
  const [seed, setSeed] = useState<number | null>(null);
  const [tasks, setTasks] = useState<MiniTask[]>([]);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<Fb['cls'][]>([]);
  const [fb, setFb] = useState<Fb | null>(null);
  const [val, setVal] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const start = () => {
    const s = Math.floor(Math.random() * 2 ** 31); // seed se uloží k pokusu (fáze 5), aby šel rozbor znovu zobrazit
    setSeed(s); setTasks(withSeed(s, MINI[id])); setI(0); setRes([]); setFb(null); setVal('');
  };
  useEffect(start, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!fb) input.current?.focus(); }, [i, fb, tasks.length]);

  if (!tasks.length) return <p className="muted">Načítám…</p>;
  const done = i >= tasks.length;

  if (done) {
    const ok = res.filter((r) => r === 'ok').length;
    const pct = Math.round((ok / tasks.length) * 100);
    return (
      <section className="card art" style={{ marginTop: 16 }}>
        <p className="eyebrow">Mini-test · {id} {name}</p>
        <h1 style={{ margin: 0 }}>{ok} z {tasks.length} správně ({pct} %)</h1>
        <p>{pct >= 80 ? 'Skvělé, tohle umíš.' : pct >= 50 ? 'Dobré, ještě si projdi to, co nevyšlo.' : 'Vrať se do lekce a zkus to znovu s novými čísly.'}</p>
        <div className="navrow"><Link className="btn" href={`/lekce/${id}`}>Zopakovat lekci</Link><button className="btn" onClick={start}>Nový mini-test</button><Link className="btn pri" href="/prehled">Zpět na přehled</Link></div>
      </section>
    );
  }

  const t = tasks[i];
  const hint = t.ex ? 'výraz, např. 3x² − 2x + 1' : t.frac ? 'zlomek v základním tvaru, např. 3/4' : '';
  const correct = t.ex ? t.ex : t.disp ?? (formatNum(t.a) + (t.u ? (t.u === '°' ? '' : ' ') + t.u : ''));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = val.trim();
    if (!v) return;
    let f: Fb;
    if (checkAnswer(t, v)) f = { cls: 'ok', title: 'Správně!', html: correct, val: v };
    else if (t.frac && parseNum(v) != null && Math.abs((parseNum(v) as number) - t.a) < 1e-9)
      f = { cls: 'warn', title: 'Skoro! Počítáš správně, ale chybí krácení.', html: correct, val: v };
    else f = { cls: 'bad', title: 'Tohle nevyšlo.', html: t.sol || t.why, val: v };
    setFb(f); setRes((r) => [...r, f.cls]);
    recordExtra('ma', f.cls === 'ok');
  };
  const next = () => {
    if (i < tasks.length - 1) { setI(i + 1); setFb(null); setVal(''); }
    else { saveScore(id, Math.round((res.filter((r) => r === 'ok').length / tasks.length) * 100)); setI(i + 1); }
  };

  return (
    <>
      <div className="crumb"><Link href={`/lekce/${id}`}>← Zpět do lekce</Link><span aria-hidden="true">/</span><span>Mini-test · {id} {name}</span></div>
      <div className="lesson">
        <section className="card art">
          <p className="eyebrow">Úloha {i + 1} z {tasks.length}</p>
          <form className="math" autoComplete="off" onSubmit={submit} style={{ fontSize: 22 }}>
            <div style={{ fontSize: 'clamp(20px,2.6vw,24px)', fontWeight: 600, lineHeight: 1.4 }} dangerouslySetInnerHTML={{ __html: t.q }} />
            {t.img && <div dangerouslySetInnerHTML={{ __html: t.img }} />}
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, font: "500 13px Interpunkce,'Plus Jakarta Sans',sans-serif" }} className="muted">
              Tvoje odpověď{hint ? ` (${hint})` : ''}
              <input ref={input} className="ans" inputMode="text" disabled={!!fb} value={fb ? fb.val : val} onChange={(e) => setVal(e.target.value)} />
            </label>
            {!fb && <button className="btn pri" type="submit">Zkontrolovat</button>}
          </form>
          {fb && (
            <>
              <div className={`fb ${fb.cls}`}><b className="t">{fb.title}</b><div className="math" style={{ fontSize: 20 }} dangerouslySetInnerHTML={{ __html: fb.cls === 'bad' ? fb.html : `Správně: ${fb.html}` }} /></div>
              <div className="navrow"><Link className="btn" href={`/lekce/${id}`}>Zopakovat lekci</Link><button className="btn pri" onClick={next}>{i < tasks.length - 1 ? 'Další úloha →' : 'Zobrazit výsledek →'}</button></div>
            </>
          )}
        </section>
        <aside className="side"><div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <b className="sg" style={{ fontSize: 18 }}>Průběh testu</b>
          <div className="grid6">{tasks.map((_, k) => <span key={k} className={`cell ${k < res.length ? (res[k] === 'ok' ? 'g' : res[k] === 'warn' ? 'y' : 'r') : k === i ? 'cur' : ''}`} style={{ cursor: 'default' }}>{k + 1}</span>)}</div>
          <p className="small muted" style={{ margin: 0 }}>Čísla se pokaždé vygenerují nová. Počítá se nejlepší výsledek.</p>
        </div></aside>
      </div>
    </>
  );
}
