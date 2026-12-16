'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { CzQ } from '@/content/czech/types';
import { recordExtra, saveScore } from '@/lib/client/progress';
import { H } from '@/components/ui';

const shuffle = <T,>(a: T[]) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

/** Mini-test z češtiny: 6 úloh z banku, na výběr z možností, u chyby vysvětlení. */
export function CzMini({ id, name, bank }: { id: string; name: string; bank: CzQ[] }) {
  const [qs, setQs] = useState<CzQ[]>([]);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [res, setRes] = useState<boolean[]>([]);
  // možnosti se míchají, ať správná není pořád první
  const start = () => { setQs(shuffle(bank).slice(0, 6).map((q) => { const o = shuffle(q.o); return { ...q, o, c: o.indexOf(q.o[q.c]) }; })); setI(0); setPick(null); setRes([]); };
  useEffect(start, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!qs.length) return <p className="muted">Načítám…</p>;

  if (i >= qs.length) {
    const ok = res.filter(Boolean).length, pct = Math.round((ok / qs.length) * 100);
    return (
      <section className="card art" style={{ marginTop: 16 }}>
        <p className="eyebrow">Mini-test · {id} {name}</p>
        <h1 style={{ margin: 0 }}>{ok} z {qs.length} správně ({pct} %)</h1>
        <p>{pct >= 80 ? 'Skvělé, tohle umíš.' : pct >= 50 ? 'Dobré, ještě si projdi to, co nevyšlo.' : 'Vrať se do lekce a zkus to znovu.'}</p>
        <div className="navrow"><Link className="btn" href={`/cestina/lekce/${id}`}>Zopakovat lekci</Link><button className="btn" onClick={start}>Nový mini-test</button><Link className="btn pri" href="/cestina">Zpět na češtinu</Link></div>
      </section>
    );
  }
  const q = qs[i];
  const choose = (k: number) => { if (pick != null) return; setPick(k); setRes((r) => [...r, k === q.c]); recordExtra('cj', k === q.c); };
  const next = () => { if (i === qs.length - 1) saveScore('c' + id, Math.round(([...res].filter(Boolean).length / qs.length) * 100)); setI(i + 1); setPick(null); };
  return (
    <>
      <div className="crumb"><Link href={`/cestina/lekce/${id}`}>← Zpět do lekce</Link><span aria-hidden="true">/</span><span>Mini-test · {id} {name}</span></div>
      <div className="lesson">
        <section className="card art">
          <p className="eyebrow">Úloha {i + 1} z {qs.length}</p>
          <H as="p" className="czq" html={q.q} />
          <div className="opts" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))' }}>
            {q.o.map((o, k) => <button key={k} type="button" className="opt" disabled={pick != null} onClick={() => choose(k)} dangerouslySetInnerHTML={{ __html: o }} style={pick == null ? undefined : k === q.c ? { borderColor: '#16A34A', background: '#E7F7EC' } : k === pick ? { borderColor: '#DC2626', background: '#FDECEC' } : undefined} />)}
          </div>
          {pick != null && (
            <>
              <div className={`fb ${pick === q.c ? 'ok' : 'bad'}`}><b className="t">{pick === q.c ? 'Správně!' : 'Tohle nevyšlo.'}</b><H html={q.why} /></div>
              <div className="navrow"><Link className="btn" href={`/cestina/lekce/${id}`}>Zopakovat lekci</Link><button className="btn pri" onClick={next}>{i < qs.length - 1 ? 'Další úloha →' : 'Zobrazit výsledek →'}</button></div>
            </>
          )}
        </section>
        <aside className="side"><div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <b className="sg" style={{ fontSize: 18 }}>Průběh testu</b>
          <div className="grid6">{qs.map((_, k) => <span key={k} className={`cell ${k < res.length ? (res[k] ? 'g' : 'r') : k === i ? 'cur' : ''}`} style={{ cursor: 'default' }}>{k + 1}</span>)}</div>
        </div></aside>
      </div>
    </>
  );
}
