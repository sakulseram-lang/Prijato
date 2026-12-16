/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
// Můj pokrok: grafy a karty se generují z kódu prototypu (lib/client/pk-html.js, vytvořeno scripts/gen-pk.mjs).
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { TESTS, LESSON_META } from '@/lib/content';
import { dayNo } from '@/lib/engine/leitner';
import { useProgress } from '@/lib/client/progress';
import { LESSON_IDS } from '@/components/DailyPractice';
import { CZ_IDS, lessonName as czName } from '@/lib/content';
// @ts-expect-error generovaný JS modul
import { makePk } from '@/lib/client/pk-html';
import schoolsData from '@/content/data/schools.json';
import { DifficultyStat } from '@/components/DifficultyStat';
import { CombinedStats, CzTests, ExtraPractice } from '@/components/PokrokExtra';

const LV3 = [{ n: 'Nezačato', c: '#8A86A3', bg: 'var(--soft)' }, { n: 'Nejde ti', c: '#DC2626', bg: '#FDECEC' }, { n: 'Učíš se', c: '#D97706', bg: '#FFF4DB' }, { n: 'Umíš', c: '#16A34A', bg: '#E7F7EC' }];
const esc = (t: unknown) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const mss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const lname = (id: string) => `${id} ${LESSON_META[id]?.name ?? id}`;
const ROUTES: Record<string, string> = { '#testy': '/testy', '#denni': '/denni', '#cil': '/cil', '#prehled': '/prehled', '#cenik': '/cenik' };
const Seg = ({ v, set, items }: { v: string; set: (x: string) => void; items: [string, string][] }) => <div className="pkseg" role="tablist">{items.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={v === k} className={v === k ? 'on' : ''} onClick={() => set(k)}>{l}</button>)}</div>;
const SUBS: [string, string][] = [['ma', '🔢 Matematika'], ['cj', '📖 Čeština'], ['obe', '🧪 Souhrnné testy']];
const DSUBS: [string, string][] = [['ma', '🔢 Matematika'], ['cj', '📖 Čeština']];

/** preview: nezaplacený návštěvník vidí ukázková data a nabídku balíčku (statistiky jsou součást balíčku). */
export function ProgressView({ parent = false, preview = false }: { parent?: boolean; preview?: boolean }) {
  const p = useProgress();
  const [tab, setTab] = useState('testy');
  const [sub, setSub] = useState('ma');
  const [dsub, setDsub] = useState('ma');
  const [demo, setDemo] = useState(preview);
  const html = useMemo(() => {
    const SDB = (schoolsData as any).SDB;
    const goalOf = () => ({ target: p.goal.points, schools: p.goal.schools.map((k) => SDB.o[+k]).filter(Boolean).map((o: any) => ({ name: `${SDB.s[o[0]][0]} · ${o[1]}`, body: o[3] })) });
    const goalTarget = () => { const g = goalOf(), mx = Math.max(0, ...g.schools.map((s: any) => +s.body || 0)); return g.target ? +g.target : mx ? Math.min(100, mx) : null; };
    const TX: Record<string, any> = {}; Object.entries(TESTS).forEach(([k, t]) => { TX[k] = { T: t.tasks }; });
    const PK = { tab, sub, demo };
    const pk = makePk({ dayNo, goalOf, goalTarget, areaOf: lname, lessonName: lname, SKILL_IDS: () => LESSON_IDS, mss, esc, LV3, TESTS: TX, PK,
      lesInfo: (id: string) => ({ href: LESSON_META[id] ? `#lekce/${id}` : null }) });
    // čeština: stejné statistiky denního procvičování jako u matematiky, jen z češtinových dat
    const pkCz = makePk({ dayNo, goalOf, goalTarget, areaOf: lname, lessonName: czName, SKILL_IDS: () => CZ_IDS, mss, esc, LV3, TESTS: TX, PK,
      lesInfo: (id: string) => ({ href: `/cestina/lekce/${id.slice(1)}` }) });
    const A = Object.entries(p.results).filter(([k]) => ['vstup', 'n1', 'n2', 'n3'].includes(k) || k.startsWith('nanecisto-')).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k, nm: TESTS[k]?.name ?? k }))).sort((a, b) => a.at - b.at);
    const D = demo ? pk.pkDemo() : { A, log: p.log, skills: p.skills };
    const sec = (x: string) => x;
    const DC = demo ? pkCz.pkDemo() : { A: [], log: p.logCj ?? {}, skills: p.skills };
    const body = tab === 'testy' ? (sub === 'ma' ? pk.pkMath(D) : '') : dsub === 'ma' ? pk.pkDaily(D) : pkCz.pkDaily(DC).replace('Každý den 15 minut. Tady pak', 'Každý den 8 příkladů z češtiny. Tady pak').replace('href="#denni"', 'href="/denni-cj"');
    return body.replace(/href="(#[a-z]+)(?:\/|")/g, (m: string, h: string) => (ROUTES[h] ? `href="${ROUTES[h]}"` : m)).replace(/href="#lekce\/([0-9.]+)"/g, 'href="/lekce/$1"');
  }, [p, tab, sub, demo, dsub]);
  const real = Object.values(p.results).some((l) => l.length) || Object.keys(p.log).length > 0 || Object.keys(p.logCj ?? {}).length > 0;
  const onClick = (e: React.MouseEvent) => {
    const b = (e.target as HTMLElement).closest?.('[data-pkdemo]') as HTMLElement | null;
    if (b) { e.preventDefault(); setDemo(b.dataset.pkdemo === '1'); }
  };

  return (
    <>
      {parent && <div className="rbanner">👨‍👩‍👧 Přehled dítěte. Vidíte jen pokrok, nic z nastavení účtu. <Link href="/ucet">Propojení rodič–dítě</Link></div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}><p className="eyebrow" style={{ margin: 0 }}>{parent ? 'Přehled dítěte' : 'Můj pokrok'}</p>
        <h1 className="h1" style={{ margin: 0, fontSize: 'clamp(34px,5vw,52px)' }}>{parent ? 'Jak se dítěti daří' : 'Jak se zlepšuješ'}</h1>
        <p className="muted" style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>Všechny tvoje statistiky na jednom místě: jak ti rostou body v testech nanečisto, kde se zlepšuješ a kde body padají, jak stíháš čas, kolik chybí do cílové školy, kolik procvičuješ a co už umíš.</p></div>
      {preview && (
        <section className="card" style={{ padding: 20, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', border: '2px solid #6D4AFF', background: 'linear-gradient(135deg,#fff 60%,#6D4AFF12)' }}>
          <div style={{ flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <b className="sg" style={{ fontSize: 20 }}>👀 Takhle bude vypadat tvůj pokrok</b>
            <span>{demo ? 'Prohlížíš si ukázková data (jako po 13 testech a pár měsících přípravy).' : 'Tohle jsou tvoje data ze vstupního testu.'} S balíčkem uvidíš tohle všechno o sobě: kde ztrácíš body, jak stíháš čas a kolik chybí do cílové školy.</span>
          </div>
          <div className="navrow"><Link className="btn pri" href="/cenik">Odemknout statistiky →</Link>{real && <button type="button" className="btn" onClick={() => setDemo(!demo)}>{demo ? 'Moje data' : 'Ukázková data'}</button>}</div>
        </section>
      )}
      {preview ? null : demo ? <div className="pkdemo">👀 Prohlížíš si <b>ukázková data</b>, takhle to bude vypadat po 13 testech a pár měsících přípravy. <button type="button" className="linkbtn" onClick={() => setDemo(false)}>Zpět na moje data</button></div>
        : real ? <p className="small muted" style={{ margin: 0 }}><button type="button" className="linkbtn" onClick={() => setDemo(true)}>Ukázat ukázková data</button></p> : null}
      <Seg v={tab} set={setTab} items={[['testy', '📝 Testy nanečisto'], ['denni', '🔥 Denní procvičování']]} />
      {tab === 'testy' ? <Seg v={sub} set={setSub} items={SUBS} /> : <Seg v={dsub} set={setDsub} items={DSUBS} />}
      {tab === 'denni' && <p className="small" style={{ margin: 0, padding: '10px 14px', borderRadius: 12, background: 'var(--blueT)', color: 'var(--blueD)' }}>Denní procvičování má dvě části: <b>8 příkladů z matematiky</b> a <b>8 příkladů z češtiny</b> každý den. Vynechané dny se nesčítají. Dole najdeš i <b>procvičování navíc</b> (mini-testy a kartičky).</p>}
      {tab === 'denni' && !demo && <DifficultyStat subject={dsub === 'cj' ? 'cj' : 'ma'} />}
      {tab === 'testy' && sub === 'cj' && <CzTests />}
      {tab === 'testy' && sub === 'obe' && <CombinedStats />}
      {((tab === 'testy' && sub === 'ma') || tab === 'denni') && <div onClick={onClick} style={{ display: 'flex', flexDirection: 'column', gap: 18 }} dangerouslySetInnerHTML={{ __html: html }} />}
      {tab === 'denni' && !demo && !preview && <ExtraPractice subject={dsub as 'ma' | 'cj'} />}
    </>
  );
}
