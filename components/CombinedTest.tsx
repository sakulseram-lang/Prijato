'use client';
// Souhrnný test (matika + čeština): matematika na čas, pak pauza podle libosti, pak čeština. Výsledky až po obou částech.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { TESTS } from '@/lib/content';
import { nextCzKey, nextMathKey } from '@/lib/nextTests';
import { saveCombined, useProgress, type TestResult } from '@/lib/client/progress';
import type { TestDef } from '@/lib/engine/grade';
import { TestRunner } from '@/components/TestRunner';
import { SelfRate, pendingSelf } from '@/components/SelfRate';

const pct = (r: { got: number; max: number }) => Math.round((r.got / r.max) * 100);
const mins = (s: number) => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;

/** Úvod: ukáže, které dva testy jsou na řadě, a spustí je. */
export function CombinedStart() {
  const p = useProgress();
  const router = useRouter();
  const m = nextMathKey(p), c = nextCzKey(p), tm = TESTS[m], tc = TESTS[c];
  return (
    <>
      <div className="crumb"><Link href="/testy">← Testy nanečisto</Link><span aria-hidden="true">/</span><span>Souhrnný test</span></div>
      <section className="card tintro">
        <p className="eyebrow" style={{ margin: 0 }}>Matematika + čeština</p>
        <h1 style={{ margin: 0, fontSize: 'clamp(30px,4.6vw,44px)' }}>Souhrnný test</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 680 }}>Jako opravdové přijímačky: nejdřív matematika, potom čeština. Vezmeme ti další test z matiky a další test z češtiny, které na tebe čekají.</p>
        <div className="tibox"><b style={{ fontSize: 19 }}>Jak to poběží</b>
          <ol style={{ margin: '8px 0 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li><b>Matematika:</b> {tm.full}, {tm.min} minut na čas.</li>
            <li><b>Pauza:</b> po odevzdání matematiky si dáš pauzu, jak dlouho chceš. Čas neběží.</li>
            <li><b>Čeština:</b> {tc.full}, {tc.min} minut na čas.</li>
            <li><b>Výsledky:</b> uvidíš je až po obou částech.</li>
          </ol>
        </div>
        <p className="small muted" style={{ margin: 0 }}>Body z matematiky se započítají do Mého pokroku v matematice, body z češtiny do češtiny. Všechny souhrnné testy najdeš i v Mém pokroku v části Souhrnné testy.</p>
        <div className="tbtns"><button type="button" className="btn pri big" onClick={() => router.push(`/souhrnny-test/${m}/${c}`)}>Mám vše připravené, spustit matematiku ▶</button><Link className="btn big" href="/testy">Ještě ne</Link></div>
      </section>
    </>
  );
}

/** Průběh: matematika → pauza → čeština → výsledky. Testy dostává bez řešení ze serveru. */
export function CombinedRunner({ math, cj }: { math: TestDef; cj: TestDef }) {
  const router = useRouter();
  const [phase, setPhase] = useState<'math' | 'rate' | 'pause' | 'cj'>('math');
  const [mathRes, setMathRes] = useState<TestResult | null>(null);
  const selfIds = math.tasks.filter((t) => t.type === 'self').map((t) => t.id);

  if (phase === 'math') return <TestRunner key="m" test={math} combo={{ part: 1, label: 'Matematika', onFinish: (r) => { setMathRes(r); setPhase(pendingSelf(r, selfIds).length ? 'rate' : 'pause'); } }} />;
  if (phase === 'rate' && mathRes) return <SelfRate testKey={math.key} result={mathRes} ids={selfIds} fixed={math.fixed} onDone={() => setPhase('pause')} />;
  if (phase === 'pause') return (
    <section className="card tintro" style={{ marginTop: 16 }}>
      <p className="eyebrow" style={{ margin: 0 }}>Souhrnný test · pauza</p>
      <h1 style={{ margin: 0, fontSize: 'clamp(28px,4.2vw,40px)' }}>Matematika je odevzdaná</h1>
      <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 680 }}>Dej si pauzu, jak dlouho potřebuješ. Čas teď neběží. Výsledky uvidíš až po češtině.</p>
      <div className="tibox"><b style={{ fontSize: 19 }}>Další je čeština</b><p style={{ margin: 0 }}>{cj.full} · {cj.min} minut na čas. Časomíra se spustí, až klikneš na tlačítko.</p></div>
      <div className="tbtns"><button type="button" className="btn pri big" onClick={() => setPhase('cj')}>Pauza stačí, spustit češtinu ▶</button></div>
    </section>
  );
  return <TestRunner key="c" test={cj} combo={{ part: 2, label: 'Čeština', onFinish: (r) => {
    const at = Date.now();
    saveCombined({ at, mathKey: math.key, mathAt: mathRes!.at, cjKey: cj.key, cjAt: r.at });
    router.push(`/souhrnny-test/vysledek?at=${at}`);
  } }} />;
}

/** Výsledky souhrnného testu: obě části vedle sebe, rozbory jsou u každého testu zvlášť. */
export function CombinedResult({ at }: { at?: number }) {
  const p = useProgress();
  const list = p.combined ?? [];
  const c = (at ? list.find((x) => x.at === at) : undefined) ?? list[0];
  if (!c) return <div className="card" style={{ padding: 28 }}><h1 style={{ margin: '0 0 8px', fontSize: 28 }}>Zatím žádný souhrnný test</h1><p className="muted">Napiš souhrnný test a výsledky uvidíš tady.</p><Link className="btn pri" href="/souhrnny-test">Spustit souhrnný test</Link></div>;
  const rm = (p.results[c.mathKey] ?? []).find((r) => r.at === c.mathAt), rc = (p.results[c.cjKey] ?? []).find((r) => r.at === c.cjAt);
  if (!rm || !rc) return <p className="muted">Výsledky se nepodařilo najít.</p>;
  const tot = { got: rm.got + rc.got, max: rm.max + rc.max };
  const part = (name: string, icon: string, key: string, r: TestResult, col: string) => (
    <div className="card" style={{ flex: '1 1 260px', padding: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <b>{icon} {name}</b><b className="sg" style={{ fontSize: 40, color: col }}>{pct(r)} %</b>
      <span className="muted">{String(r.got).replace('.', ',')} z {String(r.max).replace('.', ',')} bodů · {mins(r.secs)}</span>
      <Link className="btn" href={`/vysledky/${key}`}>Rozbor úloh →</Link>
    </div>
  );
  return (
    <>
      <div className="crumb"><Link href="/testy">← Testy nanečisto</Link><span aria-hidden="true">/</span><span>Souhrnný test</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}><p className="eyebrow" style={{ margin: 0 }}>Souhrnný test · {new Date(c.at).toLocaleDateString('cs-CZ')}</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(30px,4.4vw,44px)' }}>Celkem {pct(tot)} %</h1><p className="muted" style={{ margin: 0 }}>{String(tot.got).replace('.', ',')} z {String(tot.max).replace('.', ',')} bodů za matematiku a češtinu dohromady.</p></div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>{part('Matematika', '🔢', c.mathKey, rm, '#6D4AFF')}{part('Čeština', '📖', c.cjKey, rc, '#DC2626')}</div>
      <div className="navrow" style={{ justifyContent: 'flex-start' }}><Link className="btn pri" href="/pokrok">Do Mého pokroku</Link><Link className="btn" href="/souhrnny-test">Další souhrnný test</Link><Link className="btn" href="/testy">Zpět na testy</Link></div>
    </>
  );
}
