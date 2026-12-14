'use client';
import Link from 'next/link';
import { TESTS, LESSONS, MATH_MODULES, isNanecisto } from '@/lib/content';
import { dayNo, skillLevel, streakLength } from '@/lib/engine/leitner';
import { useProgress } from '@/lib/client/progress';
import { LESSON_IDS } from '@/components/DailyPractice';

const LV = [{ n: 'zatím nezačato', c: '#CBD5E1' }, { n: 'nejde ti', c: '#DC2626' }, { n: 'učíš se', c: '#F59E0B' }, { n: 'umíš', c: '#16A34A' }];
const lv3 = (l: number) => (l >= 4 ? 3 : l >= 2 ? 2 : l);

function Chart({ pts, goal, max }: { pts: { at: number; got: number }[]; goal?: number | null; max: number }) {
  if (!pts.length) return <p className="muted small">Zatím žádný test. Napiš první a uvidíš tu svůj růst.</p>;
  const W = 520, Hh = 180, pad = 28, step = pts.length > 1 ? (W - pad * 2) / (pts.length - 1) : 0;
  const X = (i: number) => (pts.length > 1 ? pad + i * step : W / 2), Y = (v: number) => Hh - pad - (v / max) * (Hh - pad * 2);
  return (
    <svg viewBox={`0 0 ${W} ${Hh}`} width="100%" role="img" aria-label="Body v testech nanečisto">
      {[0, 0.5, 1].map((f) => <g key={f}><line x1={pad} x2={W - pad} y1={Y(max * f)} y2={Y(max * f)} stroke="#E3E8F2" /><text x={4} y={Y(max * f) + 4} fontSize="11" fill="#64748B">{Math.round(max * f)}</text></g>)}
      {goal != null && <line x1={pad} x2={W - pad} y1={Y(goal)} y2={Y(goal)} stroke="#16A34A" strokeDasharray="5 4" />}
      <polyline fill="none" stroke="#6D4AFF" strokeWidth="3" points={pts.map((q, i) => `${X(i)},${Y(q.got)}`).join(' ')} />
      {pts.map((q, i) => <g key={q.at}><circle cx={X(i)} cy={Y(q.got)} r="5" fill="#6D4AFF" /><text x={X(i)} y={Y(q.got) - 10} fontSize="12" textAnchor="middle" fontWeight="700">{q.got}</text></g>)}
    </svg>
  );
}

export function ProgressView({ parent = false }: { parent?: boolean }) {
  const p = useProgress();
  const today = dayNo();
  const stepsDone = LESSON_IDS.filter((id) => (p.steps[id] ?? 0) >= (LESSONS[id]?.steps.length ?? 99)).length;
  const levels = LESSON_IDS.map((id) => ({ id, l: lv3(p.skills[id] ? skillLevel(p.skills[id]) : 0) }));
  const cnt = [0, 0, 0, 0]; levels.forEach((x) => cnt[x.l]++);
  const cermat = Object.entries(p.results).filter(([k]) => ['vstup', 'n1', 'n2', 'n3'].includes(k) || isNanecisto(k)).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k }))).sort((a, b) => a.at - b.at);
  const sc = Object.values(p.scores), avg = sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : null;
  const st = streakLength(p.streak, today);
  const goalPts = p.goal.points;
  const last3 = cermat.slice(-3);
  const area = new Map<string, { g: number; m: number }>();
  last3.forEach((a) => a.rows.forEach((r) => { const k = LESSONS[r.les] ? `${r.les} ${LESSONS[r.les].name}` : r.topic; const o = area.get(k) ?? { g: 0, m: 0 }; o.g += r.got; o.m += r.max; area.set(k, o); }));
  const weak = [...area.entries()].map(([k, o]) => ({ k, pct: Math.round((o.g / o.m) * 100) })).filter((x) => x.pct < 100).sort((a, b) => a.pct - b.pct).slice(0, 6);
  const lost = last3.flatMap((a) => a.rows.map((r) => ({ ...r, test: a.key }))).filter((r) => r.sec > 0).sort((a, b) => b.sec - a.sec).slice(0, 5);
  const kpi = (v: string | number, l: string, c?: string) => <div className="card" style={{ padding: 18, textAlign: 'center' }}><b className="sg" style={{ fontSize: 30, color: c }}>{v}</b><div className="small muted">{l}</div></div>;

  return (
    <>
      {parent && <div className="rbanner" style={{ marginTop: 12 }}>👨‍👩‍👧 Přehled dítěte. Zatím vidíte data z tohoto zařízení; po propojení účtů (fáze 4) se budou načítat ze serveru. <Link href="/ucet">Propojení rodič–dítě</Link></div>}
      <p className="eyebrow" style={{ margin: '12px 0 0' }}>{parent ? 'Přehled dítěte' : 'Můj pokrok'}</p>
      <h1 className="h1" style={{ margin: '4px 0', fontSize: 'clamp(34px,5vw,52px)' }}>{parent ? 'Jak se dítěti daří' : 'Jak se zlepšuješ'}</h1>
      <p className="muted" style={{ fontSize: 18, maxWidth: 760 }}>Body v testech nanečisto, co už umíš, kde ztrácíš body a čas a jak často procvičuješ.</p>
      {!cermat.length && !Object.keys(p.skills).length && <div className="card" style={{ padding: 18, background: 'var(--blueT)' }}>Zatím tu nejsou žádná data. <Link href="/test/vstup"><b>Napiš vstupní test</b></Link> nebo <Link href="/denni"><b>začni denní procvičování</b></Link>.</div>}

      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', margin: '16px 0' }}>
        {kpi(cermat.length ? `${cermat[cermat.length - 1].got}/50` : '–', 'poslední test nanečisto')}
        {kpi(last3.length ? Math.round(last3.reduce((s, a) => s + a.got, 0) / last3.length) : '–', 'průměr posledních 3 testů')}
        {kpi(`${stepsDone}/${LESSON_IDS.length}`, 'lekcí prošlo')}
        {kpi(avg != null ? `${avg} %` : '–', 'průměr v mini-testech', 'var(--ok)')}
        {kpi(`🔥 ${st}`, st === 1 ? 'den v řadě' : 'dní v řadě')}
      </div>

      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))' }}>
        <section className="card" style={{ padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Body v testech nanečisto</h2>
          <span className="small muted">Matika, max. 50 bodů{goalPts ? `, zelená čára je cíl (${goalPts} ze 100 ≈ ${Math.round(goalPts / 2)} z 50 v matice)` : ''}.</span>
          <Chart pts={cermat} max={50} goal={goalPts ? goalPts / 2 : null} />
          {!goalPts && <Link href="/cil" className="small">🎯 Nastav si cíl</Link>}
        </section>
        <section className="card" style={{ padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Kde ztrácíš body</h2>
          {weak.length ? <div style={{ display: 'grid', gap: 10 }}>{weak.map((w) => <div key={w.k}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{w.k}</span><b>{w.pct} %</b></div><div style={{ height: 8, borderRadius: 99, background: 'var(--line)' }}><div style={{ width: `${w.pct}%`, height: '100%', borderRadius: 99, background: w.pct < 50 ? '#DC2626' : '#F59E0B' }} /></div></div>)}</div> : <p className="muted small">Až napíšeš test nanečisto, uvidíš tu témata, kde chybí body.</p>}
        </section>
        <section className="card" style={{ padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Kde ztrácíš čas</h2>
          {lost.length ? <div className="tlost">{lost.map((r) => <div key={r.test + r.id}><span>Úloha {r.id} · {r.topic}</span><b>{Math.floor(r.sec / 60)}:{String(r.sec % 60).padStart(2, '0')}</b></div>)}</div> : <p className="muted small">Měříme čas na každou úlohu v testu. Najdeš tu ty, které ti zabraly nejvíc.</p>}
        </section>
        <section className="card" style={{ padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Co už umíš</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }} className="small">{[3, 2, 1, 0].map((b) => <span key={b}><i style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: LV[b].c, marginRight: 6 }} />{LV[b].n} ({cnt[b]})</span>)}</div>
          {MATH_MODULES.map((m) => (
            <div key={m.num} style={{ marginTop: 12 }}><b className="small">Modul {m.num} · {m.name}</b>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>{m.les.map(([id, name]) => <Link key={id} href={`/lekce/${id}`} title={`${id} ${name}: ${LV[levels.find((x) => x.id === id)?.l ?? 0].n}`} style={{ width: 38, height: 38, borderRadius: 10, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, textDecoration: 'none', color: '#fff', background: LV[levels.find((x) => x.id === id)?.l ?? 0].c }}>{id}</Link>)}</div></div>
          ))}
        </section>
        <section className="card" style={{ padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Moje testy</h2>
          <div style={{ display: 'grid', gap: 8 }}>{Object.values(TESTS).filter((t) => !isNanecisto(t.key)).map((t) => { const l = p.results[t.key]?.[0]; return <div key={t.key} style={{ display: 'flex', gap: 10, alignItems: 'center' }}><span style={{ flex: 1 }}>{t.full}</span>{l ? <><b>{l.got}/{l.max}</b><Link className="btn" href={`/vysledky/${t.key}`}>Rozbor</Link></> : <Link className="btn" href={`/test/${t.key}`}>Začít</Link>}</div>; })}</div>
        </section>
        <section className="card" style={{ padding: 20 }}>
          <h2 style={{ marginTop: 0 }}>Kam dál</h2>
          <div className="rlinks"><Link className="btn" href="/denni">🔥 Denní procvičování</Link><Link className="btn" href="/cil">🎯 Můj cíl</Link><Link className="btn" href="/testy">📝 Testy nanečisto</Link></div>
        </section>
      </div>
    </>
  );
}
