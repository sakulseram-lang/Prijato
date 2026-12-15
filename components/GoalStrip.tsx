'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useProgress } from '@/lib/client/progress';

type Sdb = { s: [string, string, number, string][]; o: [number, string, number, number, ...number[]][] };
function useSchoolInfo(keys: string[]) {
  const [db, setDb] = useState<Sdb | null>(null);
  useEffect(() => { if (keys.length && !db) import('@/content/data/schools.json').then((m) => setDb((m.default as unknown as { SDB: Sdb }).SDB)); }, [keys.length, db]);
  return keys.map((k) => { const o = db?.o[+k]; return o && db ? { key: k, name: db.s[o[0]][0], obec: db.s[o[0]][1], obor: o[1], min: o[3] } : { key: k, name: '', obec: '', obor: '', min: 0 }; });
}

/** Výběr škol a cílový počet bodů. Je v sekci Testy nanečisto. */
export function GoalStrip() {
  const p = useProgress();
  const g = p.goal, sch = g.schools, T = g.points ?? null;
  const schInfo = useSchoolInfo(sch);
  return (
    <Link className="card gstrip" href="/cil"><span style={{ fontSize: 26 }}>🎯</span>
      {T || sch.length ? (
        <div style={{ flex: 1 }}><b>Můj cíl{T ? `: ${T} bodů ze 100` : ''}</b>{sch.length ? <ol className="glist">{schInfo.map((x, i) => <li key={x.key}><span className="gpri gsm">{i + 1}.</span><span style={{ flex: '1 1 200px' }}>{x.name ? `${x.name}, ${x.obec} · ${x.obor}` : 'Načítám školu…'}</span>{x.min ? <span className="small muted">v roce 2026 stačilo {x.min} b</span> : null}</li>)}</ol> : <span className="small muted">Přidej školy, kam se hlásíš.</span>}<span className="small muted">Na které školy by ti to stačilo, uvidíš po každém testu v rozboru.</span></div>
      ) : <div style={{ flex: 1 }}><b>Nastav si cíl</b><span className="small muted">Zadej školy, kam se hlásíš. Po každém testu uvidíš, jestli bys na ně teď dosáhl.</span></div>}
      <span className="btn">{T || sch.length ? 'Upravit' : 'Nastavit →'}</span></Link>
  );
}
