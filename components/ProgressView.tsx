'use client';
import Link from 'next/link';
import { useState } from 'react';
import { TESTS, LESSONS, MATH_MODULES, isNanecisto, lessonName } from '@/lib/content';
import { dayNo, skillLevel, streakLength } from '@/lib/engine/leitner';
import { useProgress } from '@/lib/client/progress';
import { LESSON_IDS } from '@/components/DailyPractice';

const LV = [{ n: 'zatím nezačato', c: '#CBD5E1' }, { n: 'nejde ti', c: '#DC2626' }, { n: 'učíš se', c: '#F59E0B' }, { n: 'umíš', c: '#16A34A' }];
const lv3 = (l: number) => (l >= 4 ? 3 : l >= 2 ? 2 : l);
const cl = (v: number) => (v >= 80 ? '#16A34A' : v >= 50 ? '#D97706' : '#DC2626');
const mm = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const dny = (n: number) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');
const Seg = ({ v, set, items }: { v: string; set: (x: string) => void; items: [string, string][] }) => <div className="pkseg">{items.map(([k, l]) => <button key={k} type="button" className={v === k ? 'on' : undefined} onClick={() => set(k)}>{l}</button>)}</div>;
const K = ({ v, l, c }: { v: string | number; l: string; c?: string }) => <div className="pkk"><b style={c ? { color: c } : undefined}>{v}</b><span>{l}</span></div>;

function Chart({ pts, goal, max }: { pts: { at: number; got: number }[]; goal?: number | null; max: number }) {
  if (!pts.length) return <p className="muted small" style={{ margin: 0 }}>Zatím žádný test. Napiš první a uvidíš tu svůj růst.</p>;
  const W = 520, Hh = 190, pad = 30, step = pts.length > 1 ? (W - pad * 2) / (pts.length - 1) : 0;
  const X = (i: number) => (pts.length > 1 ? pad + i * step : W / 2), Y = (v: number) => Hh - pad - (v / max) * (Hh - pad * 2);
  return (
    <svg viewBox={`0 0 ${W} ${Hh}`} width="100%" role="img" aria-label="Body v testech nanečisto">
      {[0, 0.5, 1].map((f) => <g key={f}><line x1={pad} x2={W - pad} y1={Y(max * f)} y2={Y(max * f)} stroke="#E3E8F2" /><text x={4} y={Y(max * f) + 4} fontSize="11" fill="#64748B">{Math.round(max * f)}</text></g>)}
      {goal != null && <g><line x1={pad} x2={W - pad} y1={Y(goal)} y2={Y(goal)} stroke="#16A34A" strokeDasharray="5 4" /><text x={W - pad} y={Y(goal) - 5} fontSize="11" textAnchor="end" fill="#16A34A" fontWeight="700">cíl</text></g>}
      <polyline fill="none" stroke="#6D4AFF" strokeWidth="3" strokeLinejoin="round" points={pts.map((q, i) => `${X(i)},${Y(q.got)}`).join(' ')} />
      {pts.map((q, i) => <g key={q.at}><circle cx={X(i)} cy={Y(q.got)} r="5" fill="#6D4AFF" /><text x={X(i)} y={Y(q.got) - 10} fontSize="12" textAnchor="middle" fontWeight="700">{q.got}</text></g>)}
    </svg>
  );
}

export function ProgressView({ parent = false }: { parent?: boolean }) {
  const p = useProgress();
  const [tab, setTab] = useState('testy');
  const today = dayNo();
  const stepsDone = LESSON_IDS.filter((id) => (p.steps[id] ?? 0) >= (LESSONS[id]?.steps.length ?? 99)).length;
  const levels = LESSON_IDS.map((id) => ({ id, l: lv3(p.skills[id] ? skillLevel(p.skills[id]) : 0) }));
  const cnt = [0, 0, 0, 0]; levels.forEach((x) => cnt[x.l]++);
  const A = Object.entries(p.results).filter(([k]) => ['vstup', 'n1', 'n2', 'n3'].includes(k) || isNanecisto(k)).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k }))).sort((a, b) => a.at - b.at);
  const st = streakLength(p.streak, today);
  const T = p.goal.points;
  const last3 = A.slice(-3), first3 = A.slice(0, 3);
  const avgPts = A.length ? A.reduce((s, a) => s + a.got, 0) / A.length : 0;
  const grow = A.length >= 4 ? last3.reduce((s, a) => s + a.got, 0) / last3.length - first3.reduce((s, a) => s + a.got, 0) / first3.length : null;
  const area = new Map<string, { g: number; m: number }>();
  last3.forEach((a) => a.rows.forEach((r) => { const k = LESSONS[r.les] ? `${r.les} ${LESSONS[r.les].name}` : r.topic; const o = area.get(k) ?? { g: 0, m: 0 }; o.g += r.got; o.m += r.max; area.set(k, o); }));
  const weak = [...area.entries()].map(([k, o]) => ({ k, pct: Math.round((o.g / o.m) * 100) })).sort((a, b) => a.pct - b.pct).slice(0, 7);
  const lost = last3.flatMap((a) => a.rows.map((r) => ({ ...r, key: a.key }))).filter((r) => r.sec > 0).sort((a, b) => b.sec - a.sec).slice(0, 5);
  const days = Object.entries(p.log).filter(([, v]) => v.n > 0);
  const totalN = days.reduce((s, [, v]) => s + v.n, 0), totalOk = days.reduce((s, [, v]) => s + v.ok, 0);
  const last28 = Array.from({ length: 28 }, (_, i) => today - 27 + i);

  return (
    <>
      {parent && <div className="rbanner">👨‍👩‍👧 Přehled dítěte. Zatím vidíte data z tohoto zařízení; po propojení účtů se budou načítat ze serveru. <Link href="/ucet">Propojení rodič–dítě</Link></div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>{parent ? 'Přehled dítěte' : 'Můj pokrok'}</p>
        <h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>{parent ? 'Jak se dítěti daří' : 'Jak se zlepšuješ'}</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Všechny tvoje statistiky na jednom místě: jak ti rostou body v testech nanečisto, kde se zlepšuješ a kde body padají, jak stíháš čas, kolik chybí do cílové školy, kolik a jak úspěšně procvičuješ a co už umíš.</p></div>
      {!A.length && !days.length && <div className="pkdemo">Zatím tu nejsou žádná data. <Link href="/test/vstup"><b>Napiš vstupní test</b></Link> nebo <Link href="/denni"><b>začni denní procvičování</b></Link>.</div>}
      <Seg v={tab} set={setTab} items={[['testy', '📝 Testy nanečisto'], ['denni', '🔥 Denní procvičování']]} />

      {tab === 'testy' ? (
        <>
          <div className="pkkpis">
            <K v={A.length} l={A.length === 1 ? 'napsaný test' : A.length < 5 ? 'napsané testy' : 'napsaných testů'} />
            <K v={A.length ? `${A[A.length - 1].got}/50` : '–'} l="poslední test" c={A.length ? cl(A[A.length - 1].got * 2) : undefined} />
            <K v={A.length ? `${avgPts.toFixed(1).replace('.', ',')}/50` : '–'} l="průměrný bodový zisk" c="#D97706" />
            <K v={grow != null ? `${grow >= 0 ? '+' : ''}${grow.toFixed(1).replace('.', ',')} b` : '–'} l="průměr posledních 3 testů oproti prvním 3" c={grow != null ? (grow >= 0 ? '#16A34A' : '#DC2626') : undefined} />
            <K v={A.length ? `${Math.max(...A.map((a) => a.got))}/50` : '–'} l="nejlepší" />
          </div>
          <div className="pk2">
            <section className="card pkc"><h2>Bodový vývoj</h2><span className="small muted">Body z matiky v každém testu{T ? `, zelená čára je cíl (${T} ze 100 ≈ ${Math.round(T / 2)} z 50 v matice)` : ''}.</span>
              <Chart pts={A} max={50} goal={T ? T / 2 : null} />{!T && <Link href="/cil" className="small">🎯 Nastav si cíl</Link>}</section>
            <section className="card pkc"><h2>Kde ztrácíš body</h2><span className="small muted">Úspěšnost v posledních {last3.length || 0} testech.</span>
              {weak.length ? <div className="pkbars">{weak.map((w) => <div key={w.k} className="pkbar"><span>{w.k}</span><div><i style={{ width: `${w.pct}%`, background: cl(w.pct) }} /></div><b>{w.pct} %</b></div>)}</div> : <p className="muted small" style={{ margin: 0 }}>Až napíšeš test nanečisto, uvidíš tu témata, kde chybí body.</p>}</section>
            <section className="card pkc"><h2>Kde ztrácíš čas</h2><span className="small muted">Úlohy, u kterých ti v posledních testech zabralo nejvíc času.</span>
              {lost.length ? <div className="tlost">{lost.map((r) => <div key={r.key + r.id}><span>Úloha {r.id} · {r.topic}</span><b>{mm(r.sec)}</b></div>)}</div> : <p className="muted small" style={{ margin: 0 }}>Měříme čas na každou úlohu v testu. Najdeš tu ty, které ti zabraly nejvíc.</p>}</section>
            <section className="card pkc"><h2>Moje testy</h2>
              <div style={{ display: 'grid', gap: 8 }}>{Object.values(TESTS).filter((t) => !isNanecisto(t.key)).map((t) => { const l = p.results[t.key]?.[0]; return <div key={t.key} style={{ display: 'flex', gap: 10, alignItems: 'center' }}><span style={{ flex: 1 }}>{t.full}</span>{l ? <><b>{l.got}/{l.max}</b><Link className="btn" href={`/vysledky/${t.key}`}>Rozbor</Link></> : <Link className="btn" href={`/test/${t.key}`}>Začít</Link>}</div>; })}
                <Link className="small" href="/statistiky-testu">📊 Všechny výsledky a statistiky z testů →</Link></div></section>
          </div>
        </>
      ) : (
        <>
          <div className="pkkpis">
            <K v={`🔥 ${st}`} l={`${dny(st)} v řadě`} c="#D97706" />
            <K v={days.length} l="dnů procvičováno" />
            <K v={totalN} l="příkladů celkem" />
            <K v={totalN ? `${Math.round((totalOk / totalN) * 100)} %` : '–'} l="úspěšnost" c="#16A34A" />
            <K v={`${stepsDone}/${LESSON_IDS.length}`} l="lekcí prošlo" />
          </div>
          <div className="pk2">
            <section className="card pkc"><h2>Procvičování za 4 týdny</h2><span className="small muted">Každý čtvereček je jeden den. Čím tmavší, tím víc příkladů.</span>
              <div className="rcal">{last28.map((d) => { const n = p.log[d]?.n ?? 0; return <i key={d} title={`${n} příkladů`} style={{ background: n === 0 ? 'var(--soft)' : n < 4 ? '#C4B5FD' : n < 8 ? '#8B6CFF' : '#6D4AFF' }} />; })}</div></section>
            <section className="card pkc"><h2>Co už umíš</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }} className="small">{[3, 2, 1, 0].map((b) => <span key={b}><i style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: LV[b].c, marginRight: 6 }} />{LV[b].n} ({cnt[b]})</span>)}</div>
              {MATH_MODULES.map((m) => <div key={m.num}><b className="small">Modul {m.num} · {m.name}</b>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>{m.les.map(([id]) => { const l = levels.find((x) => x.id === id)?.l ?? 0; return <Link key={id} href={`/lekce/${id}`} title={`${id} ${lessonName(id)}: ${LV[l].n}`} style={{ width: 38, height: 38, borderRadius: 10, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, textDecoration: 'none', color: '#fff', background: LV[l].c }}>{id}</Link>; })}</div></div>)}</section>
            <section className="card pkc"><h2>Kam dál</h2><div className="rlinks"><Link className="btn" href="/denni">🔥 Denní procvičování</Link><Link className="btn" href="/cil">🎯 Můj cíl</Link><Link className="btn" href="/testy">📝 Testy nanečisto</Link></div></section>
          </div>
        </>
      )}
    </>
  );
}
