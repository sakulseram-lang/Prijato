'use client';
import { LEVEL_COLOR } from '@/lib/daily/types';
import Link from 'next/link';
import { CZ_IDS, lessonName } from '@/lib/content';
import { dayNo, streakLength } from '@/lib/engine/leitner';
import { dailyPlan8 } from '@/lib/engine/daily';
import { useProgress } from '@/lib/client/progress';
import { useAccess } from '@/lib/client/access';
import { LockBanner } from '@/components/LockBanner';
import { LESSON_IDS } from '@/components/DailyPractice';
import { useEffect, useState } from 'react';

type Sdb = { s: [string, string, number, string][]; o: [number, string, number, number, ...number[]][] };
function useSchoolInfo(keys: string[]) {
  const [db, setDb] = useState<Sdb | null>(null);
  useEffect(() => { if (keys.length && !db) import('@/content/data/schools.json').then((m) => setDb((m.default as unknown as { SDB: Sdb }).SDB)); }, [keys.length, db]);
  return keys.map((k) => { const o = db?.o[+k]; return o && db ? { key: k, name: db.s[o[0]][0], obec: db.s[o[0]][1], obor: o[1], min: o[3] } : { key: k, name: '', obec: '', obor: '', min: 0 }; });
}

const WHYC: Record<string, [string, string]> = { 'nejde ti': ['var(--badT)', 'var(--bad)'], nové: ['var(--blueT)', 'var(--blueD)'], opakování: ['var(--okT)', 'var(--ok)'] };
const dnyw = (n: number) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');

export function PracticeHub() {
  const p = useProgress();
  const ac = useAccess();
  const lockedMa = ac.ready && ac.paywall && !ac.ma, lockedCz = ac.ready && ac.paywall && !ac.cz;
  const today = dayNo();
  const plan = dailyPlan8(LESSON_IDS, p.skills, p.steps, today);
  const planCj = dailyPlan8(CZ_IDS, p.skills, p.steps, today, undefined, {});
  const countsCj: Record<string, number> = {};
  planCj.forEach((x) => { countsCj[x.why] = (countsCj[x.why] ?? 0) + 1; });
  const doneMa = p.today?.day === today && p.today.done, doneCj = p.todayCj?.day === today && p.todayCj.done;
  const counts: Record<string, number> = {};
  plan.forEach((x) => { counts[x.why] = (counts[x.why] ?? 0) + 1; });
  const st = streakLength(p.streak, today);
  const g = p.goal, sch = g.schools;
  const schInfo = useSchoolInfo(sch);

  const T = g.points ?? null;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Procvičování</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>Denní procvičování</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Každý den 8 příkladů z matematiky a 8 příkladů z češtiny. Algoritmus nabízí častěji to, co ti nejde, a obtížnost stupňuje od lehkých příkladů po nejtěžší.</p></div>

      <Link className="card gstrip" href="/cil"><span style={{ fontSize: 26 }}>🎯</span>
        {T || sch.length ? (
          <div style={{ flex: 1 }}><b>Můj cíl{T ? `: ${T} bodů ze 100` : ''}</b>{sch.length ? <ol className="glist">{schInfo.map((x, i) => <li key={x.key}><span className="gpri gsm">{i + 1}.</span><span style={{ flex: '1 1 200px' }}>{x.name ? `${x.name}, ${x.obec} · ${x.obor}` : 'Načítám školu…'}</span>{x.min ? <span className="small muted">v roce 2026 stačilo {x.min} b</span> : null}</li>)}</ol> : <span className="small muted">Přidej školy, kam se hlásíš.</span>}<span className="small muted">Na které školy by ti to stačilo, uvidíš po každém testu v rozboru.</span></div>
        ) : <div style={{ flex: 1 }}><b>Nastav si cíl</b><span className="small muted">Zadej školy, kam se hlásíš. Po každém testu uvidíš, jestli bys na ně teď dosáhl.</span></div>}
        <span className="btn">{T || sch.length ? 'Upravit' : 'Nastavit →'}</span></Link>

      <LockBanner subject="ma" />
      {(lockedMa || lockedCz) && (
        <section className="card dncard" style={{ border: '2px dashed #16A34A', background: 'linear-gradient(135deg,#fff 60%,#16A34A12)' }}>
          <span className="ticon" style={{ background: '#16A34A', width: 44, height: 44, fontSize: 22 }}>🃏</span>
          <div className="dninfo"><div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}><b style={{ fontSize: 20 }}>Zkušební kartičky</b><span className="pill" style={{ background: '#E7F7EC', color: '#15803D' }}>Zdarma</span></div>
            <span className="muted">12 kartiček z různých modulů. Vyzkoušíš si, jak se s nimi pracuje, a uvidíš, co v balíčku najdeš.</span></div>
          <Link className="btn pri big" href="/karticky/zkusebni">Vyzkoušet kartičky →</Link>
        </section>
      )}
      <section className="card dncard">
        <span className="ticon" style={{ background: '#6D4AFF', width: 44, height: 44, fontSize: 22 }}>🔢</span>
        <div className="dninfo"><div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}><b style={{ fontSize: 20 }}>Matematika</b><span className="small muted">8 příkladů denně · 🔥 {st} {dnyw(st)} v řadě</span><span className="pill" style={{ ...((doneMa) ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--blueT)', color: 'var(--blueD)' }) }}>{(doneMa) ? 'Dnes hotovo ✓' : 'Dnes 8 zadání'}</span></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}><span className="small">Dnes pro tebe:</span>{Object.entries(counts).map(([w, c]) => <span key={w} className="pill" style={{ background: WHYC[w][0], color: WHYC[w][1] }}>{c}× {w}</span>)}<span className="small muted">{[...new Set(plan.map((x) => lessonName(x.id)))].slice(0, 3).join(' · ')}</span></div></div>
        <Link className="btn pri big" href="/denni">{lockedMa ? '🔒 Co v tom je →' : (doneMa) ? 'Dnes máš hotovo: zobrazit řešení' : 'Začít dnešní dávku →'}</Link>
      </section>
      <section className="card dncard">
        <span className="ticon" style={{ background: '#DC2626', width: 44, height: 44, fontSize: 22 }}>📖</span>
        <div className="dninfo"><div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}><b style={{ fontSize: 20 }}>Čeština</b><span className="small muted">8 příkladů denně · 🔥 {st} {dnyw(st)} v řadě</span><span className="pill" style={{ ...((doneCj) ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--blueT)', color: 'var(--blueD)' }) }}>{(doneCj) ? 'Dnes hotovo ✓' : 'Dnes 8 zadání'}</span></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}><span className="small">Dnes pro tebe:</span>{Object.entries(countsCj).map(([w, c]) => <span key={w} className="pill" style={{ background: WHYC[w][0], color: WHYC[w][1] }}>{c}× {w}</span>)}<span className="small muted">{[...new Set(planCj.map((x) => lessonName(x.id)))].slice(0, 3).join(' · ')}</span></div></div>
        <Link className="btn pri big" href="/denni-cj">{lockedCz ? '🔒 Co v tom je →' : (doneCj) ? 'Dnes máš hotovo: zobrazit řešení' : 'Začít dnešní dávku →'}</Link>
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
    </>
  );
}
