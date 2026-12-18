'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { answered, type Answers, type TestDef, type TestTask } from '@/lib/engine/grade';
import { LESSON_META } from '@/lib/content';
import { recordTest, saveResult, type TestResult } from '@/lib/client/progress';

const H = ({ html, className }: { html: string; className?: string }) => <div className={className} dangerouslySetInnerHTML={{ __html: html }} />; // obsah je náš (content/data)
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const kind: Record<TestTask['type'], string> = { num: 'napiš výsledek', expr: 'napiš výraz', txt: 'napiš odpověď', xy: 'napiš obě neznámé', self: 'nakresli na papír a po odevzdání se ohodnoť', yn: 'rozhodni, zda je tvrzení pravdivé', mc: 'vyber jednu možnost' };

/** Souhrnný test (matika + čeština): test se spustí rovnou a po odevzdání se místo výsledků zavolá onFinish. */
export type Combo = { part: 1 | 2; label: string; onFinish: (r: TestResult) => void };

export function TestRunner({ test, top, combo }: { test: TestDef; top?: React.ReactNode; combo?: Combo }) {
  const router = useRouter();
  const T = test.tasks;
  const max = useMemo(() => T.reduce((a, t) => a + t.pts, 0), [T]);
  const [started, setStarted] = useState(!!combo);
  const [i, setI] = useState(0);
  // Během testu: bez menu webu (jako u zkoušky) a po přechodu na jinou úlohu nahoru, ať je zadání hned vidět.
  useEffect(() => {
    if (!started) return;
    document.documentElement.setAttribute('data-exam', '');
    return () => document.documentElement.removeAttribute('data-exam');
  }, [started]);
  const firstRender = useRef(true);
  useEffect(() => { if (firstRender.current) { firstRender.current = false; return; } window.scrollTo({ top: 0 }); }, [i]);
  const [a, setA] = useState<Answers>({});
  const [left, setLeft] = useState(test.min * 60);
  const t0 = useRef(0);
  const tm = useRef<Record<string, number>>({});
  const doneRef = useRef(false);

  const aRef = useRef(a); aRef.current = a; // nejnovější odpovědi i pro časovač (jinak by po vypršení času šly staré)
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const submit = async () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setBusy(true); setErr('');
    // Hodnotí server: správné odpovědi se do prohlížeče před odevzdáním nikdy neposílají.
    let res: { rows: TestResult['rows']; got: number; max: number } | null = null;
    for (let k = 0; k < 3 && !res; k++) {
      try {
        const r = await fetch('/api/test/vyhodnotit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: test.key, answers: aRef.current, sec: tm.current }) });
        if (r.ok) res = await r.json(); else if (r.status === 403 || r.status === 404) break;
      } catch { /* zkusí se znovu */ }
    }
    if (!res) { doneRef.current = false; setBusy(false); setErr('Odevzdání se nepovedlo. Odpovědi máš dál na obrazovce, zkus to znovu.'); return; }
    const { rows, got } = res;
    const result: TestResult = { got, max, secs: Math.min(test.min * 60, Math.floor((Date.now() - t0.current) / 1000)), at: Date.now(), rows };
    saveResult(test.key, result);
    const selfIds = T.filter((x) => x.type === 'self').map((x) => x.id); // konstrukce se do plánu započítají až po vlastním hodnocení (SelfRate)
    if (test.fixed) recordTest(rows.filter((r) => LESSON_META[r.les] && !selfIds.includes(r.id)).map((r) => ({ les: r.les, ok: r.got === r.max }))); // vstupní test a testy nanečisto posouvají denní plán
    if (combo) combo.onFinish(result);
    else router.push(`/vysledky/${test.key}`);
  };

  const submitRef = useRef(submit); submitRef.current = submit;
  useEffect(() => {
    if (!started) return;
    t0.current = Date.now();
    const iv = setInterval(() => {
      const l = Math.max(0, test.min * 60 - Math.floor((Date.now() - t0.current) / 1000));
      setLeft(l);
      const id = T[curRef.current]?.id;
      if (id) tm.current[id] = (tm.current[id] ?? 0) + 1;
      if (l <= 0) void submitRef.current();
    }, 1000);
    return () => clearInterval(iv);
  }, [started]); // eslint-disable-line react-hooks/exhaustive-deps
  const curRef = useRef(0);
  curRef.current = i;

  if (!started) {
    const first = test.key === 'vstup' || test.key === 'cjvstup', n = new Set(T.map((t) => t.id.split('.')[0])).size;
    const li = (ic: string, b: string, p?: string) => <li><span className="tiico" aria-hidden="true">{ic}</span><span><b>{b}</b>{p && <><br /><span className="muted">{p}</span></>}</span></li>;
    return (
      <>
        {top}
        <div className="crumb"><Link href="/testy">← Testy nanečisto</Link><span aria-hidden="true">/</span><span>{test.full}</span></div>
        <section className="card tintro">
          <p className="eyebrow" style={{ margin: 0 }}>{first ? 'Tvůj první test' : 'Test nanečisto'}</p>
          <h1 style={{ margin: 0, fontSize: 'clamp(30px,4.6vw,44px)' }}>{test.full}</h1>
          <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 680 }}>{first ? 'Zjistíme, jak jsi na přijímačky připravený. Test má stejnou kostru jako skutečná zkouška. Piš ho poctivě a bez pomoci, plán pak bude přesnější.' : test.fixed ? 'Stejná obtížnost, stavba i bodování jako skutečná přijímací zkouška. Ber ho jako generálku.' : test.note}</p>
          <div className="tistats"><div><b>{n}</b><span>úloh</span></div><div><b>{max}</b><span>bodů</span></div><div><b>{test.min}</b><span>minut</span></div></div>
          <div className="tibox"><b style={{ fontSize: 19 }}>Než test spustíš, rozmysli si to a připrav se</b>
            <ul className="tilist">{test.key.startsWith('cj') ? <>{li('📖', 'Žádné nápovědy', 'Slovníky ani pravidla si nehledej. U přijímaček je mít nebudeš.')}{li('✍️', 'Piš celé slovo', 'U úloh s textem piš opravené slovo celé, ne jen písmeno.')}</> : <>{li('📝', 'Papír a tužku na výpočty', 'U některých úloh si postup piš na papír, jako u přijímaček.')}{li('📐', 'Rýsovací potřeby', 'Pravítko s ryskou, kružítko, ostrou tužku a propisku na obtažení výsledku konstrukce.')}{li('🚫', 'Žádnou kalkulačku', 'U přijímaček ji mít nebudeš, tak ani tady.')}</>}{li('⏱️', `${test.min} minut v klidu`, 'Po spuštění se rozběhne čas a nejde zastavit. Vyber si chvíli, kdy tě nikdo nebude rušit.')}</ul></div>
          <div className="tibox" style={{ background: 'var(--okT)' }}><b style={{ fontSize: 19 }}>Co tě čeká po odevzdání</b>
            <p style={{ margin: 0 }}>Detailní analýza tvojí připravenosti: kolik bodů máš v každé oblasti, kde ti utekl čas, které lekce si doplnit, a plán do přijímaček na míru.{first ? ' Test pak najdeš v sekci Testy nanečisto mezi testy nanečisto a můžeš si ho kdykoli zopakovat.' : ''}</p></div>
          <div className="tbtns"><button type="button" className="btn pri big" onClick={() => setStarted(true)}>Mám vše připravené, spustit test ▶</button><Link className="btn big" href="/testy">Ještě ne</Link></div>
        </section>
      </>
    );
  }

  const t = T[i];
  // Úvodní text (šedý rámeček na začátku zadání) jde před obrázek, samotná otázka až za něj.
  const cm = /^<div class="small"[^>]*>([\s\S]*?)<\/div>/.exec(t.q);
  const ctx = cm ? cm[1] : '', q = cm ? t.q.slice(cm[0].length) : t.q;
  const set = (id: string, v: string) => setA((x) => ({ ...x, [id]: v }));
  const letter = (k: number) => String.fromCharCode(65 + k);
  let field: React.ReactNode;
  if (t.type === 'num' || t.type === 'expr' || t.type === 'txt')
    field = <div className="math"><input className="ans" style={t.type === 'expr' ? { minWidth: 'min(100%,380px)' } : undefined} autoComplete="off" autoCapitalize="off" spellCheck={false} inputMode={t.type === 'num' ? 'decimal' : 'text'} aria-label="Výsledek" value={a[t.id] ?? ''} onChange={(e) => set(t.id, e.target.value)} />{t.u && <span style={{ fontSize: 20 }}> {t.u}</span>}</div>;
  else if (t.type === 'xy')
    field = <div className="math" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 20 }}>{(['x', 'y'] as const).map((v) => <label key={v} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{v} = <input className="ans" style={{ width: 120 }} autoComplete="off" value={a[`${t.id}|${v}`] ?? ''} onChange={(e) => set(`${t.id}|${v}`, e.target.value)} /></label>)}</div>;
  else if (t.type === 'self') field = <p className="muted">Konstrukci nakresli na papír. Hned po odevzdání testu uvidíš správné řešení a bodování a sám si dáš body.</p>;
  else if (t.type === 'yn')
    field = <div className="opts" style={{ gridTemplateColumns: 'repeat(2,minmax(0,140px))' }}>{([['A', 'ANO'], ['N', 'NE']] as const).map(([k, l]) => <label key={k} className="opt"><input type="radio" name="t" checked={a[t.id] === k} onChange={() => set(t.id, k)} />{l}</label>)}</div>;
  else
    field = <div className="opts">{t.o?.map((o, k) => <label key={k} className="opt"><input type="radio" name="t" checked={a[t.id] === String(k)} onChange={() => set(t.id, String(k))} /><span>{letter(k)}) <span dangerouslySetInnerHTML={{ __html: o }} /></span></label>)}</div>;

  const doneCount = T.filter((x) => x.type !== 'self' && answered(x, a)).length;
  const countable = T.filter((x) => x.type !== 'self').length;

  return (
    <>
      <div className="tbar">
        <div className="tbar-in">
          <span className="mnum" style={{ background: test.col }}>{test.num ?? '✓'}</span>
          <div className="tbar-t"><b className="tfull">{test.full}</b><b className="tshort">{test.name ?? test.full}</b><span>{combo ? `Souhrnný test · část ${combo.part} ze 2 · ${combo.label}` : 'Ostrý režim · výsledky až po odevzdání'}</span></div>
          <span className={`timer${left < 300 ? ' low' : ''}`} aria-label="Zbývající čas">⏱ {mmss(left)}</span>
          <button className="btn pri" disabled={busy} onClick={() => { if (confirm(`Odevzdat test? Vyplněno ${doneCount} z ${countable} úloh.`)) void submit(); }}>{busy ? 'Hodnotím…' : 'Odevzdat'}</button>
        </div>
        <div className="tbar-prog" role="progressbar" aria-label="Vyplněno" aria-valuemin={0} aria-valuemax={countable} aria-valuenow={doneCount}><i style={{ width: `${countable ? (doneCount / countable) * 100 : 0}%` }} /></div>
      </div>
      {err && <p role="alert" style={{ margin: '8px 0 0', color: 'var(--bad)', fontWeight: 600 }}>{err}</p>}
      <div className="lesson trun">
        <section className="card art">
          <div className="tmeta"><p className="eyebrow" style={{ margin: 0 }}>Úloha {t.id} <span className="muted" style={{ fontWeight: 600 }}>· {i + 1} z {T.length}</span></p><span className="small muted">{kind[t.type]} · {String(t.pts).replace('.', ',')} {t.pts === 1 ? 'bod' : t.pts < 1 ? 'bodu' : t.pts < 5 ? 'body' : 'bodů'}</span></div>
          {ctx && <H className="tctx" html={ctx} />}
          {t.img && <H className="tfig" html={t.img} />}
          <H className="zq" html={q} />
          {t.m && <H className="zm math" html={t.m} />}
          {field}
          <div className="navrow">
            {i > 0 ? <button className="btn" onClick={() => setI(i - 1)}>← Úloha {T[i - 1].id}</button> : <span />}
            {i < T.length - 1 ? <button className="btn pri" onClick={() => setI(i + 1)}>Úloha {T[i + 1].id} →</button> : <button className="btn pri" onClick={() => { if (confirm('Odevzdat test?')) void submit(); }}>Odevzdat test</button>}
          </div>
        </section>
        <aside className="side">
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <b className="sg" style={{ fontSize: 18 }}>Úlohy v testu</b>
            <div className="grid4">{T.map((x, k) => <button key={x.id} type="button" className={`cell ${k === i ? 'cur' : ''} ${x.type !== 'self' && answered(x, a) ? 'done' : ''}`} onClick={() => setI(k)} aria-label={`Úloha ${x.id}`}>{x.id}</button>)}</div>
            <div className="small muted">vyplněno {doneCount} z {countable}</div>
          </div>
          <div className="card" style={{ padding: 20 }}><b className="sg" style={{ fontSize: 18 }}>Jako u přijímaček</b><p className="small muted" style={{ margin: '6px 0 0' }}>{test.note} {String(max).replace('.', ',')} bodů, {test.min} minut{test.key.startsWith('cj') ? '.' : ', bez kalkulačky.'}</p></div>
        </aside>
      </div>
    </>
  );
}
