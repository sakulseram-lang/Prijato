'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { QUICK } from '@/content/quick-test';
import { ShareTest } from '@/components/ShareTest';
import { nb } from '@/lib/site';
import './quick.css';

const SUB = { ma: 'Matematika', cz: 'Čeština' } as const;

/** Krátký test bez účtu. Výsledek zůstává jen na obrazovce, nikam se neposílá. */
export function QuickTest() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [ans, setAns] = useState<number[]>([]);
  const head = useRef<HTMLHeadingElement>(null);
  const fb = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) { window.scrollTo({ top: 0 }); head.current?.focus({ preventScroll: true }); } }, [i]);
  useEffect(() => { if (pick !== null) fb.current?.scrollIntoView({ block: 'nearest' }); }, [pick]);

  const next = () => { if (pick === null) return; moved.current = true; setAns((a) => [...a, pick]); setPick(null); setI(i + 1); };
  const again = () => { setAns([]); setPick(null); setI(0); };

  if (i >= QUICK.length) {
    const ok = QUICK.filter((t, k) => ans[k] === t.ok).length;
    const lost = QUICK.filter((t, k) => ans[k] !== t.ok);
    const czFirst = lost.filter((t) => t.sub === 'cz').length > lost.filter((t) => t.sub === 'ma').length;
    const full = [{ href: '/test/vstup', t: 'Celý test z matiky' }, { href: '/test/cjvstup', t: 'Celý test z češtiny' }];
    if (czFirst) full.reverse();
    return (
      <section className="card qt" aria-labelledby="qt-h">
        <p className="eyebrow">Výsledek</p>
        <h1 id="qt-h" ref={head} tabIndex={-1}>{ok} z {QUICK.length} správně</h1>
        <ul className="qt-list">
          {QUICK.map((t, k) => { const good = ans[k] === t.ok; return <li key={t.tema}><span className={good ? 'ok' : 'bad'}>{good ? 'Umí' : 'Chyba'}</span><b>{t.tema}</b><em>{SUB[t.sub]}</em></li>; })}
        </ul>
        <p>{nb(lost.length ? 'Na chybách se dá získat nejvíc bodů. Pět úloh ale na odhad výsledku nestačí. Celý vstupní test ukáže, kde se body ztrácí v celých přijímačkách.' : 'Výborně, na tyhle chytáky se hodně lidí nachytá. Celý vstupní test ukáže, jestli to platí i u ostatních typů úloh.')}</p>
        <div className="qt-next">
          <div><h2>Celý vstupní test zdarma</h2><p>{nb('Bodování a čas jako u přijímaček, rozbor hned po odevzdání. Stačí e-mail. Matika trvá 70 minut, čeština 60.')}</p>
            {full.map((x, k) => <Link key={x.href} className={`btn big${k ? '' : ' pri'}`} href={x.href}>{x.t}</Link>)}
          </div>
          <div><h2>Jste rodič?</h2><p>{nb('Pošlete stejných 5 úloh dítěti a uvidíte, jak si povede.')}</p><ShareTest className="btn big" />
            <Link className="qt-a" href="/#cena">Co je v celé přípravě</Link></div>
        </div>
        <button type="button" className="linkbtn" style={{ alignSelf: 'flex-start' }} onClick={again}>Zkusit znovu</button>
      </section>
    );
  }

  const t = QUICK[i], good = pick === t.ok;
  return (
    <section className="card qt" aria-labelledby="qt-h">
      <div className="qt-bar" aria-hidden="true">{QUICK.map((_, k) => <i key={k} className={k < i ? 'done' : k === i ? 'on' : undefined} />)}</div>
      <p className="eyebrow">Úloha {i + 1} z {QUICK.length} · {SUB[t.sub]}</p>
      <h1 id="qt-h" ref={head} tabIndex={-1} className="qt-q">{nb(t.q)}</h1>
      <div className="qt-opts">
        {t.opts.map((o, k) => (
          <button key={o} type="button" disabled={pick !== null} onClick={() => setPick(k)}
            className={pick === null ? undefined : k === t.ok ? 'ok' : k === pick ? 'bad' : 'dim'}>
            <span aria-hidden="true">{'ABCD'[k]}</span>{nb(o)}
          </button>
        ))}
      </div>
      {pick === null ? <p className="small muted" style={{ margin: 0 }}>Klikněte na odpověď, vysvětlení uvidíte hned.</p> : (
        <div ref={fb} className="qt-fb">
          <div className={`fb ${good ? 'ok' : 'bad'}`} role="status">
            <b className="t">{good ? 'Správně!' : `Správně je ${'ABCD'[t.ok]}: ${t.opts[t.ok]}`}</b>
            <ol>{t.why.map((w) => <li key={w}>{nb(w)}</li>)}</ol>
          </div>
          <button type="button" className="btn pri big" onClick={next}>{i < QUICK.length - 1 ? 'Další úloha' : 'Zobrazit výsledek'}</button>
        </div>
      )}
    </section>
  );
}
