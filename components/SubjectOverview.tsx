'use client';
import Link from 'next/link';
import { CZECH_MODULES, CZ_META, CZ_MODULE_TEST, LESSON_META, MATH_MODULES, TESTS } from '@/lib/content';
import { setSteps, useProgress } from '@/lib/client/progress';
import { useAccess } from '@/lib/client/access';
import { LockBanner } from '@/components/LockBanner';

const ring = (s: number, n: number, done: boolean, col: string) => (
  <svg width="32" height="32" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="11" fill={done ? '#16A34A' : 'var(--card)'} stroke="var(--line)" strokeWidth="4" /><circle cx="15" cy="15" r="11" fill="none" stroke={done ? '#16A34A' : col} strokeWidth="4" strokeDasharray={`${((s / n) * 69.1).toFixed(1)} 70`} transform="rotate(-90 15 15)" />{done && <path d="M10 15.5 L13.5 19 L20 11.5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />}</svg>
);
export const Donut = ({ pct, color }: { pct: number; color: string }) => (
  <div className="donut"><svg width="150" height="150" viewBox="0 0 120 120" role="img" aria-label={`${pct} procent`}><circle cx="60" cy="60" r="48" fill="none" stroke="var(--line)" strokeWidth="14" /><circle cx="60" cy="60" r="48" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${((Math.max(pct, 1) / 100) * 301.6).toFixed(1)} 302`} transform="rotate(-90 60 60)" /></svg><b>{pct} %</b></div>
);

const MOD_TEST: Record<string, string | undefined> = { '1': 'm1', '2': 'mg', '3': 'm2', '4': 'm4' };

export function SubjectOverview({ subject }: { subject: 'ma' | 'cj' }) {
  const cz = subject === 'cj';
  const mods = cz ? CZECH_MODULES : MATH_MODULES;
  const p = useProgress();
  const ac = useAccess();
  const lockOn = ac.ready && ac.paywall && !(cz ? ac.cz : ac.ma); // jen vzhled; skutečný zámek je na serveru
  const key = (id: string) => (cz ? 'c' + id : id);
  const nSteps = (id: string) => (cz ? CZ_META[id]?.n : LESSON_META[id]?.n) ?? 0;
  const href = (id: string) => (nSteps(id) ? (cz ? `/cestina/lekce/${id}` : `/lekce/${id}`) : null);
  const all = mods.flatMap((m) => m.les).filter(([id]) => nSteps(id));
  const total = all.reduce((a, [id]) => a + nSteps(id), 0);
  const done = all.reduce((a, [id]) => a + Math.min(p.steps[key(id)] ?? 0, nSteps(id)), 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const lessonsDone = all.filter(([id]) => (p.steps[key(id)] ?? 0) >= nSteps(id)).length;
  const sc = Object.entries(p.scores).filter(([k]) => (cz ? k[0] === 'c' : k[0] !== 'c')).map(([, v]) => v);
  const avg = sc.length ? `${Math.round(sc.reduce((a, b) => a + b, 0) / sc.length)} %` : '–';
  const color = cz ? '#DC2626' : '#6D4AFF';
  const count = mods.reduce((a, m) => a + m.les.length, 0);

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Předmět">
        <Link role="tab" aria-selected={!cz} className={!cz ? 'on' : undefined} href="/prehled">Matematika</Link>
        <Link role="tab" aria-selected={cz} className={cz ? 'on cz' : undefined} href="/cestina">Čeština</Link>
      </div>
      <section className={`hero2${cz ? ' cz' : ''}`}>
        <div className="hl">
          <p className="eyebrow">Přijímačky 2027</p>
          <h1>{cz ? 'Čeština' : 'Matematika'}</h1>
          <p className="lead">{cz ? `${mods.length} modulů a ${count} krátkých lekcí podle typů úloh z přijímaček. Výklad a mini-test v každé lekci, na konci modulu test jako u Cermatu.` : `${mods.length} moduly a ${count} krátkých lekcí. Projdi lekci, napiš mini-test a na konci modulu ostrý test na čas.`}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link className="guide" href={cz ? '/navod-cz' : '/navod'} style={{ marginTop: 0 }}><i><b style={{ color: cz ? '#B91C1C' : 'var(--blueD)' }}>?</b></i>Jak se v lekcích učit</Link>
            <Link className="guide" href={cz ? '/info-cz' : '/info-mat'} style={{ marginTop: 0 }}><i><b style={{ color: cz ? '#B91C1C' : 'var(--blueD)' }}>i</b></i>{cz ? 'Vše o přijímačkách z češtiny' : 'Vše o přijímačkách z matiky'}</Link>
          </div>
        </div>
        <div className="card stat">
          <Donut pct={pct} color={color} />
          <div style={{ flex: '1 1 180px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div><b>Celkový pokrok</b><div className="small muted">{done} ze {total} kroků · {lessonsDone} z {all.length} lekcí hotovo</div></div>
            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}><b>Průměr v testech</b><div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}><span className="sg" style={{ fontSize: 30, fontWeight: 800, color: 'var(--ok)' }}>{avg}</span><span className="small muted">z {sc.length} {sc.length === 1 ? 'testu' : 'testů'}</span></div></div>
          </div>
        </div>
      </section>
      <LockBanner subject={cz ? 'cz' : 'ma'} trial={cz ? { href: '/cestina/lekce/1.1', label: 'Vyzkoušet první lekci zdarma →' } : { href: '/lekce/1.1', label: 'Vyzkoušet první lekci zdarma →' }} />
      <div className={`mods${cz ? ' c3' : ''}`}>
        {mods.map((m) => {
          const avail = m.les.filter(([id]) => nSteps(id));
          const n = avail.filter(([id]) => (p.steps[key(id)] ?? 0) >= nSteps(id)).length;
          const st = avail.reduce((a, [id]) => a + Math.min(p.steps[key(id)] ?? 0, nSteps(id)), 0);
          const tot = avail.reduce((a, [id]) => a + nSteps(id), 0);
          const allDone = avail.length > 0 && n === avail.length && avail.length === m.les.length;
          const tk = cz ? CZ_MODULE_TEST[m.num] : MOD_TEST[m.num];
          const best = tk ? p.results[tk]?.reduce((x, a) => (a.got / a.max > x.got / x.max ? a : x), p.results[tk][0]) : undefined;
          return (
            <section key={m.num} className="card mod">
              <div className="mhead" style={{ background: m.t }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}><span className="mnum" style={{ background: m.c }}>{m.num}</span><span className="small" style={{ fontWeight: 600 }}>{n} z {m.les.length} lekcí</span></div>
                <h2 style={{ margin: 0, fontSize: 22 }}>{m.name}</h2>
                <p className="small muted" style={{ margin: 0 }}>{m.desc}</p>
                <span className="bar"><span style={{ width: `${tot ? Math.round((st / tot) * 100) : 0}%`, background: m.c }} /></span>
              </div>
              <ul className="les">
                {m.les.map(([id, name]) => {
                  const ns = nSteps(id), s = Math.min(p.steps[key(id)] ?? 0, ns || 1), d = ns > 0 && s >= ns, c = s > 0 && !d;
                  const score = p.scores[key(id)];
                  const locked = lockOn && !!ns && !/\.1$/.test(id);
                  // Bez balíčku (i nepřihlášený): u nezačatých lekcí je vidět, co je zdarma a co v balíčku.
                  const free = lockOn && !!ns && !locked && !d && !c;
                  const pill: React.ReactNode = locked ? <><svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true" style={{ marginRight: 5, verticalAlign: '-1px' }}><rect x="0.5" y="5.5" width="10" height="7" rx="1.5" fill="currentColor" /><path d="M2.5 5.5V3.8a3 3 0 0 1 6 0v1.7" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>v balíčku</> : !ns ? 'Připravujeme' : free ? 'zdarma' : d ? (score != null ? `Test ${score} %` : 'Test zatím nepsán') : c ? `Krok ${s} ze ${ns}` : 'Nezačato · test –';
                  const pc = d ? { background: 'var(--okT)', color: 'var(--ok)' } : c ? { background: 'var(--warnT)', color: 'var(--warn)' } : free ? { background: 'var(--blueT)', color: 'var(--blueD)', fontWeight: 700 } : { background: 'var(--soft)', color: 'var(--faint)' };
                  const h = href(id);
                  const inner = <><span>{id} {name}</span><span className="pill" style={pc}>{pill}</span></>;
                  return (
                    <li key={id} style={{ background: c ? 'var(--warnT)' : 'transparent' }}>
                      <button type="button" disabled={!ns} onClick={() => setSteps(key(id), d ? 0 : ns)} aria-pressed={d} aria-label={`${d ? 'Zrušit označení hotovo' : 'Označit jako hotové'}: ${id} ${name}`}>{ring(s, ns || 1, d, m.c)}</button>
                      {h ? <Link href={h}>{inner}</Link> : <a aria-disabled="true" style={{ opacity: 0.6 }}>{inner}</a>}
                    </li>
                  );
                })}
              </ul>
              {tk ? (
                <Link className="mtest" href={`/test/${tk}`} style={{ border: `2px ${allDone ? 'solid' : 'dashed'} ${m.c}`, background: allDone ? m.t : 'transparent' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="3" fill="none" stroke={m.c} strokeWidth="2" /><path d="M9 9 H15 M9 13 H15 M9 17 H12" stroke={m.c} strokeWidth="2" strokeLinecap="round" /></svg>
                  <span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}><b style={{ fontWeight: 600, fontSize: 15 }}>Test z modulu {m.name}</b><span style={{ fontSize: 13 }} className="muted">{allDone ? `Všechny lekce hotové · ${TESTS[tk].min} min, můžeš začít` : `Kdykoli · ${TESTS[tk].min} min · nejlépe po všech lekcích`}</span>
                    {best && <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ok)', marginTop: 2 }}>🏆 Nejlepší výsledek: {best.got} z {best.max} bodů</span>}</span>
                </Link>
              ) : (
                <div className="mtest" style={{ border: `2px dashed ${m.c}`, opacity: 0.7 }}><span style={{ flex: 1, display: 'flex', flexDirection: 'column' }}><b style={{ fontWeight: 600, fontSize: 15 }}>Test z modulu {m.name}</b><span style={{ fontSize: 13 }} className="muted">Připravujeme</span></span></div>
              )}
              {tk && p.results[tk]?.length ? <Link className="small" style={{ color: 'var(--blueD)', fontWeight: 600, alignSelf: 'flex-start' }} href={`/vysledky/${tk}`}>Moje pokusy ({p.results[tk].length}) →</Link> : null}
            </section>
          );
        })}
      </div>
      <p className="small muted" style={{ margin: 0 }}>Ukázková verze: pokrok se ukládá jen v tomto prohlížeči.</p>
    </>
  );
}
