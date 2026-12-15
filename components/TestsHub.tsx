'use client';
import Link from 'next/link';
import { TESTS } from '@/lib/content';
import { NAN, CZ_TEST_KEYS, nextCzKey, nextMathKey } from '@/lib/nextTests';
import { useProgress, type Progress } from '@/lib/client/progress';
import { useAccess } from '@/lib/client/access';
import { LockBanner } from '@/components/LockBanner';
const MATH = { col: '#6D4AFF', tint: 'light-dark(#ECE8FF,#2A2152)' }, CZ = { col: '#DC2626', tint: 'light-dark(#FDECEC,#3A1616)' };
const nextNan = (p: Progress) => NAN.find(([k]) => k === nextMathKey(p))!;
const pc = (a: { got: number; max: number }) => Math.round((a.got / a.max) * 100);
const cl = (v: number) => (v >= 80 ? '#16A34A' : v >= 50 ? '#D97706' : '#DC2626');
const sty = (c: { col: string; tint: string }) => ({ ['--sj' as string]: c.col, ['--sjt' as string]: c.tint });
const Head = ({ m }: { m: boolean }) => <div className="sjhead"><span className="sjicon" style={{ background: m ? MATH.col : CZ.col }}>{m ? '🔢' : '📖'}</span><div><b>{m ? 'Matematika' : 'Čeština'}</b><span className="small muted">{m ? '16 úloh · 50 bodů · 70 minut' : '30 úloh · 50 bodů · 60 minut'}</span></div></div>;

export function TestsHub() {
  const p = useProgress();
  const ac = useAccess();
  const lockedMa = ac.ready && ac.paywall && !ac.ma;
  const vs = p.results.vstup ?? [];
  const A = [['vstup', 'Vstupní test'] as const, ...NAN.map(([k, n]) => [k, n] as const)].flatMap(([k, nm]) => (p.results[k] ?? []).map((a) => ({ ...a, key: k, nm }))).sort((a, b) => a.at - b.at);
  const nx = nextNan(p);
  void TESTS;

  const avg = A.length ? Math.round(A.reduce((s, a) => s + pc(a), 0) / A.length) : 0;
  const best = A.length ? A.reduce((x, a) => (a.got > x.got ? a : x)) : null, last = A[A.length - 1];

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Testy nanečisto</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>Testy jako u přijímaček</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Vstupní test, testy nanečisto a souhrnný test z matematiky i češtiny. Přesně podle Cermatu, na čas a s podrobným rozborem.{vs.length ? '' : ' Začni vstupním testem zdarma.'}</p></div>

      <LockBanner subject="ma" />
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

      <section className="card" style={{ padding: 24, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <span className="ticon" style={{ background: '#0F9F8F', width: 44, height: 44, fontSize: 22 }}>🧪</span>
        <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <b style={{ fontSize: 20 }}>Souhrnný test (matematika + čeština)</b>
          <span className="muted">Vezme další test z matiky a další test z češtiny. Nejdřív matematika na čas, pak pauza, jak dlouho chceš, a pak čeština. Výsledky uvidíš až po obou částech.</span>
          <span className="small muted">Na řadě: {TESTS[nextMathKey(p)]?.name} + {TESTS[nextCzKey(p)]?.full}</span>
        </div>
        <Link className="btn pri big" href="/souhrnny-test">{ac.ready && ac.paywall && !(ac.ma && ac.cz) ? '🔒 Co v tom je →' : 'Spustit souhrnný test →'}</Link>
      </section>
      <div className="tshead"><h2>Testy nanečisto</h2><span className="muted">Přesně podle Cermatu, na čas a s podrobným rozborem.{vs.length ? ' Tvůj vstupní test najdeš tady.' : ' Po napsání sem přibude i tvůj vstupní test.'}</span></div>
      <div className="sjgrid">
        <section className="card sjcard sjwide" style={sty(MATH)}><Head m />
          <div className="paidgrid"><div className="paidstart"><div className="paidtx"><span className="pill" style={{ alignSelf: 'flex-start', background: '#E7F7EC', color: '#15803D' }}>{lockedMa ? '🔒 V balíčku' : '✓ Odemčeno'}</span><b style={{ fontSize: 19 }}>Test nanečisto z matiky</b><span className="muted">Přesně podle Cermatu: stejné typy úloh, obtížnost, bodování i 70 minut. Po odevzdání podrobný rozbor.</span></div>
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
        <section className="card sjcard" style={sty(CZ)}><Head m={false} />
          <div className="sjlockbox"><b>📖 Testy z češtiny</b><span className="muted">Testy z modulů (20 minut). Celý test nanečisto z češtiny na 60 minut připravujeme.</span>
            <div style={{ display: 'grid', gap: 6, marginTop: 8 }}>{CZ_TEST_KEYS.map((k) => { const r = (p.results[k] ?? [])[0]; return <Link key={k} className="btn" href={`/test/${k}`} style={{ justifyContent: 'space-between' }}><span>{TESTS[k].full}</span><small>{r ? `${pc(r)} %` : 'nepsáno'}</small></Link>; })}</div></div></section>
      </div>
    </>
  );
}
