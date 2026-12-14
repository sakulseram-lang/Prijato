'use client';
// Dočasný pokrok v prohlížeči (localStorage). Ve fázi 4 ho nahradí server; rozhraní zůstane stejné.
import { useSyncExternalStore } from 'react';

export type Progress = { steps: Record<string, number>; scores: Record<string, number> }; // steps: počet dokončených kroků, scores: nejlepší mini-test v %
const KEY = 'prijato-progress-v1';
const EMPTY: Progress = { steps: {}, scores: {} };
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
export const saveScore = (id: string, pct: number) => write({ ...read(), scores: { ...read().scores, [id]: Math.max(read().scores[id] ?? 0, pct) } });

export function useProgress(): Progress {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => subs.delete(f); },
    read,
    () => EMPTY,
  );
}
