'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { setGoal, useProgress } from '@/lib/client/progress';

type Sdb = { k: string[]; t: string[]; s: [string, string, number, string][]; o: [number, string, number, number, number, number, number, number, number][] };
const TYP: Record<string, string> = { GY4: 'gymnázium', LYC: 'lyceum', SOS: 'SOŠ', SOU: 'SOU s maturitou' };
const norm = (x: string) => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export type SchoolHit = { key: string; name: string; obec: string; obor: string; typ: string; min: number };

export function GoalForm({ funnel, embedded }: { funnel?: { onNext: () => void }; embedded?: boolean } = {}) {
  const p = useProgress();
  const [db, setDb] = useState<Sdb | null>(null);
  const [q, setQ] = useState('');
  const [target, setTarget] = useState('');
  useEffect(() => { import('@/content/data/schools.json').then((m) => setDb((m.default as unknown as { SDB: Sdb }).SDB)); }, []);
  useEffect(() => { setTarget(p.goal.points ? String(p.goal.points) : ''); }, [p.goal.points]);

  const index = useMemo(() => db?.o.map((o) => { const s = db.s[o[0]]; return norm(`${s[0]} ${s[3]} ${s[1]} ${o[1]} ${db.k[s[2]]} ${TYP[db.t[o[2]]]}`); }), [db]);
  const hits = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!db || !index || !terms.length) return [];
    const out: SchoolHit[] = [];
    for (let i = 0; i < db.o.length && out.length < 8; i++) if (terms.every((t) => index[i].includes(t))) { const o = db.o[i], s = db.s[o[0]]; out.push({ key: String(i), name: s[0], obec: s[1], obor: o[1], typ: TYP[db.t[o[2]]], min: o[3] }); }
    return out;
  }, [q, db, index]);

  const chosen = db ? p.goal.schools.map((k) => ({ k, o: db.o[+k] })) : [];
  const add = (k: string) => { if (p.goal.schools.length < 3 && !p.goal.schools.includes(k)) setGoal({ ...p.goal, schools: [...p.goal.schools, k] }); setQ(''); };
  const del = (k: string) => setGoal({ ...p.goal, schools: p.goal.schools.filter((x) => x !== k) });
  const mins = chosen.map((c) => c.o?.[3] ?? 0);
  const eff = p.goal.points ?? (mins.length ? Math.max(...mins) : null);
  const saveTarget = (v: string) => { setTarget(v); const n = parseInt(v, 10); setGoal({ ...p.goal, points: n > 0 && n <= 100 ? n : null }); };

  return (
    <>
      {embedded ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><h2 className="h2" style={{ margin: 0 }}>Kam se hlásíš?</h2>
          <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 720 }}>Najdi školy, kam chceš jít, a vyber obor. Body, které na něj stačily u přijímaček 2026, doplníme sami. Po každém testu pak uvidíš, jestli bys na školu teď dosáhl.</p></div>
      ) : funnel ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Krok 1 ze 3 · nepovinné</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(28px,4.2vw,40px)' }}>Kam se chceš dostat?</h1>
          <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 720 }}>Vyber školy, kam se hlásíš. Po testu ti ukážeme, na kterou bys teď dosáhl a kolik bodů ti do které chybí. Body z přijímaček 2026 doplníme sami. Pomůže nám to i s přesnějším rozborem.</p></div>
      ) : (<>
      <div className="crumb"><Link href="/testy">← Procvičování</Link><span aria-hidden="true">/</span><span>Můj cíl</span></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>Můj cíl</p><h1 className="h1" style={{ margin: 0, fontSize: 'clamp(32px,4.6vw,48px)' }}>Kam se hlásíš?</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 720 }}>Začni psát název školy nebo město a vyber obor. Body, které na něj stačily u přijímaček 2026, doplníme sami. Po každém testu pak uvidíš, jestli bys na školu teď dosáhl a kolik ti chybí.</p></div>
      </>)}

      <section className="card" style={{ padding: 24, display: 'grid', gap: 12 }}>
        <b style={{ fontSize: 18 }}>Cílové školy</b>
        <span className="small muted">Až 3 školy v pořadí, v jakém je dáš do přihlášky (1. priorita nahoře).</span>
        {chosen.map((c, i) => c.o && db && (
          <div key={c.k} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', padding: 14, borderRadius: 16, background: 'var(--soft)' }}>
            <b>{i + 1}.</b><div style={{ flex: 1, minWidth: 220 }}><b>{db.s[c.o[0]][0]}</b><div className="small muted">{db.s[c.o[0]][1]} · {c.o[1]} · {TYP[db.t[c.o[2]]]}</div></div>
            <span className="pill" style={{ background: 'var(--blueT)', color: 'var(--blueD)' }}>stačilo {c.o[3]} b ze 100</span>
            <button className="btn" onClick={() => del(c.k)}>Odebrat</button>
          </div>
        ))}
        {p.goal.schools.length < 3 && (
          <>
            <label style={{ display: 'grid', gap: 4 }}><span className="small muted">Hledej školu, město nebo obor</span>
              <input className="ans" style={{ fontSize: 18 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder={db ? 'např. gymnázium Brno' : 'Načítám databázi škol…'} disabled={!db} /></label>
            {hits.length > 0 && <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>{hits.map((h) => (
              <li key={h.key}><button type="button" onClick={() => add(h.key)} style={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%', boxSizing: 'border-box', padding: '10px 14px', border: '1px solid var(--line)', borderRadius: 12 }}>
                <b>{h.name}</b> <span className="muted">· {h.obec}</span><div className="small muted">{h.obor} · {h.typ} · minimum {h.min} b</div></button></li>))}</ul>}
            {q && db && !hits.length && <p className="small muted">Nic jsme nenašli. Zkus kratší nebo jiné slovo.</p>}
          </>
        )}
        <div style={{ padding: 14, borderRadius: 14, background: 'var(--blueT)' }}><b>Odkud body jsou?</b><p className="small" style={{ margin: '4px 0 0' }}>Z dat Cermatu za 1. kolo přijímacího řízení 2026: nejnižší výsledek přijatého uchazeče z jednotné zkoušky (matika + čeština, ze 100 bodů). Pro příští rok jde o orientační údaj, ne o záruku.</p></div>
      </section>

      <section className="card" style={{ padding: 24, display: 'grid', gap: 10, marginTop: 16 }}>
        <b style={{ fontSize: 18 }}>Cílové body</b>
        <p className="muted" style={{ margin: 0 }}>Kolik bodů ze 100 chceš u přijímaček mít. Když nevyplníš, vezmeme nejvyšší hranici z tvých škol{mins.length ? ` (${Math.max(...mins)} b)` : ''}.</p>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 18 }}><input className="ans" style={{ maxWidth: 120 }} inputMode="numeric" value={target} onChange={(e) => saveTarget(e.target.value)} placeholder={eff ? String(eff) : '75'} /> bodů ze 100</label>
        {funnel ? <div className="tbtns"><button type="button" className="btn pri big" onClick={funnel.onNext}>Pokračovat →</button><button type="button" className="linkbtn" onClick={funnel.onNext}>Přeskočit, zatím nevím</button></div> : null}
        <div className="navrow" style={{ justifyContent: 'flex-start' }}>{!funnel && !embedded && <Link className="btn pri big" href="/testy">Hotovo</Link>}{embedded && p.goal.schools.length > 0 && <Link className="btn pri big" href="/testy">Začít vstupní test →</Link>}{(p.goal.schools.length > 0 || p.goal.points) && <button className="btn big" onClick={() => { if (confirm('Opravdu smazat školy i body?')) setGoal({ schools: [], points: null }); }}>Smazat cíl</button>}</div>
      </section>
    </>
  );
}
