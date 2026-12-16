'use client';
// Dočasný pokrok v prohlížeči (localStorage). Ve fázi 4 ho nahradí server; rozhraní zůstane stejné.
import { createContext, useContext, useSyncExternalStore } from 'react';
import { dayNo, touchStreak, updateSkill, newSkill, type SkillState, type Streak } from '@/lib/engine/leitner';
import { updateLevel } from '@/lib/engine/level';
import type { Level } from '@/lib/daily/types';

export type ResultRow = { id: string; topic: string; les: string; max: number; got: number; shown: string; correct: string; sec: number; ans: boolean };
export type TestResult = { got: number; max: number; secs: number; at: number; rows: ResultRow[] };
export type Goal = { schools: string[]; points: number | null };
/** Dnešní dávka denního procvičování: ukládá se, ať po obnovení stránky zůstane a po dokončení jde jen prohlížet. */
export type TodayBatch = { day: number; items: unknown[]; hist: { val: string; ok: boolean }[]; done: boolean; base?: number }; // base: u dávky „dopředu“ skutečný dnešek, kdy vznikla (day je pak den, na který se procvičuje)
/** Souhrnný test (matika + čeština): dva výsledky pořízené za sebou. Samotné body jsou v results pod klíči testů. */
export type Combined = { at: number; mathKey: string; mathAt: number; cjKey: string; cjAt: number };
export type Subject = 'ma' | 'cj';
export type Progress = {
  _at?: number; // čas poslední změny (ms), podle něj se při přihlášení vybere novější verze
  _uid?: string; // účet, kterému místní pokrok patří (jiný účet v tomtéž prohlížeči ho nezdědí)
  today?: TodayBatch; // denní dávka z matiky
  todayCj?: TodayBatch; // denní dávka z češtiny
  aheadMa?: TodayBatch; // opakování dopředu z matiky (jako by byl další den)
  aheadCj?: TodayBatch; // opakování dopředu z češtiny
  logCj?: Record<string, { n: number; ok: number }>; // denní procvičování z češtiny po dnech
  extra?: Record<string, { n: number; ok: number }>; // procvičování navíc z matiky po dnech (mini-testy, kartičky): kolik odpovědí a kolik správně
  extraCj?: Record<string, { n: number; ok: number }>; // totéž z češtiny
  combined?: Combined[]; // souhrnné testy, nejnovější první
  steps: Record<string, number>; // počet dokončených kroků lekce
  scores: Record<string, number>; // nejlepší mini-test v %
  skills: Record<string, SkillState>; // Leitnerovy krabičky podle lekcí
  streak: Streak | undefined;
  results: Record<string, TestResult[]>; // podle klíče testu, nejnovější první
  goal: Goal;
  byLevelCj?: Record<Level, { n: number; ok: number }>; // totéž pro češtinu
  byLevel: Record<Level, { n: number; ok: number }>; // generovaná zadání podle úrovně: kolik jich bylo a kolik správně
  seen: Record<string, number>; // otisk zadání → číslo dne, kdy se ukázalo (30 dní se neopakuje)
  log: Record<string, { n: number; ok: number }>; // denní procvičování po dnech (číslo dne): kolik příkladů a kolik správně
};
const KEY = 'prijato-progress-v1';
const EMPTY: Progress = { steps: {}, scores: {}, skills: {}, streak: undefined, results: {}, goal: { schools: [], points: null }, log: {}, seen: {}, byLevel: { L: { n: 0, ok: 0 }, S: { n: 0, ok: 0 }, T: { n: 0, ok: 0 } } };
let cache: Progress | null = null;
const subs = new Set<() => void>();

function read(): Progress {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    cache = EMPTY;
  }
  return cache!;
}
const writeHooks = new Set<(p: Progress) => void>();
function store(p: Progress) {
  cache = p;
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  subs.forEach((f) => f());
}
function write(p: Progress) {
  const next = { ...p, _at: Date.now() };
  store(next);
  writeHooks.forEach((f) => f(next));
}
/** Pro synchronizaci se serverem: čtení, přijetí cizí verze (bez nové časové značky) a odběr změn. */
export const getProgress = (): Progress => read();
export const hydrateProgress = (p: Progress) => store({ ...EMPTY, ...p });
export const onProgressWrite = (f: (p: Progress) => void) => { writeHooks.add(f); return () => { writeHooks.delete(f); }; };

export const markStep = (id: string, doneSteps: number) => write({ ...read(), steps: { ...read().steps, [id]: Math.max(read().steps[id] ?? 0, doneSteps) } });
export const setSteps = (id: string, n: number) => write({ ...read(), steps: { ...read().steps, [id]: n } });
export const saveScore = (id: string, pct: number) => write({ ...read(), scores: { ...read().scores, [id]: Math.max(read().scores[id] ?? 0, pct) } });

/** Zapíše odpověď k dovednosti (lekci): posune Leitnerovu krabičku. */
export function recordSkill(lessonId: string, ok: boolean, daily = false, level?: Level, subject: Subject = 'ma', ahead?: number) {
  const p = read(), today = ahead ?? dayNo(); // ahead: den, na který se procvičuje dopředu (termíny se počítají od něj, do denního přehledu se nezapisuje)
  const logKey = subject === 'cj' ? 'logCj' : 'log';
  const log = (p[logKey] ?? {}) as Record<string, { n: number; ok: number }>;
  const day = log[today] ?? { n: 0, ok: 0 };
  let sk = updateSkill(p.skills[lessonId] ?? newSkill(today), ok, today);
  if (level) sk = { ...sk, ...updateLevel(sk, ok, today) }; // úroveň L/S/T se mění jen u generovaných zadání
  const blKey = subject === 'cj' ? 'byLevelCj' : 'byLevel';
  const bl = { ...EMPTY.byLevel, ...(p[blKey] ?? {}) };
  if (level && daily) bl[level] = { n: bl[level].n + 1, ok: bl[level].ok + (ok ? 1 : 0) };
  write({ ...p, [blKey]: bl, [logKey]: daily && ahead === undefined ? { ...log, [today]: { n: day.n + 1, ok: day.ok + (ok ? 1 : 0) } } : log, skills: { ...p.skills, [lessonId]: sk } });
}
/** Procvičování navíc (mini-testy, kartičky) mimo denní dávku. Počítá se do Můj pokrok, na sérii dní nemá vliv. */
export function recordExtra(subject: Subject, ok: boolean) {
  const p = read(), today = dayNo(), key = subject === 'cj' ? 'extraCj' : 'extra';
  const log = (p[key] ?? {}) as Record<string, { n: number; ok: number }>;
  const day = log[today] ?? { n: 0, ok: 0 };
  write({ ...p, [key]: { ...log, [today]: { n: day.n + 1, ok: day.ok + (ok ? 1 : 0) } } });
}
/** Zapamatuje si, která zadání se dnes ukázala, ať se do 30 dní neopakují. Starší záznamy maže. */
export function markSeen(keys: string[]) {
  const p = read(), today = dayNo(), seen: Record<string, number> = {};
  for (const [k, d] of Object.entries(p.seen ?? {})) if (today - d < 30) seen[k] = d;
  keys.forEach((k) => { seen[k] = today; });
  write({ ...p, seen });
}
export const saveResult = (key: string, r: TestResult) => {
  const p = read();
  write({ ...p, results: { ...p.results, [key]: [r, ...(p.results[key] ?? [])].slice(0, 20) } });
};
/** Sebehodnocení konstrukční úlohy po odevzdání testu. */
export const rateRow = (key: string, at: number, rowId: string, got: number) => {
  const p = read();
  write({ ...p, results: { ...p.results, [key]: (p.results[key] ?? []).map((r) => r.at !== at ? r : (() => { const rows = r.rows.map((x) => (x.id === rowId ? { ...x, got: Math.min(x.max, got), shown: `${got} b (sebehodnocení)` } : x)); return { ...r, rows, got: rows.reduce((s, x) => s + x.got, 0) }; })()) } });
};
export const saveToday = (today: TodayBatch, subject: Subject = 'ma', ahead = false) => write({ ...read(), [ahead ? (subject === 'cj' ? 'aheadCj' : 'aheadMa') : subject === 'cj' ? 'todayCj' : 'today']: today });
export const saveCombined = (c: Combined) => write({ ...read(), combined: [c, ...(read().combined ?? [])].slice(0, 50) });
/**
 * Test (vstupní, nanečisto) nastaví začáteční úroveň u každé lekce: co měl žák dobře, dostane těžší příklady, co špatně, začne u lehkých.
 * Všechny úlohy lekce správně (aspoň 2) = těžká, jinak správně střední; cokoli špatně = lehká.
 */
export function recordTest(rows: { les: string; ok: boolean }[]) {
  const p = read(), today = dayNo(), skills = { ...p.skills }, by: Record<string, boolean[]> = {};
  for (const r of rows) {
    skills[r.les] = updateSkill(skills[r.les] ?? newSkill(today), r.ok, today);
    (by[r.les] ??= []).push(r.ok);
  }
  for (const [id, oks] of Object.entries(by)) {
    const lvl: Level = oks.every(Boolean) ? (oks.length >= 2 ? 'T' : 'S') : 'L';
    skills[id] = { ...skills[id], lvl, good: 0, bad: 0 };
  }
  write({ ...p, skills });
}
export const finishDaily = () => write({ ...read(), streak: touchStreak(read().streak, dayNo()) });
export const setGoal = (goal: Goal) => write({ ...read(), goal });
export const resetProgress = () => write(EMPTY);

/** Přehled dítěte pro rodiče: uvnitř poskytovatele vrací useProgress data dítěte (jen ke čtení) místo místních. */
export const ProgressOverride = createContext<Progress | null>(null);
export const withDefaults = (p: Partial<Progress> | null | undefined): Progress => ({ ...EMPTY, ...(p ?? {}) });

export function useProgress(): Progress {
  const override = useContext(ProgressOverride);
  const own = useSyncExternalStore(
    (f) => { subs.add(f); return () => subs.delete(f); },
    read,
    () => EMPTY,
  );
  return override ?? own;
}
