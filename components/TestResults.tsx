'use client';
// Výsledky testu: port resultsPage z prototypu (hlavička s koláčem, rozbor, seznam pokusů, rozbalovací úlohy).
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LESSON_META, CZ_META, type TestMeta } from '@/lib/content';
import { rateRow, useProgress } from '@/lib/client/progress';
import { Donut } from '@/components/SubjectOverview';
import { TestAnalysis } from '@/components/TestAnalysis';
import { SelfRate, pendingSelf } from '@/components/SelfRate';

const H = ({ html, className, style }: { html: string; className?: string; style?: React.CSSProperties }) => <div className={className} style={style} dangerouslySetInnerHTML={{ __html: html }} />; // obsah je náš (content/data)
const czDate = (at: number) => new Date(at).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric' });
const pcol = (p: number) => (p >= 70 ? 'var(--ok)' : p >= 40 ? 'var(--warn)' : 'var(--bad)');
const bodTxt = (n: number) => (n === 1 ? 'bod' : 'body');

type Review = Record<string, { q: string; m?: string; img?: string; exp?: string }>;

export function TestResults({ test }: { test: TestMeta }) {
  const p = useProgress();
  const L = p.results[test.key] ?? [];
  // Zadání a postupy úloh se dotahují ze serveru až po odevzdání (jen s nárokem na test); v prohlížeči před tím nejsou.
  const [rev, setRev] = useState<Review | 'chyba' | null>(null);
  useEffect(() => { window.scrollTo({ top: 0 }); }, []); // po odevzdání vždy od začátku výsledků
  const hasResults = L.length > 0;
  useEffect(() => {
    if (!hasResults) return;
    let on = true;
    fetch(`/api/test/rozbor?key=${encodeURIComponent(test.key)}`, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { tasks: ({ id: string } & Review[string])[] }) => on && setRev(Object.fromEntries(j.tasks.map((t) => [t.id, t]))))
      .catch(() => on && setRev('chyba'));
    return () => { on = false; };
  }, [test.key, hasResults]);
  const [sel, setSel] = useState(0);
  const [all, setAll] = useState(false);
  const isNan = test.fixed || /^(vstup|nanecisto|n\d)/.test(test.key);
  const backHref = isNan ? '/testy' : test.key.startsWith('cj') ? '/cestina' : '/prehled', backTxt = isNan ? '← Testy nanečisto' : '← Lekce';
  const title = test.full;
  if (!L.length) return (
    <div className="card" style={{ padding: 28 }}><h1 style={{ margin: '0 0 8px', fontSize: 28 }}>Zatím žádné pokusy</h1><p className="muted">Napiš {title.toLowerCase()} a výsledky uvidíš tady.</p><Link className="btn pri" href={`/test/${test.key}`}>Spustit test</Link></div>
  );
  // Konstrukce se nejdřív ohodnotí (řešení + bodování), teprve potom se ukáže výsledek a statistika.
  const pend = pendingSelf(L[0], test.tasks.filter((t) => t.type === 'self').map((t) => t.id));
  if (pend.length) return <SelfRate testKey={test.key} result={L[0]} ids={pend} fixed={test.fixed} onDone={() => setSel(0)} />;
  const pcs = L.map((a) => (a.got / a.max) * 100);
  const bestI = L.reduce((bi, a, k) => (a.got / a.max > L[bi].got / L[bi].max ? k : bi), 0);
  const ord = L.map((_, k) => k).sort((x, y) => pcs[y] - pcs[x] || x - y);
  const newBtn = <Link className="btn pri" href={`/test/${test.key}`}>Napsat nový pokus</Link>;
  const back = <Link className="btn" href={backHref}>{isNan ? 'Zpět na testy' : 'Zpět na lekce'}</Link>;

  if (all) {
    const avgP = Math.round(pcs.reduce((s, v) => s + v, 0) / pcs.length), bP = Math.round(pcs[bestI]);
    const box = (n: React.ReactNode, t: string, color: string) => <div className="card" style={{ flex: '1 1 180px', padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 2 }}><b className="sg" style={{ fontSize: 32, color }}>{n}</b><span className="small muted">{t}</span></div>;
    return (
      <>
        <div className="crumb"><Link href={backHref}>{backTxt}</Link><span aria-hidden="true">/</span><span>Moje pokusy · {title}</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><h1 style={{ margin: 0, fontSize: 'clamp(28px,4vw,36px)' }}>Moje pokusy</h1><p className="muted" style={{ margin: 0 }}>{title} · seřazené od nejlepšího po nejhorší. Klikni na pokus a uvidíš celý rozbor.</p></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>{box(`${avgP} %`, 'průměr ze všech pokusů', 'var(--blueD)')}{box(`🏆 ${bP} %`, `nejlepší výsledek · ${L[bestI].got} z ${L[bestI].max} bodů`, 'var(--ok)')}{box(L.length, L.length === 1 ? 'pokus' : L.length < 5 ? 'pokusy' : 'pokusů', 'var(--ink)')}</div>
        {!isNan && <p className="small muted" style={{ margin: 0 }}>Výsledky modulových testů se do statistiky lekcí nepočítají.</p>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 760 }}>{ord.map((k, n) => { const a = L[k], pc = Math.round(pcs[k]);
          return (
            <button type="button" key={a.at} className="card" onClick={() => { setSel(k); setAll(false); }} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 16px', width: '100%', textAlign: 'left', padding: '16px 20px', cursor: 'pointer', font: 'inherit', color: 'inherit' }}>
              <span className="mnum" style={{ background: n === 0 ? '#16A34A' : 'var(--soft)', color: n === 0 ? '#fff' : 'var(--ink)', width: 36, height: 36, fontSize: 16 }}>{n + 1}.</span>
              <span style={{ flex: '1 1 160px', display: 'flex', flexDirection: 'column' }}><b>Pokus {L.length - k}{k === bestI ? ' 🏆' : ''}</b><span className="small muted">{czDate(a.at)}</span></span>
              <b style={{ color: pcol(pc), fontSize: 18 }}>{a.got} / {a.max}</b><b style={{ minWidth: 56, textAlign: 'right', fontSize: 18, color: pcol(pc) }}>{pc} %</b>
            </button>); })}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>{newBtn}{back}</div>
      </>
    );
  }

  const idx = Math.min(sel, L.length - 1), r = L[idx], prev = L[idx + 1], best = L[bestI];
  const pct = Math.round((r.got / r.max) * 100), bad = r.rows.filter((x) => x.got < x.max);
  const pill = (t: string, st?: React.CSSProperties) => <span className="pill" style={{ fontSize: 14, padding: '6px 12px', background: 'var(--soft)', color: 'var(--ink)', ...st }}>{t}</span>;
  const d = prev ? r.got - prev.got : 0;
  const color = pct >= 70 ? '#16A34A' : pct >= 40 ? '#F59E0B' : '#DC2626';
  const sub = bad.length
    ? (test.fixed ? 'Níž najdeš rozbor po oblastech, co ti vzalo nejvíc času, lekce na doplnění a plán do přijímaček. Úplně dole je rozbor každé úlohy.'
      : `Body ti utekly hlavně tady: ${[...new Set(bad.map((b) => b.topic.toLowerCase()))].join(', ')}. Klikni na úlohu níž a uvidíš celý rozbor.`)
    : 'Všechno správně, skvělá práce.';

  return (
    <>
      <div className="crumb"><Link href={backHref}>{backTxt}</Link><span aria-hidden="true">/</span><button type="button" onClick={() => setAll(true)} style={{ border: 0, background: 'none', padding: '8px 0', cursor: 'pointer', color: 'var(--blueD)', fontWeight: 500, fontSize: 15 }}>Moje pokusy</button><span aria-hidden="true">/</span><span>Pokus {L.length - idx}</span></div>
      <section className="card" style={{ padding: 28, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 32 }}>
        <Donut pct={pct} color={color} />
        <div style={{ flex: '1 1 360px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p className="eyebrow" style={{ margin: 0 }}>Pokus {L.length - idx} · {czDate(r.at)}</p>
          <h1 style={{ margin: 0, fontSize: 'clamp(28px,4vw,36px)' }}>{pct >= 70 ? 'Výborně, ' : pct >= 40 ? 'Dobrý základ, ' : ''}{r.got} z {r.max} bodů{pct >= 70 ? '!' : ''}</h1>
          <p className="muted" style={{ margin: 0, fontSize: 17 }}>{sub}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 14, background: 'var(--okT)', alignSelf: 'flex-start' }}><span style={{ fontSize: 22 }} aria-hidden="true">🏆</span><span><b style={{ color: 'var(--ok)', fontSize: 18 }}>Nejlepší výsledek: {best.got} z {best.max} bodů ({Math.round((best.got / best.max) * 100)} %)</b><br /><span className="small muted">Pokus {L.length - bestI} · do statistiky lekcí se nepočítá</span></span></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {pill(`Čas: ${Math.ceil(r.secs / 60)} min z ${test.min}`)}
            {prev && pill(`Předchozí pokus: ${prev.got} z ${prev.max}`)}
            {prev && pill(`${d >= 0 ? '+' : '−'}${Math.abs(d)} ${Math.abs(d) === 1 ? 'bod' : Math.abs(d) < 5 && d !== 0 ? 'body' : 'bodů'}`, d >= 0 ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--badT)', color: 'var(--bad)' })}
          </div>
        </div>
      </section>
      {test.fixed && <TestAnalysis testKey={test.key} r={r} />}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 24 }}>
        <section style={{ flex: '3 1 520px', display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '8px 14px' }}><h2 style={{ margin: 0, fontSize: 24 }}>Rozbor všech úloh</h2><span className="small muted">{rev === null ? 'Načítám rozbor…' : rev === 'chyba' ? 'Rozbor se nepodařilo načíst, zkus stránku obnovit.' : 'Klikni na úlohu a rozbalí se celé řešení.'}</span></div>
          {r.rows.map((x) => {
            const meta = test.tasks.find((y) => y.id === x.id);
            const t = rev && rev !== 'chyba' ? rev[x.id] : undefined;
            const ok = x.got === x.max;
            return (
              <details key={x.id} className="card" style={{ padding: 0, overflow: 'hidden' }} open={!ok && !test.fixed}>
                <summary style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 14px', padding: '16px 20px', cursor: 'pointer', listStyle: 'none' }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', display: 'inline-grid', placeItems: 'center', fontWeight: 800, color: '#fff', background: ok ? 'var(--ok)' : 'var(--bad)' }}>{ok ? '✓' : '✗'}</span>
                  <b>Úloha {x.id}</b><span className="muted">{x.topic}</span><span style={{ flex: 1 }} />
                  <span className="pill" style={ok ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--badT)', color: 'var(--bad)' }}>{x.got} / {x.max} {x.max === 1 ? 'bod' : bodTxt(x.max)}</span>
                  <span className="small" style={{ color: 'var(--blueD)', fontWeight: 600 }}>Rozebrat ▾</span>
                </summary>
                <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 12, borderTop: '1px solid var(--line)' }}>
                  <div style={{ height: 4 }} />
                  {t?.img && <H className="fig2" html={t.img} />}
                  {t?.q && <H style={{ fontSize: 18, fontWeight: 600, lineHeight: 1.5 }} html={t.q} />}{t?.m && <H className="zm math" html={t.m} />}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px', fontSize: 17 }}><span>Tvoje odpověď: <b style={{ color: ok ? 'var(--ok)' : 'var(--bad)' }}>{x.shown}</b></span><span>Správně: <b style={{ color: 'var(--ok)' }} dangerouslySetInnerHTML={{ __html: x.correct }} /></span></div>
                  {meta?.type === 'self' && (
                    <div className="navrow" style={{ justifyContent: 'flex-start', alignItems: 'center' }}><span className="small">Kolik bodů by ti dal Cermat?</span>
                      {Array.from({ length: x.max + 1 }, (_, k) => <button key={k} className={`btn ${x.got === k && x.shown.includes('sebehodnocení') ? 'pri' : ''}`} onClick={() => rateRow(test.key, r.at, x.id, k)}>{k}</button>)}</div>
                  )}
                  {t?.exp ? <div className={`fb ${ok ? 'ok' : 'bad'}`} style={{ gap: 8 }}><b>{ok ? 'Máš to dobře. Takhle se to počítá:' : 'Rozbor krok za krokem:'}</b><H style={{ fontSize: 17 }} html={t.exp} /></div> : <p className="small muted" style={{ margin: 0 }}>U tohoto staršího pokusu se rozbor neuložil.</p>}
                  {CZ_META[x.les.slice(1)] && x.les[0] === 'c' && <Link className="btn" style={{ alignSelf: 'flex-start', background: 'var(--blueT)', borderColor: 'transparent', color: 'var(--blueD)', fontWeight: 600 }} href={`/cestina/lekce/${x.les.slice(1)}`}>Zopakovat lekci {x.les.slice(1)} →</Link>}
                  {LESSON_META[x.les] && <Link className="btn" style={{ alignSelf: 'flex-start', background: 'var(--blueT)', borderColor: 'transparent', color: 'var(--blueD)', fontWeight: 600 }} href={`/lekce/${x.les}`}>Zopakovat lekci {x.les} →</Link>}
                </div>
              </details>
            );
          })}
        </section>
        <aside style={{ flex: '1 1 280px', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 12, position: 'sticky', top: 90 }}>
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}><b className="sg" style={{ fontSize: 18 }}>Moje pokusy</b>
            <p className="small muted" style={{ margin: 0 }}>Seřazené od nejlepšího po nejhorší. Klikni na pokus a podívej se, jak jsi ho napsal.</p>
            {ord.map((k) => { const a = L[k], pc = Math.round((a.got / a.max) * 100);
              return (
                <button type="button" key={a.at} onClick={() => setSel(k)} aria-pressed={k === idx} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left', padding: '10px 14px', borderRadius: 12, border: `2px solid ${k === idx ? 'var(--blue)' : 'var(--line)'}`, background: k === idx ? 'var(--blueT)' : 'var(--card)', cursor: 'pointer', font: 'inherit', color: 'inherit' }}>
                  <b style={{ whiteSpace: 'nowrap' }}>Pokus {L.length - k}{k === bestI ? ' 🏆' : ''}</b><span className="small muted" style={{ flex: 1, whiteSpace: 'nowrap' }}>{czDate(a.at)}</span><b style={{ color: pcol(pc) }}>{a.got} / {a.max}</b><span className="small muted" style={{ minWidth: 40, textAlign: 'right' }}>{pc} %</span>
                </button>); })}
          </div>
          {test.key === 'vstup' && <div className="card" style={{ padding: 20, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', background: 'light-dark(#FDECEC,#3A1616)' }}><span style={{ fontSize: 28 }}>📖</span><div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: 2 }}><b>Matematiku máš za sebou</b><span className="small muted">Zkus i vstupní test z češtiny, ať víš, jak jsi na tom ve všem.</span></div><Link className="btn pri" href="/test/cjvstup">Pokračovat vstupním testem z češtiny →</Link></div>}
          <button type="button" className="btn" onClick={() => setAll(true)}>Všechny pokusy a průměr</button>{newBtn}{back}
        </aside>
      </div>
    </>
  );
}
