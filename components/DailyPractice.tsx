'use client';
import { PRODEJ } from '@/lib/site';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { MINI, type MiniTask } from '@/lib/generators/mini';
import { withSeed } from '@/lib/generators/rng';
import { checkAnswer, formatNum, parseNum } from '@/lib/engine/answers';
import { dayNo, streakLength, type PlanItem } from '@/lib/engine/leitner';
import { dailyPlan8 } from '@/lib/engine/daily';
import { CZ_IDS, LESSON_META, lessonName } from '@/lib/content';
import type { CzTask } from '@/lib/engine/cz-pick';
import type { Subject } from '@/lib/client/progress';
import { PREREQ } from '@/lib/engine/daily';
import { finishDaily, markSeen, recordSkill, saveToday, useProgress } from '@/lib/client/progress';
import { ZADANI, hasDaily, vyber } from '@/lib/daily/registry';
import { generate } from '@/lib/daily/core';
import { SHOWCASE_CZ, SHOWCASE_MA, pickShowcase } from '@/lib/daily/showcase';
import { LEVELS, LEVEL_COLOR, LEVEL_NAME, type Hotove, type Level } from '@/lib/daily/types';
import { updateLevel } from '@/lib/engine/level';

export const WHY: Record<PlanItem['why'], [string, string]> = { 'nejde ti': ['#FDECEC', '#DC2626'], nové: ['var(--blueT)', 'var(--blueD)'], opakování: ['#E7F7EC', '#16A34A'] };
const WHY_TEXT: Record<PlanItem['why'], string> = { 'nejde ti': 'tohle ti zatím nejde', nové: 'nové téma', opakování: 'opakování, ať nezapomeneš' };
const whyText = (x: PlanItem) => (x.for ? `${x.why === 'nové' ? 'ověříme' : 'procvičíme'} základ pro lekci ${x.for} ${lessonName(x.for)}` : WHY_TEXT[x.why]);
export const LESSON_IDS = Object.keys(LESSON_META).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true }));
const days = (n: number) => (n === 1 ? 'den' : n < 5 ? 'dny' : 'dní');

// Jedno zadání v dávce. Generovaná zadání (h) mají úroveň L/S/T, ostatní lekce zatím používají mini-test (t).
type Item = PlanItem & { h?: Hotove; t?: MiniTask; z?: CzTask }; // z = úloha z češtiny (výběr z možností)

const rnd = () => Math.random();
/** Úloha z češtiny dodá server (`/api/denni-cj`); banka úloh v prohlížeči není. */
function makeItem(x: PlanItem, level: Level, seen: ReadonlySet<string>, avoidId?: string): Item {
  if (x.id.startsWith('c')) return { ...x }; // úlohu z češtiny doplní server při sestavení dávky
  if (hasDaily(x.id)) { const h = vyber(x.id, level, rnd, seen, avoidId); if (h) return { ...x, h }; }
  const all = withSeed(Math.floor(rnd() * 2 ** 31), MINI[x.id]);
  return { ...x, t: all[Math.floor(rnd() * all.length)] };
}
const pretty = (e: string) => e.replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '·').replace(/-/g, '−');
const solHtml = (lines: string[]) => `<ol style="margin:6px 0 0;padding-left:22px;display:flex;flex-direction:column;gap:6px">${lines.map((l) => `<li>${l}</li>`).join('')}</ol>`;

function Donut({ pct }: { pct: number }) {
  const R = 52, C = 2 * Math.PI * R, col = pct >= 0.7 ? '#16A34A' : '#F59E0B';
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label={`${Math.round(pct * 100)} % správně`}>
      <circle cx="70" cy="70" r={R} fill="none" stroke="var(--soft)" strokeWidth="16" />
      <circle cx="70" cy="70" r={R} fill="none" stroke={col} strokeWidth="16" strokeLinecap="round" strokeDasharray={`${C * pct} ${C}`} transform="rotate(-90 70 70)" />
      <text x="70" y="78" textAnchor="middle" fontSize="28" fontWeight="800" fill="currentColor">{Math.round(pct * 100)} %</text>
    </svg>
  );
}

type Hist = { val: string; ok: boolean };
/** Všechno, co se o zadání zobrazuje: vyhodnocení se dělá stejně při odpovídání i při pozdějším prohlížení. */
function describe(it: Item) {
  const h = it.h, t = it.t, z = it.z;
  if (z) { // čeština: výběr z možností, vysvětlení je u úlohy
    const letter = (k: number) => String.fromCharCode(65 + k);
    return { h, t, q: z.q, img: undefined as string | undefined, unit: undefined as string | undefined, kind: 'mc' as const, isFrac: false, isExpr: false, opts: z.o, correct: `${letter(z.c)}) ${z.o[z.c]}`, solution: `<p style="margin:6px 0 0">${z.why}</p>`, shown: (val: string) => `${letter(Number(val))}) ${z.o[Number(val)] ?? ''}`, lvl: z.lvl as Level | undefined };
  }
  const q = h ? h.q : t!.q, img = h ? h.img : t!.img, unit = h ? h.u : t!.u;
  const kind = h?.typ ?? 'num', isFrac = h ? h.frac : !!t!.frac, isExpr = h ? kind === 'expr' : !!t?.ex;
  const correct = h ? (kind === 'expr' ? pretty(h.ex ?? '') : kind === 'yn' ? (h.yn ? 'ANO' : 'NE') : kind === 'mc' ? `${String.fromCharCode(65 + (h.ok ?? 0))}) ${h.opts?.[h.ok ?? 0]}${unit ? ` ${unit}` : ''}` : (h.frac ? `${h.exact[0]}/${h.exact[1]}` : formatNum(h.a)) + (unit ? ` ${unit}` : '')) : t!.ex ? t!.ex : t!.disp ?? formatNum(t!.a) + (t!.u ? (t!.u === '°' ? '' : ' ') + t!.u : '');
  const solution = h ? solHtml(h.sol) : t!.sol;
  const shown = (val: string) => (kind === 'yn' ? (val === 'A' ? 'ANO' : 'NE') : kind === 'mc' ? `${String.fromCharCode(65 + Number(val))}) ${h?.opts?.[Number(val)] ?? ''}` : val);
  return { h, t, q, img, unit, kind, isFrac, isExpr, opts: h?.opts, correct, solution, shown, lvl: h?.uroven as Level | undefined };
}
const resultHtml = (d: ReturnType<typeof describe>, cz = false) => `<b>${cz ? 'Vysvětlení:' : 'Postup krok za krokem:'}</b>${d.solution}<div style="margin-top:8px"><b>Správný výsledek: ${d.correct}</b></div>`;

const escH = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

/** Denní procvičování: 8 příkladů z matematiky (subject ma) nebo 8 z češtiny (subject cj). Každý předmět má svou dávku. */
export function DailyPractice({ preview, subject = 'ma', trial, lockedView, ahead = false }: { preview?: string; subject?: Subject; trial?: boolean; lockedView?: ReactNode; ahead?: boolean } = {}) {
  const cz = subject === 'cj';
  const ids = cz ? CZ_IDS : LESSON_IDS;
  const sid = (x: string) => (cz ? x.slice(1) : x); // čeština má v klíči předponu c
  const p = useProgress();
  const real = dayNo();
  const todayBatch = cz ? p.todayCj : p.today;
  const aheadBatch = cz ? p.aheadCj : p.aheadMa;
  // „Opakovat dopředu“: až je dnešek hotový, jde procvičovat, jako by byl další den. Streak se nezvyšuje.
  const aheadOn = ahead && !preview && !trial && !!todayBatch && todayBatch.day === real && todayBatch.done;
  const [nextFrom, setNextFrom] = useState<number | null>(null); // den, na který žák po dokončení šel ještě o den dál
  const aheadCur = aheadBatch && aheadBatch.base === real && (nextFrom === null || aheadBatch.day === nextFrom) ? aheadBatch : undefined;
  const batch = aheadOn ? aheadCur : todayBatch;
  const [mounted, setMounted] = useState(false);
  const [items, setItems] = useState<Item[] | null>(null);
  const [hist, setHist] = useState<Hist[]>([]);
  const [i, setI] = useState(0); // ukazuje na příklad, který se právě řeší
  const [fb, setFb] = useState<{ ok: boolean; val: string; note?: string } | null>(null);
  const [val, setVal] = useState('');
  const [view, setView] = useState<number | null>(null); // číslo už vyřešeného příkladu, který si žák prohlíží
  const [closed, setClosed] = useState(false); // dnešní dávka je hotová: nové příklady už nejdou
  const input = useRef<HTMLInputElement>(null);
  const loaded = useRef(false);
  const lastAhead = aheadBatch && aheadBatch.base === real ? aheadBatch.day : real;
  const today = aheadOn ? (batch ? batch.day : nextFrom ?? lastAhead + 1) : real; // den, podle kterého se plánuje a počítají termíny
  const aheadArg = aheadOn ? today : undefined;

  // Bez balíčku je zdarma jedna dávka 8 příkladů. Když už byla dávka z dřívějšího dne, zbytek je v balíčku.
  const locked = !!(trial && lockedView && todayBatch && todayBatch.day !== real);
  useEffect(() => setMounted(true), []); // pokrok se načte z prohlížeče až po připojení stránky
  useEffect(() => {
    if (!mounted || loaded.current) return;
    if (locked) return; // bez balíčku je zdarma jen jedna dávka: další den se nová nesestaví (jinak by přepsala zámek)
    loaded.current = true;
    const seen = new Set(Object.keys(p.seen ?? {}));
    if (preview) { // ukázka: celá lekce na všech třech úrovních, nic se neukládá
      const lv: Level[] = ['L', 'L', 'S', 'S', 'S', 'T', 'T', 'T'];
      setItems(lv.map((l) => ({ ...makeItem({ id: preview, why: 'nové' }, l, seen), lvl: l } as Item)));
      return;
    }
    if (batch && batch.day === today && batch.items.length) { // dnešní dávka už existuje: pokračuje se, nebo se jen prohlíží
      const it = batch.items as Item[];
      setItems(it); setHist(batch.hist); setI(Math.min(batch.hist.length, it.length));
      setClosed(batch.done || batch.hist.length >= it.length);
      return;
    }
    const finish = (list: Item[]) => {
      markSeen(list.flatMap((x) => (x.h ? [x.h.key] : x.z ? [x.z.key] : [])));
      saveToday({ day: today, items: list, hist: [], done: false, ...(aheadOn ? { base: real } : {}) }, subject, aheadOn);
      setItems(list);
    };
    // Bez balíčku: jedna ukázková dávka, 8 příkladů náhodně z ukázkové sady (chytáky a různé typy úloh).
    if (trial && !cz) {
      finish(pickShowcase(SHOWCASE_MA).flatMap((zid) => {
        const z = ZADANI.find((x) => x.id === zid), h = z && generate(z, Math.floor(rnd() * 2 ** 31));
        return z && h ? [{ id: z.lekce, why: 'nové', h } as Item] : [];
      }));
      return;
    }
    const plan: { x: PlanItem; lvl: Level }[] = trial
      ? pickShowcase(SHOWCASE_CZ).map(([l, u]) => ({ x: { id: `c${l}`, why: 'nové' as const }, lvl: u }))
      : dailyPlan8(ids, p.skills, p.steps, today, undefined, cz ? {} : PREREQ).map((x) => ({ x, lvl: (p.skills[x.id]?.lvl ?? 'L') as Level }));
    if (!cz) { finish(plan.map(({ x, lvl }) => makeItem(x, lvl, seen))); return; }
    // čeština: dnešní úlohy vybere server (po kontrole balíčku); bez odpovědi serveru se dávka nesestaví
    const seenKeys = [...seen];
    fetch('/api/denni-cj', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: plan.map(({ x, lvl }) => ({ id: x.id, lvl, seen: seenKeys.filter((k) => k.startsWith(`${x.id}:`)) })) }) })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: { items: (CzTask | null)[] }) => finish(plan.flatMap(({ x }, k) => (j.items[k] ? [{ ...x, z: j.items[k] } as Item] : []))))
      .catch(() => { loaded.current = false; setItems([]); });
  }, [mounted, p, preview, today]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!fb && view === null) input.current?.focus(); }, [i, fb, items, view]);

  if (locked) return <>{lockedView}</>;
  if (!items) return <p className="muted">Načítám dnešní dávku…</p>;
  const n = items.length;
  const streak = streakLength(p.streak, today);
  const answered = hist.length;
  const res = hist.map((x) => x.ok);

  // ---- prohlížení už vyřešeného příkladu ----
  const review = view !== null && view < answered ? view : null;
  const finished = i >= n || closed;

  const sidebar = (
    <aside className="side"><div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <b className="sg" style={{ fontSize: 18 }}>Dnešní dávka</b>
      <div className="grid4">{items.map((x, k) => {
        const done = k < answered, cur = review === null && !finished && k === i;
        const lv = x.h?.uroven ?? x.z?.lvl;
        const inner = <>{k + 1}<small style={{ fontSize: 10, fontWeight: 800, color: lv && !done && !cur ? LEVEL_COLOR[lv][1] : undefined, opacity: lv ? 1 : 0.6 }}>{lv ?? '–'}</small></>;
        const cls = `cell ${done ? (res[k] ? 'g' : 'r') : cur ? 'cur' : ''}${review === k ? ' cur' : ''}`;
        const sty = { flexDirection: 'column' as const, lineHeight: 1.1 };
        return done ? <button key={k} type="button" className={cls} style={{ ...sty, cursor: 'pointer', font: 'inherit' }} title={`Projít příklad ${k + 1} a jeho řešení`} aria-label={`Příklad ${k + 1}: ${res[k] ? 'správně' : 'špatně'}, zobrazit řešení`} onClick={() => setView(k)}>{inner}</button>
          : <span key={k} className={cls} style={{ ...sty, cursor: 'default' }} title={lv ? `${LEVEL_NAME[lv]} úroveň` : 'zatím bez úrovně'}>{inner}</span>;
      })}</div>
      {cz ? (<>
      <p className="small muted" style={{ margin: 0 }}>Na vyřešený příklad můžeš kdykoli kliknout a podívat se na jeho vysvětlení.</p>
      <details className="small" style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }} open>
        <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Jak algoritmus vybírá příklady</summary>
        <ul style={{ margin: '8px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <li><b>Co ti nejde,</b> dostaneš častěji. Co už umíš, jen občas zopakuješ.</li>
          <li>Dávka má vždy <b>8 příkladů z češtiny</b>. Matematika má svou vlastní dávku.</li>
        </ul>
      </details>
      </>) : (<>
      <p className="small muted" style={{ margin: 0 }}>Písmeno pod číslem je úroveň příkladu: L lehká, S střední, T těžká. Na vyřešený příklad můžeš kdykoli kliknout a podívat se na jeho řešení.</p>
      <details className="small" style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }} open>
        <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Jak algoritmus vybírá příklady</summary>
        <ul style={{ margin: '8px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <li><b>Co ti nejde,</b> dostaneš častěji. Co už umíš, jen občas zopakuješ.</li>
          <li><b>Návaznost:</b> {cz ? 'u češtiny se lekce vybírají podle toho, co ti nejde.' : 'nejdřív si ověří základy (třeba výrazy), teprve pak rovnice a až potom slovní úlohy.'}</li>
          <li><b>Obtížnost stoupá.</b> Začínáš na lehkých příkladech a jdeš až na nejtěžší (3 úrovně):</li>
          <li style={{ listStyle: 'none', marginLeft: -4 }}><b style={{ color: LEVEL_COLOR.L[1] }}>Lehká (L):</b> {cz ? 'jedno pravidlo, jasný případ.' : 'jeden krok, jednoduchá čísla.'}</li>
          <li style={{ listStyle: 'none', marginLeft: -4 }}><b style={{ color: LEVEL_COLOR.S[1] }}>Střední (S):</b> {cz ? 'víc pravidel dohromady, méně zřejmý případ.' : '2 až 3 kroky, desetinná a záporná čísla.'}</li>
          <li style={{ listStyle: 'none', marginLeft: -4 }}><b style={{ color: LEVEL_COLOR.T[1] }}>Těžká (T):</b> {cz ? 'chyták a výjimky jako u přijímaček.' : 'víc kroků a chyták jako u přijímaček.'}</li>
          <li><b>Výš:</b> 3 správné po sobě. Další skok nejdřív po 2 dnech.</li>
          <li><b>Níž:</b> 2 špatné po sobě. Dávka má vždy 8 příkladů.</li>
        </ul>
      </details>
      </>)}
    </div></aside>
  );

  if (review !== null) {
    const d = describe(items[review]), h = hist[review];
    return (
      <>
        <div className="crumb"><Link href="/procvicovani">← Procvičování</Link><span aria-hidden="true">/</span><span>{preview ? `Ukázka: lekce ${preview}` : `Denní procvičování · ${cz ? 'čeština' : 'matematika'}`}</span></div>
        <div className="lesson">
          <section className="card art">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <p className="eyebrow" style={{ margin: 0 }}>Příklad {review + 1} z {n} · {sid(items[review].id)} {lessonName(items[review].id)}</p>
              <span className="pill" style={h.ok ? { background: '#E7F7EC', color: '#15803D' } : { background: '#FDECEC', color: '#B91C1C' }}>{h.ok ? 'vyšlo ti to' : 'nevyšlo'}</span>
              {d.lvl && <span className="pill" style={{ background: LEVEL_COLOR[d.lvl][0], color: LEVEL_COLOR[d.lvl][1], fontWeight: 800 }}>{LEVEL_NAME[d.lvl]} úroveň</span>}
            </div>
            <div className="math" style={{ margin: 0, fontSize: 'clamp(20px,2.6vw,24px)', fontWeight: 600, lineHeight: 1.4 }}><span dangerouslySetInnerHTML={{ __html: d.q }} /></div>
            {d.img && <div dangerouslySetInnerHTML={{ __html: d.img }} />}
            <p className="math" style={{ margin: 0, fontSize: 18 }}>Tvoje odpověď: <b dangerouslySetInnerHTML={{ __html: d.kind === 'yn' || d.kind === 'mc' ? d.shown(h.val) : escH(h.val) }} /></p>
            <div className={`fb ${h.ok ? 'ok' : 'bad'}`}><b className="t">{h.ok ? 'Správně!' : 'Tohle nevyšlo.'}</b><div className="math" style={{ fontSize: 18 }} dangerouslySetInnerHTML={{ __html: resultHtml(d, cz) }} /></div>
            <div className="navrow">
              <button className="btn" disabled={review === 0} onClick={() => setView(review - 1)}>← Předchozí</button>
              <button className="btn" disabled={review >= answered - 1} onClick={() => setView(review + 1)}>Další →</button>
              <Link className="btn" href={cz ? `/cestina/lekce/${items[review].id.slice(1)}` : `/lekce/${items[review].id}`}>Zopakovat lekci</Link>
              <button className="btn pri" onClick={() => setView(null)}>{finished ? 'Zpět na přehled' : `Zpět na příklad ${i + 1}`}</button>
            </div>
          </section>
          {sidebar}
        </div>
      </>
    );
  }

  const goFurther = () => { // další den dopředu: čistý začátek s plánem na následující den
    loaded.current = false; setNextFrom(today + 1); setItems(null); setHist([]); setI(0); setFb(null); setVal(''); setView(null); setClosed(false);
  };
  if (finished) {
    const ok = res.filter(Boolean).length;
    return (
      <>
        <section className="card" style={{ padding: 28, marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
          <Donut pct={n ? ok / n : 0} />
          <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h1 style={{ margin: 0, fontSize: 32 }}>{preview ? 'Ukázka hotová!' : aheadOn ? 'Dopředu hotovo!' : 'Dnes máš hotovo!'} {ok} z {n}</h1>
            {!preview && !aheadOn && <span className="pill" style={{ alignSelf: 'flex-start', background: 'var(--warnT)', color: 'var(--warn)', fontSize: 17, fontWeight: 800, padding: '8px 16px' }}>🔥 {streak} {days(streak)} v řadě</span>}
            <p className="muted" style={{ margin: 0 }}>{preview ? 'V ukázce se nic neukládá. Skutečná dávka se řídí tím, co ti jde a co ne.' : aheadOn ? 'Tuhle dávku jsi procvičil dopředu, jako by byl další den. Všechny příklady se započítaly do tvých statistik a podle výsledků se upravil plán opakování. Série dní se počítá jen jednou za den. Zítra přijde normální dávka.' : trial ? 'To byla ukázková dávka zdarma: příklady z různých témat přijímaček, i s chytáky. Příklady a správná řešení si můžeš projít níž.' : 'Víc příkladů dnes nejde. Aplikace si zapamatovala, co ti šlo a co ne, a zítra dostaneš znovu hlavně to, co ti dnes nešlo. Příklady a správná řešení si můžeš projít níž.'}</p>
            {trial && (
              <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, border: '2px solid var(--blue,#2563EB)' }}>
                <b className="sg" style={{ fontSize: 19 }}>{n - ok > 0 ? `Algoritmus zaznamenal ${n - ok} ${n - ok === 1 ? 'chybu' : n - ok < 5 ? 'chyby' : 'chyb'}.` : 'Všechno správně, super začátek!'}</b>
                <span>{n - ok > 0 ? 'V celém balíčku by si je pamatoval, vracel by ti je v pravý čas a příště by dostal těžší příklady jen z toho, co ti už jde.' : 'V celém balíčku ti algoritmus každý den přidá těžší příklady a vrátí to, co ti uteče.'} {PRODEJ ? 'Odemkni celý balíček a procvičuj každý den na míru.' : 'Prodej balíčků teprve spustíme.'}</span>
                <div className="navrow" style={{ justifyContent: 'flex-start' }}><Link className="btn pri big" href={`/koupit?plan=${cz ? 'cestina' : 'matematika'}`}>{PRODEJ ? 'Odemknout celý balíček' : 'Dej mi vědět o spuštění'}</Link></div>
              </div>
            )}
            <div className="navrow" style={{ justifyContent: 'flex-start' }}>{aheadOn && !trial && <button className="btn pri" onClick={goFurther}>Opakovat ještě o den dopředu →</button>}<Link className={aheadOn ? 'btn' : 'btn pri'} href="/procvicovani">Zpět na procvičování</Link><Link className="btn" href={cz ? "/cestina" : "/prehled"}>Do lekcí</Link></div>
          </div>
        </section>
        <section className="card" style={{ padding: 24, marginTop: 16, display: 'grid', gap: 12 }}>
          <b className="sg" style={{ fontSize: 20 }}>Dnešní příklady a správná řešení</b>
          <p className="small muted" style={{ margin: 0 }}>Klikni na příklad a uvidíš zadání, svoji odpověď a postup.</p>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }}>
            {items.map((x, k) => { const d = describe(x), r = hist[k]; return (
              <li key={k}><button type="button" onClick={() => setView(k)} style={{ all: 'unset', cursor: 'pointer', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 12px', width: '100%', boxSizing: 'border-box', padding: '10px 14px', border: '1px solid var(--line)', borderRadius: 12 }}>
                <span className="pill" style={r?.ok ? { background: '#E7F7EC', color: '#15803D' } : { background: '#FDECEC', color: '#B91C1C' }}>{k + 1} · {r ? (r.ok ? 'správně' : 'špatně') : 'nezodpovězeno'}</span>
                <b>{sid(x.id)} {lessonName(x.id)}</b>{d.lvl && <span className="small muted">{LEVEL_NAME[d.lvl]} úroveň</span>}
                <span className="small muted" style={{ marginLeft: 'auto' }}>Zobrazit řešení →</span></button></li>); })}
          </ol>
        </section>
      </>
    );
  }

  // ---- řešení aktuálního příkladu ----
  const it = items[i], { id } = it;
  const d = describe(it), { h, t, q, img, unit, kind, isFrac, isExpr, correct, lvl } = d;
  const hint = isExpr ? 'výraz, např. 3x² − 2x + 1' : isFrac ? 'zlomek v základním tvaru, např. 3/4' : '';
  const [bg, fg] = WHY[it.why];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = val.trim();
    if (!v || fb) return;
    let ok: boolean;
    if (it.z) ok = Number(v) === it.z.c;
    else if (h && kind === 'expr') ok = checkAnswer({ ex: h.ex, fac: h.fac }, v);
    else if (h && kind === 'yn') ok = v === (h.yn ? 'A' : 'N');
    else if (h && kind === 'mc') ok = Number(v) === h.ok;
    else if (h) ok = checkAnswer({ a: h.a, frac: h.frac }, v) && (!h.frac || v.includes('/')); // zlomek se zadává jako zlomek
    else ok = checkAnswer(t!, v) || (!!t!.frac && parseNum(v) != null && Math.abs((parseNum(v) as number) - t!.a) < 1e-9);
    let note: string | undefined;
    if (h || it.z?.lvl) { // co se stalo s úrovní: vždy to řekneme, ať je pravidlo vidět
      const before = p.skills[id], was = (before?.lvl ?? 'L') as Level, after = updateLevel(before, ok, today);
      if (after.lvl !== was) note = LEVELS.indexOf(after.lvl) > LEVELS.indexOf(was) ? `⬆ Úroveň se zvyšuje: další příklady z této lekce budou ${LEVEL_NAME[after.lvl]}.` : `⬇ Úroveň se snižuje: další příklady z této lekce budou ${LEVEL_NAME[after.lvl]}.`;
      else if (!ok) note = was === 'L' ? 'Jsi na nejlehčí úrovni. Projdi si postup a zkus další příklad.' : `Úroveň ${LEVEL_NAME[was]}: ještě jedna chyba po sobě a příště dostaneš lehčí příklad.`;
      else if (was === 'T') note = 'Správně! Jsi na nejtěžší úrovni.';
      else note = after.good >= 3 && today - after.upDay < 2 ? 'Správně! Na vyšší úroveň můžeš nejdřív po 2 dnech od posledního zvýšení.' : `Správně! Řada správných: ${after.good} ze 3 do zvýšení úrovně.`;
    }
    const nh = [...hist, { val: v, ok }];
    if (!preview) {
      recordSkill(id, ok, true, h?.uroven ?? it.z?.lvl, subject, aheadArg);
      const last = nh.length >= n;
      if (last && !aheadOn) finishDaily(); // poslední odpověď: den je splněný, i kdyby žák stránku hned zavřel
      saveToday({ day: today, items, hist: nh, done: last, ...(aheadOn ? { base: real } : {}) }, subject, aheadOn);
    }
    setHist(nh); setFb({ ok, val: v, note });
  };
  const next = () => { setI(i + 1); setFb(null); setVal(''); if (i + 1 >= n) setClosed(true); };

  return (
    <>
      <div className="crumb"><Link href="/procvicovani">← Procvičování</Link><span aria-hidden="true">/</span><span>{preview ? `Ukázka: lekce ${preview}` : `Denní procvičování · ${cz ? 'čeština' : 'matematika'}`}</span>{!preview && streak > 0 && <span style={{ marginLeft: 'auto' }}>🔥 {streak} {days(streak)}</span>}</div>
      <div className="lesson">
        <section className="card art">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <p className="eyebrow" style={{ margin: 0 }}>Příklad {i + 1} z {n} · {sid(id)} {lessonName(id)}</p>
            <span className="pill" style={{ background: bg, color: fg }}>{whyText(it)}</span>
            {lvl ? <span className="pill" style={{ background: LEVEL_COLOR[lvl][0], color: LEVEL_COLOR[lvl][1], fontWeight: 800 }} title="Úroveň zadání: lehká, střední nebo těžká">{LEVEL_NAME[lvl]} úroveň</span> : cz ? null : <span className="pill" style={{ background: 'var(--soft)', color: 'var(--muted)' }} title="Pro tuto lekci zatím nemáme generovaná zadání s úrovněmi. Použijeme mini-test.">zatím bez úrovní</span>}
          </div>
          <div className="math" style={{ margin: 0, fontSize: 'clamp(20px,2.6vw,24px)', fontWeight: 600, lineHeight: 1.4 }}><span dangerouslySetInnerHTML={{ __html: q }} /></div>
          {img && <div dangerouslySetInnerHTML={{ __html: img }} />}
          <form id="dnForm" className="math" autoComplete="off" style={{ fontSize: 22 }} onSubmit={submit}>
            {kind === 'yn' || kind === 'mc' ? (
              <fieldset style={{ border: 0, margin: 0, padding: 0 }} disabled={!!fb}>
                <legend className="muted" style={{ font: "500 13px Interpunkce,'Plus Jakarta Sans',sans-serif", marginBottom: 6 }}>Vyber odpověď</legend>
                <div className="opts" style={kind === 'yn' ? { gridTemplateColumns: 'repeat(2,minmax(0,140px))' } : undefined}>
                  {(kind === 'yn' ? [['A', 'ANO'], ['N', 'NE']] : (d.opts ?? []).map((o, k) => [String(k), `${String.fromCharCode(65 + k)}) ${o}${unit ? ` ${unit}` : ''}`])).map(([k, l]) => (
                    <label key={k} className="opt"><input type="radio" name="dn" checked={(fb ? fb.val : val) === k} onChange={() => setVal(k)} />{it.z ? <span dangerouslySetInnerHTML={{ __html: l }} /> : <span>{l}</span>}</label>
                  ))}
                </div>
              </fieldset>
            ) : (
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, font: "500 13px Interpunkce,'Plus Jakarta Sans',sans-serif" }} className="muted">
              Tvoje odpověď{unit ? ` (v ${unit})` : ''}{hint ? ` · ${hint}` : ''}
              <input ref={input} className="ans" inputMode={isExpr || isFrac ? 'text' : 'decimal'} autoCapitalize="off" spellCheck={false} disabled={!!fb} value={fb ? fb.val : val} onChange={(e) => setVal(e.target.value)} />
              </label>
            )}
            {!fb && <button className="btn pri" type="submit" disabled={!val.trim()}>Zkontrolovat</button>}
          </form>
          {fb && (
            <>
              <div className={`fb ${fb.ok ? 'ok' : 'bad'}`}><b className="t">{fb.ok ? 'Správně!' : 'Tohle nevyšlo.'}</b>
                <div className="math" style={{ fontSize: 18 }} dangerouslySetInnerHTML={{ __html: resultHtml(d, cz) }} /></div>
              {fb.note && <p className="small" style={{ margin: 0, padding: '10px 14px', borderRadius: 12, background: 'var(--blueT)', color: 'var(--blueD)' }}>{fb.note}</p>}
              <div className="navrow"><Link className="btn" href={cz ? `/cestina/lekce/${id.slice(1)}` : `/lekce/${id}`}>Zopakovat lekci</Link><button className="btn pri" onClick={next}>{i < n - 1 ? 'Další příklad →' : 'Dokončit →'}</button></div>
            </>
          )}
        </section>
        {sidebar}
      </div>
    </>
  );
}
