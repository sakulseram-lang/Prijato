'use client';
import { LEVEL_COLOR } from '@/lib/daily/types';
import Link from 'next/link';
import { TESTS, NANECISTO_KEYS, isNanecisto, lessonName } from '@/lib/content';
import { dayNo, doneToday, streakLength } from '@/lib/engine/leitner';
import { dailyPlan8 } from '@/lib/engine/daily';
import { useProgress, type Progress } from '@/lib/client/progress';
import { LESSON_IDS } from '@/components/DailyPractice';
import { useEffect, useState } from 'react';

type Sdb = { s: [string, string, number, string][]; o: [number, string, number, number, ...number[]][] };
function useSchoolInfo(keys: string[]) {
  const [db, setDb] = useState<Sdb | null>(null);
  useEffect(() => { if (keys.length && !db) import('@/content/data/schools.json').then((m) => setDb((m.default as unknown as { SDB: Sdb }).SDB)); }, [keys.length, db]);
  return keys.map((k) => { const o = db?.o[+k]; return o && db ? { key: k, name: db.s[o[0]][0], obec: db.s[o[0]][1], obor: o[1], min: o[3] } : { key: k, name: '', obec: '', obor: '', min: 0 }; });
}

const WHYC: Record<string, [string, string]> = { 'nejde ti': ['var(--badT)', 'var(--bad)'], nové: ['var(--blueT)', 'var(--blueD)'], opakování: ['var(--okT)', 'var(--ok)'] };
const NAN: [string, string, string][] = [['n1', 'Test nanečisto 1', 'podle 2. řádného termínu 2026'], ['n2', 'Test nanečisto 2', 'podle 1. náhradního termínu 2026'], ['n3', 'Test nanečisto 3', 'podle 2. náhradního termínu 2026'],
  ...NANECISTO_KEYS.map((k, i): [string, string, string] => [k, `Test nanečisto ${i + 4}`, 'nová čísla, stejná stavba'])];
const MATH = { col: '#6D4AFF', tint: 'light-dark(#ECE8FF,#2A2152)' }, CZ = { col: '#DC2626', tint: 'light-dark(#FDECEC,#3A1616)' };
const nextNan = (p: Progress) => NAN.find(([k]) => !p.results[k]?.length) ?? NAN.slice().sort((a, b) => (p.results[a[0]][0].at || 0) - (p.results[b[0]][0].at || 0))[0];
const pc = (a: { got: number; max: number }) => Math.round((a.got / a.max) * 100);
const cl = (v: number) => (v >= 80 ? '#16A34A' : v >= 50 ? '#D97706' : '#DC2626');
const dnyw = (n: number) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');
const sty = (c: { col: string; tint: string }) => ({ ['--sj' as string]: c.col, ['--sjt' as string]: c.tint });
const Head = ({ m }: { m: boolean }) => <div className="sjhead"><span className="sjicon" style={{ background: m ? MATH.col : CZ.col }}>{m ? '🔢' : '📖'}</span><div><b>{m ? 'Matematika' : 'Čeština'}</b><span className="small muted">{m ? '16 úloh · 50 bodů · 70 minut' : '30 úloh · 50 bodů · 60 minut'}</span></div></div>;

export function TestsHub() {
  const p = useProgress();
  const today = dayNo();
  const plan = dailyPlan8(LESSON_IDS, p.skills, p.steps, today);
  const counts: Record<string, number> = {};
  plan.forEach((x) => { counts[x.why] = (counts[x.why] ?? 0) + 1; });
  const st = streakLength(p.streak, today);
  const vs = p.results.vstup ?? [];
  const A = [['vstup', 'Vstupní test'] as const, ...NAN.map(([k, n]) => [k, n] as const)].flatMap(([k, nm]) => (p.results[k] ?? []).map((a) => ({ ...a, key: k, nm }))).sort((a, b) => a.at - b.at);
  const nx = nextNan(p);
  const g = p.goal, sch = g.schools;
  const schInfo = useSchoolInfo(sch);
  void isNanecisto; void TESTS;

  const avg = A.length ? Math.round(A.reduce((s, a) => s + pc(a), 0) / A.length) : 0;
  const best = A.length ? A.reduce((x, a) => (a.got > x.got ? a : x)) : null, last = A[A.length - 1];
  const T = g.points ?? null;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Procvičování</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>Trénuj jako u přijímaček</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Denní procvičování od chytrého algoritmu (častěji to, co ti nejde, a obtížnost od lehkých příkladů po nejtěžší) a testy nanečisto z matiky i češtiny přesně podle Cermatu.{vs.length ? '' : ' Začni vstupním testem zdarma.'}</p></div>

      <Link className="card gstrip" href="/cil"><span style={{ fontSize: 26 }}>🎯</span>
        {T || sch.length ? (
          <div style={{ flex: 1 }}><b>Můj cíl{T ? `: ${T} bodů ze 100` : ''}</b>{sch.length ? <ol className="glist">{schInfo.map((x, i) => <li key={x.key}><span className="gpri gsm">{i + 1}.</span><span style={{ flex: '1 1 200px' }}>{x.name ? `${x.name}, ${x.obec} · ${x.obor}` : 'Načítám školu…'}</span>{x.min ? <span className="small muted">v roce 2026 stačilo {x.min} b</span> : null}</li>)}</ol> : <span className="small muted">Přidej školy, kam se hlásíš.</span>}<span className="small muted">Na které školy by ti to stačilo, uvidíš po každém testu v rozboru.</span></div>
        ) : <div style={{ flex: 1 }}><b>Nastav si cíl</b><span className="small muted">Zadej školy, kam se hlásíš. Po každém testu uvidíš, jestli bys na ně teď dosáhl.</span></div>}
        <span className="btn">{T || sch.length ? 'Upravit' : 'Nastavit →'}</span></Link>

      {!vs.length && (
        <>
          <section className="card vfree"><div className="vfhead"><span className="vfzd">Zdarma</span><h2>Vstupní test zdarma s podrobným rozborem</h2><p className="vfcer"><span>✓</span>Přesně na styl Cermatu: stejné typy úloh, stavba, bodování i čas jako u přijímaček</p><p className="muted">Za 70 minut zjistíš, jak jsi na tom a jestli bys teď dosáhl na svou školu. Hned po odevzdání dostaneš:</p></div>
            <ul className="sjperks"><li><i>🔍</i><span><b>Rozbor každé úlohy</b><small>správné řešení a postup slovy, krok za krokem</small></span></li><li><i>📊</i><span><b>Analýza chyb</b><small>kde přesně ztrácíš body, oblast po oblasti</small></span></li><li><i>⏱️</i><span><b>Časová statistika</b><small>čas u každé úlohy a kde ti utíká víc, než je třeba</small></span></li><li><i>🗓️</i><span><b>Plán na míru</b><small>čím začít, jak pokračovat a co kdy, po týdnech</small></span></li></ul></section>
          <div className="sjgrid">
            <section className="card sjcard sjhl" style={sty(MATH)}><Head m />
              <div className="sjfree"><span className="pill" style={{ alignSelf: 'flex-start', background: '#E7F7EC', color: '#15803D' }}>Zdarma</span><b>Vstupní test z matiky</b><span className="muted">Úlohy přesně ve stylu Cermatu, ze všech oblastí, které přijdou u přijímaček. Rozbor, časová statistika a plán na míru hned po odevzdání.</span>
                <Link className="btn pri big" href="/test/vstup">Začít vstupní test →</Link></div></section>
            <section className="card sjcard" style={sty(CZ)}><Head m={false} />
              <div className="sjfree"><span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}><span className="pill" style={{ background: '#E7F7EC', color: '#15803D' }}>Zdarma</span><span className="pill" style={{ background: 'var(--card)', color: 'var(--muted)' }}>Připravujeme</span></span><b>Vstupní test z češtiny</b><span className="muted">Pravopis, skladba, porozumění textu i literatura. Úlohy přesně ve stylu Cermatu, stejná kostra jako u přijímaček a stejně podrobný rozbor jako u matiky.</span>
                <span className="btn big" aria-disabled="true" style={{ alignSelf: 'flex-start', opacity: 0.6, cursor: 'default' }}>Vstupní test brzy →</span></div></section>
          </div>
        </>
      )}

      <section className="card dncard">
        <span className="ticon" style={{ background: '#D97706', width: 44, height: 44, fontSize: 22 }}>🔥</span>
        <div className="dninfo"><div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}><b style={{ fontSize: 20 }}>Denní procvičování</b><span className="small muted">15 minut denně · 8 příkladů · 🔥 {st} {dnyw(st)} v řadě</span><span className="pill" style={doneToday(p.streak, today) ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--blueT)', color: 'var(--blueD)' }}>{doneToday(p.streak, today) ? 'Dnes hotovo ✓' : 'Dnes 8 zadání'}</span></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}><span className="small">Dnes pro tebe:</span>{Object.entries(counts).map(([w, c]) => <span key={w} className="pill" style={{ background: WHYC[w][0], color: WHYC[w][1] }}>{c}× {w}</span>)}<span className="small muted">{[...new Set(plan.map((x) => lessonName(x.id)))].slice(0, 3).join(' · ')}</span></div></div>
        <Link className="btn pri big" href="/denni">{doneToday(p.streak, today) ? 'Dnes máš hotovo: zobrazit řešení' : 'Začít dnešní dávku →'}</Link>
      </section>

      <section className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 24 }}>Jak algoritmus vybírá příklady</h2>
        <div className="algo">
          <div><span className="pill" style={{ background: '#E0F2FE', color: '#0369A1' }}>ověř základ</span><p>Než dostaneš těžší téma, ověří si, že umíš to, na čem stojí. Třeba nejdřív algebraické výrazy, pak rovnice a teprve potom slovní úlohy na rovnice. Když základ neumíš, začne jím.</p></div>
          <div><span className="pill" style={{ background: '#FDECEC', color: '#DC2626' }}>nejde ti</span><p>Co ti nejde, dostaneš hned další den, a to dvakrát. Dokud to nezvládneš.</p></div>
          <div><span className="pill" style={{ background: 'var(--blueT)', color: 'var(--blueD)' }}>nové</span><p>Každý den 1–2 nová témata, nejdřív z lekcí, které už máš prošlé.</p></div>
          <div><span className="pill" style={{ background: '#E7F7EC', color: '#16A34A' }}>opakování</span><p>Co umíš, se vrací čím dál méně často: za 2, 4, 7 a 14 dní. Tak to nezapomeneš.</p></div>
        </div>
        <h3 style={{ margin: '12px 0 0', fontSize: 20 }}>Tři úrovně obtížnosti</h3>
        <p className="muted" style={{ margin: 0 }}>Každý příklad má úroveň. Algoritmus začíná na lehčích příkladech a jde až na nejtěžší. Když ti jdou, příklady se zkomplikují, když ne, zase zjednoduší. Po testu nanečisto začneš u toho, co ti šlo, na těžší úrovni a u toho, co ne, na lehké.</p>
        <div className="algo">
          {([['L', 'lehká', 'Jeden krok a jednoduchá čísla. Tady začínáš.'], ['S', 'střední', 'Dva až tři kroky, desetinná a záporná čísla, zlomky s různými jmenovateli.'], ['T', 'těžká', 'Víc kroků a chyták jako u přijímaček. Sem se dostaneš, když ti jdou střední.']] as const).map(([k, n, t]) => (
            <div key={k}><span className="pill" style={{ background: LEVEL_COLOR[k][0], color: LEVEL_COLOR[k][1] }}>{n}</span><p>{t}</p></div>
          ))}
        </div>
        <ul className="small muted" style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <li><b style={{ color: LEVEL_COLOR.L[1] }}>Výš:</b> 3 správné příklady po sobě. Další skok nejdřív po 2 dnech.</li>
          <li><b style={{ color: LEVEL_COLOR.T[1] }}>Níž:</b> 2 špatné po sobě.</li>
        </ul>
      </section>

      <div className="tshead"><h2>Testy nanečisto</h2><span className="muted">Přesně podle Cermatu, na čas a s podrobným rozborem.{vs.length ? ' Tvůj vstupní test najdeš tady.' : ' Po napsání sem přibude i tvůj vstupní test.'}</span></div>
      <div className="sjgrid">
        <section className="card sjcard sjwide" style={sty(MATH)}><Head m />
          <div className="paidgrid"><div className="paidstart"><div className="paidtx"><span className="pill" style={{ alignSelf: 'flex-start', background: '#E7F7EC', color: '#15803D' }}>✓ Odemčeno</span><b style={{ fontSize: 19 }}>Test nanečisto z matiky</b><span className="muted">Přesně podle Cermatu: stejné typy úloh, obtížnost, bodování i 70 minut. Po odevzdání podrobný rozbor.</span></div>
            <Link className="btn pri big sjstart" href={`/test/${nx[0]}`}><span>Začít test nanečisto →</span><small>na řadě: {nx[1]}</small></Link>
            {!vs.length && <Link className="btn" href="/test/vstup">Vstupní test zdarma</Link>}</div>
            <div className="pastbox">
              {!A.length ? <><div className="pasthead"><b>📊 Minulé výsledky</b></div><p className="muted" style={{ margin: 0 }}>Zatím žádný test. Po prvním testu tu uvidíš body, průměr a každý test si budeš moct kdykoli rozkliknout a projít rozbor úloh.</p></> : (
                <>
                  <div className="pasthead"><b>📊 Minulé výsledky</b><Link className="small" href="/statistiky-testu">Všechny statistiky →</Link></div>
                  <div className="nstats"><div><b>{A.length}</b><span>{A.length === 1 ? 'test' : A.length < 5 ? 'testy' : 'testů'}</span></div><div><b>{avg} %</b><span>průměr</span></div><div><b>{best!.got}/50</b><span>nejlepší</span></div><div><b>{last.got}/50</b><span>poslední</span></div></div>
                  <div className="pastlist">{A.slice().reverse().slice(0, 5).map((a) => <Link key={a.key + a.at} className="pastrow" href={`/vysledky/${a.key}`}><span className="pastn"><b>{a.nm}</b><span className="small muted">{new Date(a.at).toLocaleDateString('cs-CZ')}</span></span><span className="pastbar"><i style={{ width: `${Math.max(3, pc(a))}%`, background: cl(pc(a)) }} /></span><b className="pasts" style={{ color: cl(pc(a)) }}>{a.got}/{a.max}</b><span className="pastgo">Rozbor →</span></Link>)}</div>
                  {A.length > 5 && <Link className="small" href="/statistiky-testu">Zobrazit všechny pokusy →</Link>}<span className="small muted">Klikni na test a uvidíš celý rozbor každé úlohy.</span>
                </>
              )}
            </div></div></section>
        <section className="card sjcard" style={sty(CZ)}><Head m={false} /><div className="sjlockbox"><b>📖 Testy nanečisto z češtiny</b><span className="muted">Připravujeme. Stejně jako u matiky: přesně podle Cermatu, na čas a s podrobným rozborem.</span></div></section>
      </div>
    </>
  );
}
