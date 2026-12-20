/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
// Můj pokrok: grafy a karty se generují z kódu prototypu (lib/client/pk-html.js, vytvořeno scripts/gen-pk.mjs).
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { TESTS, LESSON_META } from '@/lib/content';
import { dayNo, skillLevel, streakLength } from '@/lib/engine/leitner';
import { LessonsProgress } from '@/components/LessonsProgress';
import './dash.css';
import { useProgress, type Progress } from '@/lib/client/progress';
import { LESSON_IDS } from '@/components/DailyPractice';
import { CZ_IDS, lessonName as czName } from '@/lib/content';
// @ts-expect-error generovaný JS modul
import { makePk } from '@/lib/client/pk-html';
import schoolsData from '@/content/data/schools.json';
import { DifficultyStat } from '@/components/DifficultyStat';
import { CombinedStats, CzTests } from '@/components/PokrokExtra';
import { Avatar, IcCheckCircle, IcChart, IcEye, IcFlame, IcInfo, IcLink } from '@/components/Icons';
import { useAccess } from '@/lib/client/access';

const LV3 = [{ n: 'Nezačato', c: '#8A86A3', bg: 'var(--soft)' }, { n: 'Nejde ti', c: '#DC2626', bg: '#FDECEC' }, { n: 'Učíš se', c: '#D97706', bg: '#FFF4DB' }, { n: 'Umíš', c: '#16A34A', bg: '#E7F7EC' }];
const esc = (t: unknown) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
const mss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const lname = (id: string) => `${id} ${LESSON_META[id]?.name ?? id}`;
const ROUTES: Record<string, string> = { '#testy': '/testy', '#denni': '/denni', '#cil': '/cil', '#prehled': '/prehled', '#cenik': '/cenik' };
const SUBS: [string, string, string][] = [['ma', 'Matematika', 'Matika'], ['cj', 'Čeština', 'Čeština'], ['obe', 'Souhrnné testy', 'Souhrnné']];
const DSUBS: [string, string, string][] = [['ma', 'Matematika', 'Matika'], ['cj', 'Čeština', 'Čeština']];
/** „Jak se daří Lukášovi“: 3. pád jen tam, kde si jsme jistí (jméno končící souhláskou), jinak „dítěti“. */
const dative = (n?: string) => { const x = (n ?? '').trim(); return /^[A-ZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ][a-záčďéěíňóřšťúůýž]+$/.test(x) && /[bcčdďfghjklmnňpqrřsštťvwxzž]$/.test(x) && !/(ín|ýn|ám|ém|ích)$/.test(x) ? `${x}ovi` : 'dítěti'; };

/** preview: nezaplacený návštěvník vidí ukázková data a nabídku balíčku (statistiky jsou součást balíčku). */
export function ProgressView({ parent = false, preview = false, childName = '' }: { parent?: boolean; preview?: boolean; childName?: string }) {
  const p = useProgress();
  const ac = useAccess();
  const [tab, setTab] = useState('testy');
  const [sub, setSub] = useState('ma');
  const [dsub, setDsub] = useState('ma');
  const [demo, setDemo] = useState(preview);
  const { html, kd, kdc } = useMemo(() => {
    const SDB = (schoolsData as any).SDB;
    const goalOf = () => ({ target: p.goal.points, schools: p.goal.schools.map((k) => SDB.o[+k]).filter(Boolean).map((o: any) => ({ name: `${SDB.s[o[0]][0]} · ${o[1]}`, body: o[3] })) });
    const goalTarget = () => { const g = goalOf(), mx = Math.max(0, ...g.schools.map((s: any) => +s.body || 0)); return g.target ? +g.target : mx ? Math.min(100, mx) : null; };
    const TX: Record<string, any> = {}; Object.entries(TESTS).forEach(([k, t]) => { TX[k] = { T: t.tasks }; });
    const PK = { tab, sub, demo };
    const pk = makePk({ dayNo, goalOf, goalTarget, areaOf: lname, lessonName: lname, SKILL_IDS: () => LESSON_IDS, mss, esc, LV3, TESTS: TX, PK,
      lesInfo: (id: string) => ({ href: LESSON_META[id] ? `#lekce/${id}` : null }) });
    // čeština: stejné statistiky denního procvičování jako u matematiky, jen z češtinových dat
    const pkCz = makePk({ dayNo, goalOf, goalTarget, areaOf: (id: string) => `${id.replace(/^c/, '')} ${czName(id)}`, lessonName: czName, SKILL_IDS: () => CZ_IDS, mss, esc, LV3, TESTS: TX, PK,
      lesInfo: (id: string) => ({ href: `/cestina/lekce/${id.slice(1)}` }) });
    const A = Object.entries(p.results).filter(([k]) => ['vstup', 'n1', 'n2', 'n3'].includes(k) || k.startsWith('nanecisto-')).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k, nm: TESTS[k]?.name ?? k }))).sort((a, b) => a.at - b.at);
    const D = demo ? pk.pkDemo() : { A, log: p.log, skills: p.skills };
    const sec = (x: string) => x;
    // čeština: celé testy nanečisto po 50 bodech (modulové testy cj1–cj6 mají jiný počet bodů a jsou v seznamu pod statistikou)
    const AC = Object.entries(p.results).filter(([k]) => k === 'cjvstup' || k.startsWith('cjn')).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k, nm: TESTS[k]?.name ?? k }))).sort((a, b) => a.at - b.at);
    const demoCz = () => {
      let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280); const T = TESTS.cjn1.tasks, now = Date.now();
      return [0.42, 0.47, 0.5, 0.55, 0.6, 0.58, 0.66, 0.7].map((lvl, k) => {
        const rows = T.map((t: any) => { const boost = t.les === 'c1.1' ? k * 0.04 - 0.12 : t.les === 'c5.4' ? -0.1 : 0, pr = Math.min(0.97, lvl + boost + (rnd() - 0.5) * 0.3), got = rnd() < pr ? t.pts : 0, ans = got > 0 || rnd() < 0.7 + k * 0.03;
          return { id: t.id, les: t.les, topic: t.topic, max: t.pts, got: ans ? got : 0, ans, sec: Math.round(80 * (1.15 - k * 0.02 + (rnd() - 0.5) * 0.4) * (t.les === 'c5.4' ? 1.5 : 1)) }; });
        const got = rows.reduce((q: number, r: any) => q + r.got, 0), secs = rows.reduce((q: number, r: any) => q + r.sec, 0);
        return { key: 'cjn' + (k + 1), nm: `Test nanečisto z češtiny ${k + 1}`, at: now - (8 - k) * 4 * 864e5, got, max: 50, secs, rows };
      });
    };
    const ACd = demo ? demoCz() : AC;
    const J = demo ? D.A.slice(-ACd.length).map((m: any, i: number) => ({ at: ACd[i].at, m: m.got, c: ACd[i].got, got: m.got + ACd[i].got })) : (p.combined ?? []).map((c) => { const m = (p.results[c.mathKey] ?? []).find((r) => r.at === c.mathAt), j = (p.results[c.cjKey] ?? []).find((r) => r.at === c.cjAt); return m && j ? { at: c.at, m: m.got, c: j.got, got: m.got + j.got } : null; }).filter(Boolean).sort((x: any, y: any) => x.at - y.at);
    const DC = demo ? pkCz.pkDemo() : { A: [], log: p.logCj ?? {}, skills: p.skills };
    const body = tab === 'testy' ? (sub === 'ma' ? pk.pkMath(D) : sub === 'cj' ? pk.pkCzTests({ A: ACd }) : pk.pkSouhrn({ J })) : dsub === 'ma' ? pk.pkDaily(D) : pkCz.pkDaily(DC).replace('Každý den 15 minut. Tady pak', 'Každý den 8 příkladů z češtiny. Tady pak').replace('href="#denni"', 'href="/denni-cj"');
    return { kd: D as { A: { got: number; max: number; at: number }[]; log: Record<string, { n: number }>; skills: Progress['skills'] }, kdc: DC as { log: Record<string, { n: number }> }, html: body.replace(/href="(#[a-z]+)(?:\/|")/g, (m: string, h: string) => (ROUTES[h] ? `href="${ROUTES[h]}"` : m)).replace(/href="#lekce\/([0-9.]+)"/g, 'href="/lekce/$1"').replace(/<div style="overflow-x:auto"><svg/g, '<span class="dx-scrollhint">← starší údaje: posuň graf do strany</span><div class="scroll"><svg') };
  }, [p, tab, sub, demo, dsub]);
  const real = Object.values(p.results).some((l) => l.length) || Object.keys(p.log).length > 0 || Object.keys(p.logCj ?? {}).length > 0;
  // na úzkém displeji graf začíná u nejnovějších testů
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const go = () => box.current?.querySelectorAll<HTMLElement>('.scroll').forEach((el) => { el.scrollLeft = el.scrollWidth; });
    const id = requestAnimationFrame(go), t = setTimeout(go, 300);
    return () => { cancelAnimationFrame(id); clearTimeout(t); };
  }, [html, tab, sub, dsub]);
  const onClick = (e: React.MouseEvent) => {
    const b = (e.target as HTMLElement).closest?.('[data-pkdemo]') as HTMLElement | null;
    if (b) { e.preventDefault(); setDemo(b.dataset.pkdemo === '1'); }
  };

  // čísla do úvodního pruhu: z dat dítěte, nebo z ukázky
  const today = dayNo();
  const mathA = kd.A.slice().sort((a, b) => a.at - b.at);
  const lastA = mathA[mathA.length - 1], prevA = mathA[mathA.length - 2];
  const diff = lastA && prevA ? lastA.got - prevA.got : null;
  const week = [kd.log ?? {}, kdc.log ?? {}].reduce((s, L) => s + Object.entries(L).filter(([d]) => +d > today - 7).reduce((x, [, v]) => x + v.n, 0), 0);
  const umi = [...LESSON_IDS, ...CZ_IDS].filter((id) => { const s = (kd.skills ?? {})[id]; return s && skillLevel(s) >= 4; }).length;
  const streak = streakLength(p.streak, today);
  const who = parent ? 'dítěte' : 'tvoje';
  const days7 = Array.from({ length: 7 }, (_, k) => { const d = today - 6 + k; return (kd.log?.[d]?.n ?? 0) + (kdc.log?.[d]?.n ?? 0); });
  const maxDay = Math.max(1, ...days7);
  const totalTopics = LESSON_IDS.length + CZ_IDS.length;
  const kid = childName.trim() || 'dítě';

  return (
    <div className="dx">
      <header className="dx-head">
        <Avatar name={parent ? kid : ac.name || 'Ž'} size={64} square />
        <div className="dx-headtx">
          <span className="dx-eyebrow">{parent ? 'Přehled dítěte' : 'Můj pokrok'}{parent && <span className="dx-chip"><IcEye size={13} /> Jen ke čtení</span>}</span>
          <h1>{parent ? `Jak se daří ${dative(childName)}` : 'Jak se zlepšuješ'}</h1>
          <p>{parent ? `Totéž, co vidí ${kid} ve svém pokroku: body v testech, kde ztrácí body, jak stíhá čas a kolik procvičuje. Navíc pokrok v lekcích.` : 'Body v testech nanečisto, kde ti body padají, jak stíháš čas, kolik chybí do cílové školy a kolik procvičuješ.'}</p>
        </div>
        {parent && <div className="dx-headact"><Link className="btn" href="/ucet"><IcLink size={16} /> Propojení a účet</Link></div>}
      </header>
      <div className="dx-kpis">
        <div>
          <span>Poslední test z matiky{diff != null && diff !== 0 && <em className={`dx-delta ${diff > 0 ? 'up' : 'down'}`}>{diff > 0 ? `+${diff}` : `−${Math.abs(diff)}`} b.</em>}</span>
          <b>{lastA ? lastA.got : '–'}{lastA && <small> / {lastA.max}</small>}</b>
          <i className="dx-meter"><u style={{ width: `${lastA ? Math.round((lastA.got / lastA.max) * 100) : 0}%` }} /></i>
        </div>
        <div>
          <span>Dní v řadě<IcFlame size={18} className="dx-kic fire" /></span>
          <b>{streak}</b>
          <div className="dx-dots" aria-hidden="true">{days7.map((n, k) => <i key={k} className={n > 0 ? 'on' : ''} />)}</div>
        </div>
        <div>
          <span>Příkladů za 7 dní<IcChart size={18} className="dx-kic" /></span>
          <b>{week}</b>
          <div className="dx-spark" aria-hidden="true">{days7.map((n, k) => <i key={k} style={{ height: n ? `${Math.max(22, Math.round((n / maxDay) * 100))}%` : '8%' }} className={n ? 'on' : ''} />)}</div>
        </div>
        <div>
          <span>Zvládnutá témata<IcCheckCircle size={18} className="dx-kic ok" /></span>
          <b>{umi}<small> / {totalTopics}</small></b>
          <i className="dx-meter"><u style={{ width: `${Math.round((umi / totalTopics) * 100)}%` }} /></i>
        </div>
      </div>
      {preview && (
        <section className="dx-paper dx-promo">
          <div style={{ flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <b className="sg" style={{ fontSize: 20 }}>Takhle bude vypadat tvůj pokrok</b>
            <span>{demo ? 'Prohlížíš si ukázková data (jako po 13 testech a pár měsících přípravy).' : 'Tohle jsou tvoje data ze vstupního testu.'} S balíčkem uvidíš tohle všechno o sobě: kde ztrácíš body, jak stíháš čas a kolik chybí do cílové školy.</span>
          </div>
          <div className="navrow"><Link className="btn pri" href="/cenik">Odemknout statistiky →</Link>{real && <button type="button" className="btn" onClick={() => setDemo(!demo)}>{demo ? 'Moje data' : 'Ukázková data'}</button>}</div>
        </section>
      )}
      {preview ? null : demo ? <div className="dx-note"><IcInfo size={20} /><span>Prohlížíš si <b>ukázková data</b>, takhle to bude vypadat po 13 testech a pár měsících přípravy.</span><button type="button" className="linkbtn" onClick={() => setDemo(false)}>Zpět na {who} data</button></div>
        : real ? <div className="dx-note"><IcInfo size={20} /><span>{parent ? `${kid[0].toUpperCase()}${kid.slice(1)} zatím moc netrénovalo, proto mohou být čísla nízká. Chcete vidět, jak přehled vypadá po pár týdnech?` : 'Chceš vidět, jak přehled vypadá po pár týdnech přípravy?'}</span><button type="button" className="linkbtn" onClick={() => setDemo(true)}>Ukázat ukázková data →</button></div> : null}
      <section className="dx-paper dx-main">
        <div className="dx-toolbar">
          <div className="dx-tabs" role="tablist">{([['testy', 'Testy nanečisto', 'Testy'], ['denni', 'Denní procvičování', 'Procvičování'], ...(parent ? [['lekce', 'Lekce', 'Lekce']] : [])] as [string, string, string][]).map(([k, l, sh]) => <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><span className="dx-long">{l}</span><span className="dx-short">{sh}</span></button>)}</div>
          {tab !== 'lekce' && <div className="dx-sub" role="tablist">{(tab === 'testy' ? SUBS : DSUBS).map(([k, l, sh]) => { const v = tab === 'testy' ? sub : dsub, set = tab === 'testy' ? setSub : setDsub; return <button key={k} type="button" role="tab" aria-selected={v === k} className={v === k ? 'on' : ''} onClick={() => set(k)}><span className="dx-long">{l}</span><span className="dx-short">{sh}</span></button>; })}</div>}
        </div>
        {tab === 'lekce' && <LessonsProgress />}
        {tab === 'denni' && <p className="dx-note soft" style={{ margin: 0 }}><IcInfo size={18} /><span>Denní procvičování má dvě části: <b>8 příkladů z matematiky</b> a <b>8 příkladů z češtiny</b> každý den. Vynechané dny se nesčítají. Do statistik se počítá i procvičování navíc (mini-testy a kartičky).</span></p>}
        {tab === 'denni' && !demo && <DifficultyStat subject={dsub === 'cj' ? 'cj' : 'ma'} />}
        {((tab === 'testy') || tab === 'denni') && <div ref={box} onClick={onClick} style={{ display: 'flex', flexDirection: 'column', gap: 18 }} dangerouslySetInnerHTML={{ __html: html }} />}
        {tab === 'testy' && !demo && sub === 'cj' && <CzTests />}
        {tab === 'testy' && !demo && sub === 'obe' && <CombinedStats />}
      </section>
    </div>
  );
}
