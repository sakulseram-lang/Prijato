'use client';
import Link from 'next/link';
import { TESTS, LESSON_META } from '@/lib/content';
import { useProgress } from '@/lib/client/progress';

const mm = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const col = (p: number) => (p >= 80 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)');

export function TestStats() {
  const p = useProgress();
  const A = Object.entries(p.results).filter(([k]) => TESTS[k]).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k, nm: TESTS[k].full }))).sort((a, b) => a.at - b.at);
  const head = <><div className="crumb"><Link href="/testy">← Testy nanečisto</Link><span aria-hidden="true">/</span><span>Předchozí výsledky</span></div><p className="eyebrow" style={{ margin: '12px 0 0' }}>Testy nanečisto</p><h1 className="h1" style={{ margin: '4px 0', fontSize: 'clamp(32px,4.6vw,48px)' }}>Tvoje výsledky z testů</h1></>;
  if (!A.length) return <>{head}<section className="card" style={{ padding: 24 }}><p style={{ margin: 0 }}>Zatím nemáš napsaný žádný test. Po prvním testu tu uvidíš průměry, kde nejčastěji chybuješ a kde ti utíká čas.</p><p><Link className="btn pri" href="/test/vstup">Napsat vstupní test</Link></p></section></>;

  const pc = (a: { got: number; max: number }) => Math.round((a.got / a.max) * 100);
  const avg = Math.round(A.reduce((s, a) => s + pc(a), 0) / A.length);
  const avgMin = Math.round(A.reduce((s, a) => s + a.secs, 0) / A.length / 60);
  const areas = new Map<string, { n: string; got: number; max: number }>();
  const les = new Map<string, { id: string; lost: number }>();
  A.forEach((a) => a.rows.forEach((x) => {
    const n = LESSON_META[x.les] ? `${x.les} ${LESSON_META[x.les].name}` : x.topic;
    const o = areas.get(n) ?? { n, got: 0, max: 0 }; o.got += x.got; o.max += x.max; areas.set(n, o);
    if (x.got < x.max) { const c = les.get(x.les) ?? { id: x.les, lost: 0 }; c.lost += x.max - x.got; les.set(x.les, c); }
  }));
  const areaList = [...areas.values()].sort((a, b) => a.got / a.max - b.got / b.max);
  const recs = [...les.values()].sort((a, b) => b.lost - a.lost).slice(0, 6);
  const empty = Math.round(A.reduce((s, a) => s + a.rows.filter((x) => !x.ans && x.max > 0 && x.shown === '–').length, 0) / A.length);
  const kpi = (v: string | number, l: string) => <div className="card" style={{ padding: 16, textAlign: 'center' }}><b className="sg" style={{ fontSize: 28 }}>{v}</b><div className="small muted">{l}</div></div>;

  return (
    <>
      {head}
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', margin: '12px 0' }}>{kpi(A.length, 'napsaných testů')}{kpi(`${avg} %`, 'průměrná úspěšnost')}{kpi(`${avgMin} min`, 'průměrný čas')}{kpi(empty, 'prázdných úloh v testu')}</div>
      <section className="card" style={{ padding: 20, marginBottom: 16 }}>
        <h2 style={{ marginTop: 0 }}>Vývoj</h2>
        <div style={{ overflowX: 'auto' }}><div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 160, minWidth: Math.max(A.length * 64, 300) }}>
          {A.map((a) => <Link key={a.at} href={`/vysledky/${a.key}`} title={`${a.nm}: ${a.got}/${a.max} b`} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', height: '100%', textDecoration: 'none', color: 'inherit', gap: 4 }}><span className="small"><b>{a.got}</b></span><span style={{ width: '70%', height: `${Math.max(4, pc(a))}%`, background: col(pc(a)), borderRadius: 6 }} /></Link>)}
        </div></div>
      </section>
      <section className="card" style={{ padding: 20, marginBottom: 16 }}>
        <h2 style={{ marginTop: 0 }}>Průměr podle témat</h2><span className="small muted">Ze všech testů dohromady, od nejslabšího.</span>
        <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>{areaList.map((a) => { const q = Math.round((a.got / a.max) * 100); return <div key={a.n} style={{ display: 'grid', gridTemplateColumns: 'minmax(120px,240px) 1fr 50px', gap: 10, alignItems: 'center' }}><b className="small">{a.n}</b><div style={{ height: 10, borderRadius: 99, background: 'var(--line)' }}><i style={{ display: 'block', width: `${q}%`, height: '100%', borderRadius: 99, background: col(q) }} /></div><span>{q} %</span></div>; })}</div>
      </section>
      {recs.length > 0 && (
        <section className="card" style={{ padding: 20, marginBottom: 16 }}>
          <h2 style={{ marginTop: 0 }}>Kde nejčastěji chybuješ</h2>
          <div style={{ display: 'grid', gap: 8 }}>{recs.map((r) => <div key={r.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}><b>{r.id} {LESSON_META[r.id]?.name ?? ''}</b><span className="muted small">utekly {r.lost} b</span><span style={{ flex: 1 }} />{LESSON_META[r.id] && <><Link className="btn" href={`/lekce/${r.id}`}>Lekce</Link><Link className="btn" href={`/mini/${r.id}`}>Mini-test</Link></>}</div>)}</div>
        </section>
      )}
      <section className="card" style={{ padding: 20 }}>
        <h2 style={{ marginTop: 0 }}>Všechny pokusy</h2>
        <div style={{ display: 'grid', gap: 8 }}>{A.slice().reverse().map((a) => <Link key={a.at} href={`/vysledky/${a.key}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, padding: '10px 12px', borderRadius: 12, background: 'var(--soft)', textDecoration: 'none', color: 'inherit' }}><b style={{ flex: 1 }}>{a.nm}</b><span className="muted small">{new Date(a.at).toLocaleDateString('cs-CZ')}</span><b>{a.got}/{a.max} b</b><span className="muted small">{mm(a.secs)}</span></Link>)}</div>
      </section>
    </>
  );
}
