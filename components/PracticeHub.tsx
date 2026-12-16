'use client';
import { LEVEL_COLOR } from '@/lib/daily/types';
import Link from 'next/link';
import { CZ_IDS, lessonName } from '@/lib/content';
import { dayNo, streakLength } from '@/lib/engine/leitner';
import { dailyPlan8 } from '@/lib/engine/daily';
import { useProgress } from '@/lib/client/progress';
import { useAccess } from '@/lib/client/access';
import { LESSON_IDS } from '@/components/DailyPractice';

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
  // Bez balíčku: jedna ukázková dávka zdarma (new = ještě nezačal, going = rozdělaná, done = hotová dnes, over = už byla dřív).
  const trialOf = (locked: boolean, b?: { day: number; done: boolean }) => (!locked ? null : !b ? 'new' : b.day !== today ? 'over' : b.done ? 'done' : 'going');
  const trMa = trialOf(lockedMa, p.today), trCj = trialOf(lockedCz, p.todayCj);
  const TRIAL_INFO = { new: '8 ukázkových příkladů z různých témat přijímaček, i s chytáky a postupem krok za krokem.', going: 'Máš rozdělanou ukázku zdarma, dokonči ji.', done: 'Ukázku zdarma máš hotovou. Každý den nové příklady na míru jsou v balíčku.', over: 'Ukázku zdarma už máš za sebou. Každý den nové příklady na míru jsou v balíčku.' } as const;
  const trialBtn = (t: 'new' | 'going' | 'done' | 'over') => (t === 'new' ? 'Vyzkoušet 8 příkladů zdarma →' : t === 'going' ? 'Pokračovat v ukázce →' : t === 'done' ? 'Dnes máš hotovo: zobrazit řešení' : '🔒 Co v tom je →');

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Procvičování</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>Denní procvičování</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Každý den 8 příkladů z matematiky a 8 z češtiny, vybraných právě pro tebe. Vyber si předmět.</p></div>
      <section className="card dncard">
        <span className="ticon" style={{ background: '#6D4AFF', width: 44, height: 44, fontSize: 22 }}>🔢</span>
        <div className="dninfo"><div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}><b style={{ fontSize: 20 }}>Matematika</b><span className="small muted">8 příkladů denně · 🔥 {st} {dnyw(st)} v řadě</span><span className="pill" style={{ ...((doneMa) ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--blueT)', color: 'var(--blueD)' }) }}>{(doneMa) ? 'Dnes hotovo ✓' : trMa ? (trMa === 'over' ? 'V balíčku' : '8 příkladů zdarma') : 'Dnes 8 zadání'}</span></div>
          {trMa ? <span className="small muted">{TRIAL_INFO[trMa]}</span> : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}><span className="small">Dnes pro tebe:</span>{Object.entries(counts).map(([w, c]) => <span key={w} className="pill" style={{ background: WHYC[w][0], color: WHYC[w][1] }}>{c}× {w}</span>)}<span className="small muted">{[...new Set(plan.map((x) => lessonName(x.id)))].slice(0, 3).join(' · ')}</span></div>}</div>
        <Link className="btn pri big" href="/denni">{trMa ? trialBtn(trMa) : (doneMa) ? 'Dnes máš hotovo: zobrazit řešení' : 'Začít dnešní dávku →'}</Link>
        {doneMa && !lockedMa && <Link className="btn big" href="/denni?dopredu=1" title="Další dávka, jako by byl zítřek. Série dní se nezvýší.">Opakovat dopředu →</Link>}
      </section>
      <section className="card dncard">
        <span className="ticon" style={{ background: '#DC2626', width: 44, height: 44, fontSize: 22 }}>📖</span>
        <div className="dninfo"><div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 12px' }}><b style={{ fontSize: 20 }}>Čeština</b><span className="small muted">8 příkladů denně · 🔥 {st} {dnyw(st)} v řadě</span><span className="pill" style={{ ...((doneCj) ? { background: 'var(--okT)', color: 'var(--ok)' } : { background: 'var(--blueT)', color: 'var(--blueD)' }) }}>{(doneCj) ? 'Dnes hotovo ✓' : trCj ? (trCj === 'over' ? 'V balíčku' : '8 příkladů zdarma') : 'Dnes 8 zadání'}</span></div>
          {trCj ? <span className="small muted">{TRIAL_INFO[trCj]}</span> : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}><span className="small">Dnes pro tebe:</span>{Object.entries(countsCj).map(([w, c]) => <span key={w} className="pill" style={{ background: WHYC[w][0], color: WHYC[w][1] }}>{c}× {w}</span>)}<span className="small muted">{[...new Set(planCj.map((x) => lessonName(x.id)))].slice(0, 3).join(' · ')}</span></div>}</div>
        <Link className="btn pri big" href="/denni-cj">{trCj ? trialBtn(trCj) : (doneCj) ? 'Dnes máš hotovo: zobrazit řešení' : 'Začít dnešní dávku →'}</Link>
        {doneCj && !lockedCz && <Link className="btn big" href="/denni-cj?dopredu=1" title="Další dávka, jako by byl zítřek. Série dní se nezvýší.">Opakovat dopředu →</Link>}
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
