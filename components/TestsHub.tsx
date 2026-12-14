'use client';
import Link from 'next/link';
import { TESTS, TEST_ORDER, LESSONS, NANECISTO_KEYS, isNanecisto } from '@/lib/content';
import { dailyPlan, dayNo, doneToday, streakLength } from '@/lib/engine/leitner';
import { useProgress } from '@/lib/client/progress';
import { LESSON_IDS, WHY } from '@/components/DailyPractice';

export function TestsHub() {
  const p = useProgress();
  const today = dayNo();
  const plan = dailyPlan(LESSON_IDS, p.skills, p.steps, today);
  const counts: Record<string, number> = {};
  plan.forEach((x) => { counts[x.why] = (counts[x.why] ?? 0) + 1; });
  const st = streakLength(p.streak, today);
  const vs = p.results.vstup?.[0];
  const card = (key: string) => {
    const t = TESTS[key], last = p.results[key]?.[0], max = t.tasks.reduce((a, x) => a + x.pts, 0);
    return (
      <section key={key} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8, borderTop: `5px solid ${t.col}` }}>
        <h3 style={{ margin: 0 }}>{t.full}</h3>
        <p className="small muted" style={{ margin: 0 }}>{t.tasks.length} úloh · {max} bodů · {t.min} min</p>
        {last && <p className="small" style={{ margin: 0 }}>Poslední pokus: <b>{last.got}/{last.max} b</b> ({Math.round((last.got / last.max) * 100)} %)</p>}
        <div className="navrow" style={{ marginTop: 'auto', justifyContent: 'flex-start' }}><Link className="btn pri" href={`/test/${key}`}>{last ? 'Napsat znovu' : 'Začít'}</Link>{last && <Link className="btn" href={`/vysledky/${key}`}>Rozbor</Link>}</div>
      </section>
    );
  };
  const nan = Object.entries(p.results).filter(([k]) => isNanecisto(k)).flatMap(([k, l]) => l.map((r) => ({ ...r, k }))).sort((a, b) => b.at - a.at);
  const nanKey = (() => { const used = new Set(nan.map((x) => x.k)); const fresh = NANECISTO_KEYS.filter((k) => !used.has(k)); const pool = fresh.length ? fresh : NANECISTO_KEYS; return pool[today % pool.length]; })();
  const mathCermat = TEST_ORDER.filter((k) => ['vstup', 'n1', 'n2', 'n3'].includes(k));
  const mods = TEST_ORDER.filter((k) => ['mg', 'm2', 'm4'].includes(k));
  return (
    <>
      <p className="eyebrow" style={{ margin: '12px 0 0' }}>Procvičování</p>
      <h1 className="h1" style={{ margin: '4px 0', fontSize: 'clamp(34px,5vw,52px)' }}>Trénuj jako u přijímaček</h1>
      <p className="muted" style={{ fontSize: 18, maxWidth: 760 }}>Denní procvičování od chytrého algoritmu a testy nanečisto z matiky přesně podle Cermatu.{vs ? '' : ' Začni vstupním testem zdarma.'}</p>

      <section className="card dncard" style={{ marginTop: 8 }}>
        <div className="dninfo" style={{ flex: 1 }}>
          <b style={{ fontSize: 20 }}>🔥 Denní procvičování</b> <span className="small muted">15 minut denně · {plan.length} příkladů · {st} {st === 1 ? 'den' : st < 5 ? 'dny' : 'dní'} v řadě</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginTop: 6 }}><span className="small">Dnes pro tebe:</span>{Object.entries(counts).map(([w, c]) => <span key={w} className="pill" style={{ background: WHY[w as keyof typeof WHY][0], color: WHY[w as keyof typeof WHY][1] }}>{c}× {w}</span>)}</div>
        </div>
        <Link className="btn pri big" href="/denni">{doneToday(p.streak, today) ? 'Procvičit ještě jednou' : 'Začít dnešní dávku →'}</Link>
      </section>

      <section className="card" style={{ padding: 24, marginTop: 16 }}>
        <h2 style={{ marginTop: 0 }}>Jak algoritmus vybírá příklady</h2>
        <div className="algo">
          <div><span className="pill" style={{ background: '#FDECEC', color: '#DC2626' }}>nejde ti</span><p>Co ti nejde, dostaneš hned další den, a to dvakrát. Dokud to nezvládneš.</p></div>
          <div><span className="pill" style={{ background: 'var(--blueT)', color: 'var(--blueD)' }}>nové</span><p>Každý den 1–2 nová témata, nejdřív z lekcí, které už máš prošlé.</p></div>
          <div><span className="pill" style={{ background: '#E7F7EC', color: '#16A34A' }}>opakování</span><p>Co umíš, se vrací čím dál méně často: za 2, 4, 7 a 14 dní. Tak to nezapomeneš.</p></div>
        </div>
      </section>

      <div className="tshead" style={{ marginTop: 24 }}><h2>Testy nanečisto z matiky</h2><span className="muted">Podle stavby Cermatu 2026: 16 úloh, 50 bodů, 70 minut, na čas a s rozborem.</span></div>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))' }}>
        <section className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8, borderTop: '5px solid #6D4AFF' }}>
          <h3 style={{ margin: 0 }}>Test nanečisto z matiky ∞</h3>
          <p className="small muted" style={{ margin: 0 }}>16 úloh · 50 bodů · 70 min. Pokaždé nová čísla, stejná obtížnost jako u přijímaček ({NANECISTO_KEYS.length} sad).</p>
          {nan[0] && <p className="small" style={{ margin: 0 }}>Poslední pokus: <b>{nan[0].got}/{nan[0].max} b</b> · napsáno {nan.length}×</p>}
          <div className="navrow" style={{ marginTop: 'auto', justifyContent: 'flex-start' }}><Link className="btn pri" href={`/test/${nanKey}`}>Nový test</Link>{nan[0] && <Link className="btn" href={`/vysledky/${nan[0].k}`}>Rozbor</Link>}</div>
        </section>
        {mathCermat.map(card)}</div>
      <p className="small" style={{ marginTop: 12 }}><Link href="/statistiky-testu">📊 Všechny výsledky a statistiky z testů</Link> · <Link href="/cil">🎯 Můj cíl</Link></p>
      <div className="tshead" style={{ marginTop: 24 }}><h2>Testy z modulů</h2><span className="muted">Kratší testy na jedno téma. Zbývá {Object.keys(LESSONS).length} lekcí na cestě k přijímačkám.</span></div>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))' }}>{mods.map(card)}</div>
      <p className="small muted" style={{ marginTop: 24 }}>Čeština: lekce a testy z češtiny teprve připravujeme. Přehled osnovy najdeš v sekci <Link href="/cestina">Čeština</Link>.</p>
    </>
  );
}
