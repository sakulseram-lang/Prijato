'use client';
// Dočasný pokrok v prohlížeči (localStorage). Ve fázi 4 ho nahradí server; rozhraní zůstane stejné.
import { useSyncExternalStore } from 'react';
import { dayNo, touchStreak, updateSkill, newSkill, type SkillState, type Streak } from '@/lib/engine/leitner';

export type ResultRow = { id: string; topic: string; les: string; max: number; got: number; shown: string; correct: string; sec: number; ans: boolean };
export type TestResult = { got: number; max: number; secs: number; at: number; rows: ResultRow[] };
export type Goal = { schools: string[]; points: number | null };
export type Progress = {
  steps: Record<string, number>; // počet dokončených kroků lekce
  scores: Record<string, number>; // nejlepší mini-test v %
  skills: Record<string, SkillState>; // Leitnerovy krabičky podle lekcí
  streak: Streak | undefined;
  results: Record<string, TestResult[]>; // podle klíče testu, nejnovější první
  goal: Goal;
  log: Record<string, { n: number; ok: number }>; // denní procvičování po dnech (číslo dne): kolik příkladů a kolik správně
};
const KEY = 'prijato-progress-v1';
const EMPTY: Progress = { steps: {}, scores: {}, skills: {}, streak: undefined, results: {}, goal: { schools: [], points: null }, log: {} };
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
function write(p: Progress) {
  cache = p;
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
  subs.forEach((f) => f());
}

export const markStep = (id: string, doneSteps: number) => write({ ...read(), steps: { ...read().steps, [id]: Math.max(read().steps[id] ?? 0, doneSteps) } });
export const setSteps = (id: string, n: number) => write({ ...read(), steps: { ...read().steps, [id]: n } });
export const saveScore = (id: string, pct: number) => write({ ...read(), scores: { ...read().scores, [id]: Math.max(read().scores[id] ?? 0, pct) } });

/** Zapíše odpověď k dovednosti (lekci): posune Leitnerovu krabičku. */
export function recordSkill(lessonId: string, ok: boolean, daily = false) {
  const p = read(), today = dayNo();
  const day = p.log[today] ?? { n: 0, ok: 0 };
  write({ ...p, log: daily ? { ...p.log, [today]: { n: day.n + 1, ok: day.ok + (ok ? 1 : 0) } } : p.log, skills: { ...p.skills, [lessonId]: updateSkill(p.skills[lessonId] ?? newSkill(today), ok, today) } });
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
export const finishDaily = () => write({ ...read(), streak: touchStreak(read().streak, dayNo()) });
export const setGoal = (goal: Goal) => write({ ...read(), goal });
export const resetProgress = () => write(EMPTY);

export function useProgress(): Progress {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => subs.delete(f); },
    read,
    () => EMPTY,
  );
}
