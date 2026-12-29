'use client';
// Rozbor po testu: port z prototypu (cermatAnalysis, adviceFor, nextSteps, goalBox). Texty i výpočty jsou stejné.
import { PRODEJ } from '@/lib/site';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MATH_MODULES, CZECH_MODULES, LESSON_META, CZ_META, TESTS } from '@/lib/content';
import prereq from '@/content/data/prereq.json';
import { dayNo } from '@/lib/engine/leitner';
import { dailyPlan8 } from '@/lib/engine/daily';
import { useProgress, type TestResult } from '@/lib/client/progress';
import { LESSON_IDS } from '@/components/DailyPractice';
import { useAccess } from '@/lib/client/access';
import { PRICE, kc } from '@/lib/prices';

const PREREQ = prereq as Record<string, string[]>;
const preAll = (id: string, seen = new Set<string>()): Set<string> => { (PREREQ[id] || []).forEach((p) => { if (!seen.has(p)) { seen.add(p); preAll(p, seen); } }); return seen; };
const MMATH = MATH_MODULES.slice(0, 4);
const lesInfo = (id: string) => {
  if (id.startsWith('c')) { const cid = id.slice(1), m = CZECH_MODULES.find((x) => x.num === cid.split('.')[0]);
    return { num: cid, name: CZ_META[cid]?.name ?? m?.les.find((x) => x[0] === cid)?.[1] ?? cid, col: m?.c ?? '#6D4AFF', mod: m?.name ?? cid, ok: !!CZ_META[cid], href: `/cestina/lekce/${cid}` }; }
  const m = MMATH.find((x) => x.num === id.split('.')[0]); const l = m?.les.find((x) => x[0] === id);
  return { num: id, name: l ? l[1] : LESSON_META[id]?.name ?? id, col: m?.c ?? '#6D4AFF', mod: m?.name ?? id, ok: !!LESSON_META[id], href: `/lekce/${id}` }; };
const lname = (id: string) => `${lesInfo(id).num} ${lesInfo(id).name}`;
const joinA = (a: string[]) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' a ' + a[a.length - 1]);
const utek = (n: number) => (n === 1 ? 'Utekl ti v ní 1 bod' : n < 5 ? `Utekly ti v ní ${n} body` : `Uteklo ti v ní ${n} bodů`);
const mss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const bodu = (n: number) => `${n} ${n === 1 ? 'bod' : n < 5 && n > 0 ? 'body' : 'bodů'}`;
const BUDGET = (70 * 60) / 50;
const jpzDays = () => { const d = Math.ceil((new Date('2027-04-12T08:00:00+02:00').getTime() - Date.now()) / 86400000); return d > 0 ? d : 0; };
const AREAS: [string, string[]][] = [['Čísla a zlomky', ['1.2', '1.1', '1.3']], ['Výrazy', ['1.4']], ['Rovnice a soustavy', ['1.5', '1.6']], ['Procenta a poměr', ['3.1', '3.2', '4.6']], ['Jednotky a čas', ['3.3']], ['Úměrnost', ['3.4']], ['Grafy a data', ['3.5']],
  ['Geometrie: výpočty', ['2.1', '2.2', '2.3', '2.4', '2.5']], ['Konstrukce', ['2.6']], ['Slovní úlohy', ['4.1', '4.2', '4.3', '4.4', '4.5']], ['Logika a úloha 16', ['4.7', '4.8']]];
void AREAS; // prototyp rozbor dělí po lekcích, ne po oblastech
const col = (p: number) => (p >= 80 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--bad)');
const dfm = (d: Date) => d.toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric' });

type Sdb = { s: [string, string, number, string][]; o: [number, string, number, number, number, number, number, number, number][] };

function Advice({ r, pct }: { r: TestResult; pct: number }) {
  const LS: Record<string, { id: string; got: number; max: number; lost: number; weak: boolean }> = {};
  r.rows.forEach((x) => { const e = (LS[x.les] ||= { id: x.les, got: 0, max: 0, lost: 0, weak: false }); e.got += x.got; e.max += x.max; });
  Object.values(LS).forEach((x) => { x.lost = x.max - x.got; x.weak = x.got / x.max < 0.6 && x.lost >= 1; });
  const weak = Object.values(LS).filter((x) => x.weak);
  const weakPre = (id: string) => [...preAll(id)].filter((p) => LS[p]?.weak);
  const depth: Record<string, number> = {};
  const dep = (id: string): number => (depth[id] != null ? depth[id] : (depth[id] = weakPre(id).length ? 1 + Math.max(...weakPre(id).map(dep)) : 0));
  weak.forEach((x) => dep(x.id));
  const dependents = (id: string) => weak.filter((x) => x.id !== id && preAll(x.id).has(id)).map((x) => x.id);
  const order = weak.slice().sort((a, b) => depth[a.id] - depth[b.id] || dependents(b.id).length - dependents(a.id).length || b.lost - a.lost);
  const roots = order.filter((x) => depth[x.id] === 0), later = order.filter((x) => depth[x.id] > 0);
  const okIds = Object.values(LS).filter((x) => x.got === x.max).map((x) => x.id);
  const btn = (id: string, pri: boolean) => (lesInfo(id).ok ? <Link className={`btn ${pri ? 'pri' : ''}`} href={lesInfo(id).href}>Otevřít lekci →</Link> : <span className="pill" style={{ background: 'var(--soft)', color: 'var(--muted)' }}>lekce se připravuje</span>);
  const why = (x: { id: string; lost: number }) => { const d = dependents(x.id), m = x.id[0];
    if (d.length) return `${utek(x.lost)} a stojí na ní i ${joinA(d.map(lname))}, kde jsi taky chyboval. Dokud tohle nezvládneš, nemá smysl trénovat to, co na tom stojí.`;
    if (m === '1' || m === '2') return `${utek(x.lost)}. Je to základ, který potřebuješ v celém testu, i ve slovních úlohách a geometrii.`;
    if (x.id === '4.7' || x.id === '4.8') return `${utek(x.lost)}. Logické úlohy nestojí na ostatních lekcích, takže je můžeš trénovat kdykoli vedle toho.`;
    if (m === '3') return `${utek(x.lost)}. Základy, na kterých stojí, ti jdou, takže můžeš rovnou na ni.`;
    return `${utek(x.lost)}. To, na čem stojí, ti v testu šlo, takže můžeš začít rovnou tady.`; };
  let n = 0;
  const card = (x: { id: string }, pri: boolean, txt: string) => { n++; return (
    <div className="anrec" key={x.id}><span className="mnum" style={{ background: pri ? lesInfo(x.id).col : 'var(--soft)', color: pri ? '#fff' : 'var(--ink)', width: 34, height: 34, fontSize: 15 }}>{n}.</span>
      <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: 3 }}><b>{lname(x.id)}</b><span className="small muted" style={{ lineHeight: 1.5 }}>{txt}</span></div>{btn(x.id, pri)}</div>); };
  const intro = pct >= 80 ? 'Jsi dobře připravený. Body ti utíkají jen v pár tématech, tak je doladíme a pak hlavně trénuj testy na čas.'
    : pct >= 50 ? 'Základ máš, ale v několika tématech ti utíkají body. Půjdeme od toho, na čem stojí ostatní, a teprve pak na těžší úlohy, které z toho vycházejí.'
    : 'Teď je nejdůležitější dát dohromady základy. Těžší úlohy (slovní úlohy na rovnici, procentové úlohy) na nich stojí, takže je zatím necháme a vrátíme se k nim, až základy půjdou.';
  if (!weak.length) return <section className="card ancard"><div className="anhead"><h2>Co ti doporučuju</h2></div><p style={{ margin: 0, fontSize: 17 }}>V žádném tématu jsi neztratil víc než pár bodů. Pokračuj testy nanečisto na čas a denním procvičováním.</p></section>;
  const first = roots.slice(0, 4).map((x) => card(x, true, why(x)));
  const second = [...later.map((x) => card(x, false, `${utek(x.lost)}. Pusť se do ní, až zvládneš ${joinA(weakPre(x.id).map(lname))}, protože na tom stojí.`)), ...roots.slice(4).map((x) => card(x, false, why(x)))];
  return (
    <section className="card ancard"><div className="anhead"><h2>Co ti doporučuju</h2></div>
      <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6 }}>{intro}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}><b style={{ fontSize: 18 }}>1. Začni tady</b>{first}</div>
      {second.length > 0 && <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}><b style={{ fontSize: 18 }}>2. Pak pokračuj</b>{second}</div>}
      {okIds.length > 0 && <p style={{ margin: 0 }}><b style={{ color: 'var(--ok)' }}>Na tohle teď nemusíš:</b> {okIds.map(lname).join(', ')}. V testu ti šlo bez chyby.</p>}
      <p className="small muted" style={{ margin: 0 }}>Pořadí lekcí počítá s tím, co na čem stojí. Třeba slovní úlohy na rovnici stojí na rovnicích, procentové úlohy na procentech.</p>
    </section>
  );
}
const queueOf = (r: TestResult) => {
  const LS: Record<string, { id: string; got: number; max: number; lost: number; weak: boolean }> = {};
  r.rows.forEach((x) => { const e = (LS[x.les] ||= { id: x.les, got: 0, max: 0, lost: 0, weak: false }); e.got += x.got; e.max += x.max; });
  Object.values(LS).forEach((x) => { x.lost = x.max - x.got; x.weak = x.got / x.max < 0.6 && x.lost >= 1; });
  const weak = Object.values(LS).filter((x) => x.weak);
  const dependents = (id: string) => weak.filter((x) => x.id !== id && preAll(x.id).has(id)).length;
  const weakPre = (id: string) => [...preAll(id)].filter((p) => LS[p]?.weak);
  return { queue: weak.slice().sort((a, b) => dependents(b.id) - dependents(a.id) || b.lost - a.lost).map((x) => x.id), pre: Object.fromEntries(weak.map((x) => [x.id, weakPre(x.id)])) as Record<string, string[]> };
};

function GoalBox({ got, max }: { got: number; max: number }) {
  const p = useProgress();
  const [db, setDb] = useState<Sdb | null>(null);
  useEffect(() => { import('@/content/data/schools.json').then((m) => setDb((m.default as unknown as { SDB: Sdb }).SDB)); }, []);
  const g = p.goal;
  const rows = db ? g.schools.map((k) => db.o[+k]).filter(Boolean).map((o) => ({ name: `${db.s[o[0]][0]} · ${o[1]}`, body: o[3] })) : [];
  const T = g.points ?? (rows.length ? Math.min(100, Math.max(...rows.map((x) => x.body))) : null);
  if (!T) return (
    <Link className="card gstrip" href="/cil"><span style={{ fontSize: 26 }}>🎯</span><div style={{ flex: 1 }}><b>Stačilo by to na tvoji školu?</b><span className="small muted">Zadej cílové školy a body, které na ně loni stačily. Tady pak uvidíš, jestli bys teď dosáhl.</span></div><span className="btn pri">Nastavit cíl →</span></Link>
  );
  const tm = Math.ceil(T / 2), diff = got - tm;
  return (
    <section className="card ancard gbox"><div className="anhead"><h2>🎯 Jak jsi na tom vůči cíli</h2><Link className="small" href="/cil">upravit cíl</Link></div>
      <div className="gbar"><div className="gfill" style={{ width: `${Math.min(100, (got / max) * 100)}%`, background: diff >= 0 ? '#16A34A' : '#D97706' }} /><div className="gmark" style={{ left: `${Math.min(100, (tm / max) * 100)}%` }}><span>cíl {tm}</span></div></div>
      <p style={{ margin: 0, fontSize: 17 }}>Z matiky máš <b>{got} z {max}</b>. Na tvůj cíl {T} bodů ze 100 potřebuješ z matiky zhruba <b>{tm}</b>. {diff >= 0 ? <b style={{ color: 'var(--ok)' }}>To teď máš. ✓</b> : <b style={{ color: 'var(--warn)' }}>Chybí ti {bodu(-diff)}.</b>}</p>
      {rows.length > 0 && <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{rows.map((s, i) => { const need = Math.ceil(s.body / 2), ok = got >= need;
        return <div className="grow" key={i}><span className="gdot" style={{ background: ok ? '#16A34A' : '#DC2626' }} /><b style={{ flex: '1 1 180px' }}><span className="small muted" style={{ fontWeight: 700 }}>{i + 1}. priorita · </span>{s.name}</b><span className="small muted">v roce 2026 stačilo {s.body} b → z matiky ~{need}</span>
          <span className="gtag" style={{ background: ok ? '#E7F7EC' : '#FDECEC', color: ok ? '#15803D' : '#DC2626' }}>{ok ? 'podle 2026 přijat ✓' : `zatím chybí ${bodu(need - got)}`}</span></div>; })}</div>}
      <p className="small muted" style={{ margin: 0 }}>Odhad: zatím počítáme jen matiku a bereme, že z češtiny máš podobně (polovinu cíle). Hranice jsou z přijímaček 2026 (Cermat, 1. kolo). Rok od roku se mění a některé školy počítají i vysvědčení, takže si nech rezervu.</p>
    </section>
  );
}

/** Po vstupním testu, pod rozborem: ztracené body se dají získat zpátky. Jen pro toho, kdo ještě nemá oba předměty. */
function Unlock() {
  const ac = useAccess();
  if (!ac.ready || !ac.paywall || (ac.ma && ac.cz)) return null;
  const jeden = PRICE.ma === PRICE.cz ? kc(PRICE.ma) : kc(Math.min(PRICE.ma, PRICE.cz));
  return (
    <section className="card ancard unlock">
      <h2>Tyhle body se dají získat zpátky.</h2>
      <p style={{ margin: 0 }}>V balíčku jsou lekce a denní procvičování přesně na úlohy, kde body ztrácíš.</p>
      <div className="unlock-row">
        <Link className="btn pri big" href="/koupit?plan=komplet">{PRODEJ ? <>Odemknout celou přípravu – {kc(PRICE.komplet)}&nbsp;Kč</> : 'Dejte mi vědět o spuštění'}</Link>
        <Link className="unlock-alt" href="/cenik">Jen matika nebo jen čeština za {jeden}&nbsp;Kč</Link>
      </div>
    </section>
  );
}

function NextSteps({ r }: { r: TestResult }) {
  const p = useProgress();
  const { queue } = queueOf(r);
  const les = queue.find((id) => lesInfo(id).ok) ?? null;
  const plan = dailyPlan8(LESSON_IDS, p.skills, p.steps, dayNo());
  const names = [...new Set(plan.map((x) => lname(x.id)))].slice(0, 2);
  const nxKey = (['n1', 'n2', 'n3'].find((k) => !(p.results[k] ?? []).length)) ?? (['n1', 'n2', 'n3'].sort((a, b) => ((p.results[a] ?? [])[0]?.at ?? 0) - ((p.results[b] ?? [])[0]?.at ?? 0))[0]);
  const card = (ic: string, c: string, tag: string, h: string, t: string, href: string, btn: string, pri?: boolean) => (
    <Link className="nscard" href={href} style={{ ['--c' as string]: c }}><span className="nsic">{ic}</span><span className="nstag">{tag}</span><b>{h}</b><span className="muted">{t}</span><span className={`btn ${pri ? 'pri' : ''}`}>{btn}</span></Link>);
  return (
    <section className="card ancard nsbox"><div className="anhead"><h2>Co teď?</h2><span className="small muted">Tři kroky, které ti body přinesou nejrychleji.</span></div>
      <div className="nsgrid">
        {card('📚', '#6D4AFF', '1 · Lekce', les ? `Začni lekcí ${lname(les)}` : 'Projdi lekce', les ? 'Tady ti v testu uteklo nejvíc bodů a ostatní na tom staví. Krátký výklad, vyřešené příklady a mini-test.' : 'Krátké lekce s výkladem, vyřešenými příklady a mini-testem.', les ? lesInfo(les).href : '/prehled', les ? 'Otevřít lekci →' : 'Na lekce →', true)}
        {card('🔥', '#D97706', '2 · Každý den 15 minut', 'Denní procvičování', `Algoritmus už ví, co ti nejde. Co jsi měl dobře, dostane těžší příklady, co špatně, začne u lehkých.${names.length ? ' Dnes ti dá hlavně: ' + names.join(', ') + '.' : ''}`, '/denni', 'Začít dnešní dávku →')}
        {card('📝', '#0F9F8F', '3 · Za 2 týdny', 'Další test nanečisto', `${TESTS[nxKey]?.name ?? 'Test nanečisto'} ukáže, o kolik ses zlepšil. Stejná obtížnost a rozbor jako teď.`, `/test/${nxKey}`, 'Začít test →')}
      </div></section>
  );
}

export function TestAnalysis({ testKey, r }: { testKey: string; r: TestResult }) {
  const test = TESTS[testKey];
  const R = r.rows, hasT = R.some((x) => x.sec > 0), pct = Math.round((r.got / r.max) * 100);
  const TX: Record<string, number> = {}; test.tasks.forEach((t) => { TX[t.id] = (t as unknown as { tx?: number }).tx ?? t.pts * BUDGET; });
  const A: Record<string, { n: string; got: number; max: number; sec: number; tx: number; href: string }> = {};
  // matematika po jednotlivých lekcích (kde přesně utíkají body), čeština po modulech
  const byLesson = R.some((x) => !String(x.les).startsWith('c'));
  R.forEach((x) => { const n = byLesson && !String(x.les).startsWith('c') ? lname(x.les) : lesInfo(x.les).mod; const a = (A[n] ||= { n, got: 0, max: 0, sec: 0, tx: 0, href: byLesson && !String(x.les).startsWith('c') ? lesInfo(x.les).href : '' }); a.got += x.got; a.max += x.max; a.sec += x.sec || 0; a.tx += TX[x.id] || x.max * BUDGET; });
  const areas = Object.values(A).sort((a, b) => b.max - b.got - (a.max - a.got) || a.got / a.max - b.got / b.max);
  const strong = areas.filter((a) => a.got === a.max).map((a) => a.n), weakA = areas.filter((a) => a.got / a.max < 0.5);
  const ADV = queueOf(r);

  // čas
  const ex = (x: { id: string; max: number }) => TX[x.id] || x.max * BUDGET, over = (x: { id: string; max: number; sec: number }) => (x.sec || 0) - ex(x), isOver = (x: { id: string; max: number; sec: number }) => (x.sec || 0) > 1.5 * ex(x) && over(x) >= 45;
  const extra = R.reduce((s, x) => s + Math.max(0, over(x)), 0);
  const lost = R.filter(isOver).sort((a, b) => over(b) - over(a)).slice(0, 6);
  const slowBad = R.filter((x) => x.got < x.max && isOver(x)), slowOk = R.filter((x) => x.got === x.max && isOver(x));
  const fastBad = R.filter((x) => x.got < x.max && x.ans && (x.sec || 0) < 0.25 * ex(x)), empty = R.filter((x) => !x.ans);
  const tips: [string, string, string][] = [];
  if (slowBad.length) tips.push(['🐢', 'Zasekl ses a body stejně nepřišly', `Úloha ${slowBad.map((x) => x.id).join(', ')}. Tady nejde o rychlost, chybí postup. Projdi si lekci a vzorové řešení.`]);
  if (slowOk.length) tips.push(['⏳', 'Umíš, ale pomalu', `Úloha ${slowOk.map((x) => x.id).join(', ')}. Body máš, ale čas ti pak chybí jinde. Tyhle typy procvičuj, ať jdou rychleji.`]);
  if (fastBad.length) tips.push(['⚡', 'Rychle a špatně', `Úloha ${fastBad.map((x) => x.id).join(', ')}. Na tyhle úlohy sis dal mnohem míň času, než potřebují. Zpomal a odpověď si zkontroluj, často jde o chyták.`]);
  if (empty.length) tips.push(['✍️', `Nevyplněno: ${empty.length} ${empty.length === 1 ? 'úloha' : empty.length < 5 ? 'úlohy' : 'úloh'}`, 'Za špatnou odpověď se body neodečítají. U výběru A–E a ANO/NE vždycky něco zaškrtni.']);
  if (r.secs >= test.min * 60 - 5) tips.push(['⏰', 'Nestihl jsi to', 'Čas ti došel. Začni úlohami, které ti jdou, a ty pomalé nech na konec.']);
  else if (r.secs < 0.6 * test.min * 60 && pct < 80) tips.push(['🔍', `Odevzdal jsi po ${Math.ceil(r.secs / 60)} minutách`, 'Zbylo ti hodně času. Příště ho využij na kontrolu výpočtů, hlavně u zlomků a znamének.']);
  const pillSt = { fontSize: 14, padding: '6px 12px', background: 'var(--soft)', color: 'var(--ink)' };

  // plán
  const days = jpzDays(), weeks = Math.max(1, Math.ceil(days / 7)), queue = ADV.queue.slice(), DONE = new Set<string>(), plan: React.ReactNode[] = [];
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const NAN = ['n1', 'n2', 'n3']; let nan = 0;
  for (let w = 0; w < Math.min(weeks, 6); w++) {
    const a = new Date(start.getTime() + w * 7 * 864e5), b = new Date(a.getTime() + 6 * 864e5), items: React.ReactNode[] = [], wk: string[] = [];
    for (let i = 0; i < queue.length && wk.length < 2;) { const id = queue[i]; if ((ADV.pre[id] || []).every((q) => DONE.has(q))) { queue.splice(i, 1); wk.push(id); } else i++; }
    wk.forEach((id) => { DONE.add(id); items.push(<span key={id}>lekce <b>{lname(id)}</b> + její mini-test</span>); });
    if (!items.length) items.push('opakování podle algoritmu, nic nového');
    if (w % 2 === 1) { items.push(<span key="t"><b>{TESTS[NAN[nan % 3]]?.name ?? 'Test nanečisto'}</b> na čas (70 min)</span>); nan++; }
    plan.push(<li key={w}><span className="small muted" style={{ minWidth: 110 }}>{w + 1}. týden · {dfm(a)}–{dfm(b)}</span><span>{items.flatMap((x, k) => (k ? [' · ', x] : [x]))}</span></li>);
  }
  const p = useProgress();
  const L2rec = [...new Set(dailyPlan8(LESSON_IDS, p.skills, p.steps, dayNo()).map((x) => lname(x.id)))];

  return (
    <>
      <NextSteps r={r} />
      <GoalBox got={r.got} max={r.max} />
      <section className="card ancard"><div className="anhead"><h2>{byLesson ? 'Rozbor podle lekcí' : 'Rozbor podle oblastí'}</h2><span className="small muted">Seřazeno od {byLesson ? 'lekce' : 'oblasti'}, kde ti uteklo nejvíc bodů. Vpravo je tvůj čas / doporučený čas.</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{areas.map((a) => { const pc = Math.round((a.got / a.max) * 100);
          return <div className="anrow" key={a.n}>{a.href ? <Link href={a.href} style={{ fontWeight: 700, color: 'inherit' }}>{a.n}</Link> : <b>{a.n}</b>}<div className="anbar"><i style={{ width: `${Math.max(pc, 2)}%`, background: col(pc) }} /></div><span style={{ color: col(pc), fontWeight: 800 }}>{a.got}/{a.max} b</span>
            {hasT && <span className="small" style={{ color: a.sec > 1.5 * a.tx && a.sec - a.tx >= 45 ? 'var(--bad)' : 'var(--muted)' }} title="tvůj čas / doporučený čas">{mss(a.sec)} / {mss(a.tx)}</span>}</div>; })}</div>
        {weakA.length > 0 && <p style={{ margin: 0 }}>Nejvíc bodů ti uteklo {byLesson ? 'v lekcích' : 'v oblasti'} {weakA.slice(0, 2).flatMap((a, k) => (k ? [' a ', <b key={a.n}>{byLesson ? a.n : a.n.toLowerCase()}</b>] : [<b key={a.n}>{byLesson ? a.n : a.n.toLowerCase()}</b>]))}.</p>}
      </section>
      {(testKey === 'vstup' || testKey === 'cjvstup') && <Unlock />}
      <Advice r={r} pct={pct} />
      {hasT ? (
        <section className="card ancard"><div className="anhead"><h2>Kam ti utekl čas</h2><span className="small muted">Každá úloha má doporučený čas podle obtížnosti (např. 16.3 kolem {mss(TX['16.3'] || 200)} min, jednoduchý výpočet kolem 1 min). Dohromady dají asi 66 minut a 4 minuty zbydou na kontrolu.</span></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}><span className="pill" style={pillSt}>Celkem {Math.ceil(r.secs / 60)} min z {test.min}</span>
            <span className="pill" style={{ ...pillSt, ...(extra >= 60 ? { background: 'var(--badT)', color: 'var(--bad)' } : { background: 'var(--okT)', color: 'var(--ok)' }) }}>Navíc oproti doporučení: {mss(extra)} min</span></div>
          {lost.length > 0 ? (<>
            <b>Tady jsi ztratil víc času, než je potřeba</b>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{lost.map((x) => <div key={x.id} style={{ display: 'contents' }}><div className="anrow"><b>Úloha {x.id}</b><div className="anbar" title={`doporučeno ${mss(ex(x))}`}><i style={{ width: `${Math.min(100, (ex(x) / (x.sec || 1)) * 100)}%`, background: 'var(--blue)' }} /></div><span style={{ fontWeight: 800, color: 'var(--bad)' }}>{mss(x.sec || 0)}</span><span className="small" style={{ color: x.got === x.max ? 'var(--ok)' : 'var(--bad)', fontWeight: 700 }}>{x.got === x.max ? '✓ ' : '✗ '}{x.got}/{x.max} b</span></div><span className="small muted" style={{ margin: '-6px 0 0' }}>{x.topic} · doporučeno {mss(ex(x))} min · navíc {mss(over(x))} min</span></div>)}</div>
            <p className="small muted" style={{ margin: 0 }}>Modrá část pruhu je doporučený čas, celý pruh je tvůj čas.</p></>)
            : <p style={{ margin: 0 }}><b style={{ color: 'var(--ok)' }}>Tempo máš v pořádku.</b> U žádné úlohy jsi nestrávil výrazně víc času, než je potřeba.</p>}
          {tips.length > 0 && <div className="antips">{tips.map(([i, h, t]) => <div key={h}><span style={{ fontSize: 22 }}>{i}</span><div><b>{h}</b><p>{t}</p></div></div>)}</div>}
        </section>
      ) : <p className="small muted" style={{ margin: 0 }}>Časová statistika po úlohách se ukládá u nových pokusů.</p>}
      <section className="card ancard"><div className="anhead"><h2>Plán po týdnech</h2><span className="small muted">Do zkoušky zbývá {days} {days === 1 ? 'den' : days < 5 ? 'dny' : 'dní'}. Plán se přepočítá po každém testu.</span></div>
        <div className="anplan"><b>Každý den 15 minut:</b> <Link href="/denni">denní procvičování</Link>. Algoritmus si nejdřív ověří základy, na kterých těžší úlohy stojí, a teprve pak přidá úlohy, které na nich stojí.{L2rec.length > 0 && <> Teď ti dá hlavně: {L2rec.slice(0, 3).join(', ')}.</>}</div>
        <ol className="anweeks">{plan}</ol>
        {weeks > 6 && <p className="small muted" style={{ margin: 0 }}>Pak: každé 2 týdny test nanečisto, mezi tím lekce podle výsledků a denní procvičování.</p>}
        {strong.length > 0 && <p style={{ margin: 0 }}><b style={{ color: 'var(--ok)' }}>Tohle ti jde:</b> {strong.join(', ')}. Stačí to občas zopakovat.</p>}
      </section>
    </>
  );
}
