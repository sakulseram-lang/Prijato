'use client';
import Link from 'next/link';
import { TESTS } from '@/lib/content';
import { NAN, CZ_NAN, CZ_TEST_KEYS, nextCzKey, nextMathKey } from '@/lib/nextTests';
import { useProgress, type Progress, type TestResult } from '@/lib/client/progress';
import { useAccess } from '@/lib/client/access';
import { LockBanner } from '@/components/LockBanner';
import { GoalStrip } from '@/components/GoalStrip';
const MATH = { col: '#6D4AFF', tint: 'light-dark(#ECE8FF,#2A2152)' }, CZ = { col: '#DC2626', tint: 'light-dark(#FDECEC,#3A1616)' };
const nextNan = (p: Progress) => NAN.find(([k]) => k === nextMathKey(p))!;
const pc = (a: { got: number; max: number }) => Math.round((a.got / a.max) * 100);
const fmt = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');
const cl = (v: number) => (v >= 80 ? '#16A34A' : v >= 50 ? '#D97706' : '#DC2626');
const sty = (c: { col: string; tint: string }) => ({ ['--sj' as string]: c.col, ['--sjt' as string]: c.tint });
const Head = ({ m }: { m: boolean }) => <div className="sjhead"><span className="sjicon" style={{ background: m ? MATH.col : CZ.col }}>{m ? '🔢' : '📖'}</span><div><b>{m ? 'Matematika' : 'Čeština'}</b><span className="small muted">{m ? '16 úloh · 50 bodů · 70 minut' : '30 úloh · 50 bodů · 60 minut'}</span></div></div>;

type Row = TestResult & { key: string; nm: string };
/** Karta předmětu: spuštění dalšího testu nanečisto a minulé výsledky. */
function Paid({ locked, title, lead, next, A }: { locked: boolean; title: string; lead: string; next: [string, string, string] | undefined; A: Row[] }) {
  const avg = A.length ? Math.round(A.reduce((s, a) => s + pc(a), 0) / A.length) : 0;
  const best = A.length ? A.reduce((x, a) => (a.got > x.got ? a : x)) : null, last = A[A.length - 1];
  return (
    <div className="paidgrid"><div className="paidstart"><div className="paidtx"><span className="pill" style={{ alignSelf: 'flex-start', background: '#E7F7EC', color: '#15803D' }}>{locked ? '🔒 V balíčku' : '✓ Odemčeno'}</span><b style={{ fontSize: 19 }}>{title}</b><span className="muted">{lead}</span></div>
      {next && <Link className="btn pri big sjstart" href={`/test/${next[0]}`}><span>Začít test nanečisto →</span><small>na řadě: {next[1]}{next[2] ? ` (${next[2]})` : ''}</small></Link>}
    </div>
      <div className="pastbox">
        {!A.length ? <><div className="pasthead"><b>📊 Minulé výsledky</b></div><p className="muted" style={{ margin: 0 }}>Zatím žádný test. Po prvním testu tu uvidíš body, průměr a každý test si budeš moct kdykoli rozkliknout a projít rozbor úloh.</p></> : (
          <>
            <div className="pasthead"><b>📊 Minulé výsledky</b><Link className="small" href="/statistiky-testu">Všechny statistiky →</Link></div>
            <div className="nstats"><div><b>{A.length}</b><span>{A.length === 1 ? 'test' : A.length < 5 ? 'testy' : 'testů'}</span></div><div><b>{avg} %</b><span>průměr</span></div><div><b>{fmt(best!.got)}/{best!.max}</b><span>nejlepší</span></div><div><b>{fmt(last.got)}/{last.max}</b><span>poslední</span></div></div>
            <div className="pastlist">{A.slice().reverse().slice(0, 5).map((a) => <Link key={a.key + a.at} className="pastrow" href={`/vysledky/${a.key}`}><span className="pastn"><b>{a.nm}</b><span className="small muted">{new Date(a.at).toLocaleDateString('cs-CZ')}</span></span><span className="pastbar"><i style={{ width: `${Math.max(3, pc(a))}%`, background: cl(pc(a)) }} /></span><b className="pasts" style={{ color: cl(pc(a)) }}>{fmt(a.got)}/{a.max}</b><span className="pastgo">Rozbor →</span></Link>)}</div>
            {A.length > 5 && <Link className="small" href="/statistiky-testu">Zobrazit všechny pokusy →</Link>}<span className="small muted">Klikni na test a uvidíš celý rozbor každé úlohy.</span>
          </>
        )}
      </div></div>
  );
}

export function TestsHub() {
  const p = useProgress();
  const ac = useAccess();
  const lockedMa = ac.ready && ac.paywall && !ac.ma, lockedCz = ac.ready && ac.paywall && !ac.cz;
  const vs = [...(p.results.vstup ?? []), ...(p.results.cjvstup ?? [])];
  const A = [['vstup', 'Vstupní test'] as const, ...NAN.map(([k, n]) => [k, n] as const)].flatMap(([k, nm]) => (p.results[k] ?? []).map((a) => ({ ...a, key: k, nm }))).sort((a, b) => a.at - b.at);
  const nx = nextNan(p);
  const nxc = CZ_NAN.find(([k]) => k === nextCzKey(p));
  const C = [['cjvstup', 'Vstupní test'] as const, ...CZ_NAN.map(([k, n]) => [k, n] as const)].flatMap(([k, nm]) => (p.results[k] ?? []).map((a) => ({ ...a, key: k, nm }))).sort((a, b) => a.at - b.at);
  void TESTS;

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Testy nanečisto</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>Testy jako u přijímaček</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Testy nanečisto z matematiky a češtiny a souhrnný test. Přesně podle Cermatu, na čas a s podrobným rozborem. Výsledky z tvého vstupního testu se zapíšou sem.</p></div>

      <GoalStrip />
      <LockBanner subject="ma" />
      {!vs.length && !(ac.ready && ac.ma && ac.cz && ac.loggedIn) && (
        <section className="card" style={{ padding: 20, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', background: 'linear-gradient(135deg,#E7F7EC,#fff 70%)', border: '2px solid #16A34A' }}>
          <span style={{ fontSize: 30 }}>🎁</span>
          <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 2 }}><b className="sg" style={{ fontSize: 20 }}>Začni zdarma vstupním testem</b><span className="muted">Zjistíš, jak jsi na tom, kde ztrácíš body a čas, a dostaneš plán až do přijímaček.</span></div>
          <Link className="btn pri" href="/#zdarma">Začni zdarma →</Link>
        </section>
      )}

      <div className="tshead"><h2>Testy nanečisto</h2><span className="muted">Přesně podle Cermatu, na čas a s podrobným rozborem.{vs.length ? ' Tvůj vstupní test najdeš v minulých výsledcích.' : ' Po napsání vstupního testu sem přibude i jeho výsledek.'}</span></div>
      <div className="sjgrid">
        <section className="card sjcard sjwide" style={sty(MATH)}><Head m />
          <Paid locked={lockedMa} title="Test nanečisto z matiky" lead="Přesně podle Cermatu: stejné typy úloh, obtížnost, bodování i 70 minut. Po odevzdání podrobný rozbor." next={nx} A={A} /></section>
        <section id="cestina" className="card sjcard sjwide" style={sty(CZ)}><Head m={false} />
          <Paid locked={lockedCz} title="Test nanečisto z češtiny" lead={`Podle přijímaček z let 2021–2026: stejné typy úloh, chytáky, bodování i 60 minut. Po odevzdání rozbor každé úlohy.`} next={nxc} A={C} />
          <details className="sjlockbox" style={{ marginTop: 12 }}><summary style={{ cursor: 'pointer' }}><b>📖 Kratší testy z modulů češtiny (20 minut)</b></summary>
            <div style={{ display: 'grid', gap: 6, marginTop: 8 }}>{CZ_TEST_KEYS.map((k) => { const r = (p.results[k] ?? [])[0]; return <Link key={k} className="btn" href={`/test/${k}`} style={{ justifyContent: 'space-between' }}><span>{TESTS[k].full}</span><small>{r ? `${pc(r)} %` : 'nepsáno'}</small></Link>; })}</div></details></section>
      </div>
      <section className="card" style={{ padding: 24, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
        <span className="ticon" style={{ background: '#0F9F8F', width: 44, height: 44, fontSize: 22 }}>🧪</span>
        <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <b style={{ fontSize: 20 }}>Souhrnný test (matematika + čeština)</b>
          <span className="muted">Nejdřív matematika na čas, pak pauza a pak čeština. Výsledky uvidíš až po obou částech.</span>
        </div>
        <Link className="btn pri big" href="/souhrnny-test">{ac.ready && ac.paywall && !(ac.ma && ac.cz) ? '🔒 Co v tom je →' : 'Spustit souhrnný test →'}</Link>
      </section>
    </>
  );
}
