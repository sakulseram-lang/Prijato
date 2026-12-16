// Vyhodnocení úloh v testech (port z t2grade v prototypu). Čistá funkce, bez prohlížeče.
import { exprEq, formatNum, parseNum } from './answers';

export type TestTask = {
  id: string; pts: number; type: 'num' | 'expr' | 'txt' | 'xy' | 'self' | 'yn' | 'mc';
  topic: string; les: string; q: string; m?: string; img?: string; exp?: string; u?: string; disp?: string;
  a?: number | string; ai?: string; cz?: boolean; cap?: boolean; tol?: number; ex?: string; fac?: boolean; acc?: string[]; x?: number; y?: number; o?: string[]; c?: number; tx?: number;
};
export type TestDef = { key: string; num: string | null; name: string; full: string; col: string; min: number; note: string; fixed: boolean; tasks: TestTask[] };
/** Odpovědi: podle id úlohy; u xy jsou klíče `id|x` a `id|y`; u self je to počet bodů z vlastního hodnocení. */
export type Answers = Record<string, string | undefined>;
export type GradedRow = { got: number; max: number; ans: boolean; ok: boolean; shown: string; correct: string };

const same = (a: number | null, b: number) => a != null && Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
const letter = (k: number) => String.fromCharCode(65 + k);
const stripTags = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

export function answered(t: TestTask, a: Answers): boolean {
  if (t.type === 'xy') return !!(a[t.id + '|x'] && a[t.id + '|y']);
  if (t.type === 'self') return true;
  return a[t.id] != null && a[t.id] !== '';
}

export function gradeTask(t: TestTask, a: Answers): GradedRow {
  const v = a[t.id];
  const ans = answered(t, a);
  let ok = false, shown = v || '–', correct = '';
  let pts: number | null = null;
  switch (t.type) {
    case 'num': {
      const pv = parseNum(v ?? '');
      const target = Number(t.a);
      ok = t.tol ? pv != null && Math.abs(pv - target) <= t.tol * Math.abs(target) : same(pv, target);
      correct = t.disp ? stripTags(t.disp) : formatNum(target) + (t.u ? ' ' + t.u : '');
      break;
    }
    case 'expr': ok = !!t.ex && exprEq(v || '', t.ex) && (!t.fac || /\(/.test(v || '')); correct = t.disp ? stripTags(t.disp) : t.ex ?? ''; break;
    case 'txt': {
      if (t.cz) { // čeština: bez ohledu na mezery a koncovou interpunkci; velká písmena jen když je `cap`
        const nz = (x: string) => { const y = x.trim().replace(/[.!?„“"”]+$/g, '').replace(/\s+/g, ' ').trim(); return t.cap ? y : y.toLowerCase(); };
        ok = !!t.acc?.some((x) => nz(x) === nz(v || '')); correct = t.disp ? stripTags(t.disp) : t.acc?.[0] ?? ''; break;
      }
      const nv = String(v || '').replace(/\s/g, '').replace(/[.h]/g, ':'); ok = !!t.acc?.includes(nv); correct = t.disp ? stripTags(t.disp) : t.acc?.[0] ?? ''; break; }
    case 'xy': {
      const vx = a[t.id + '|x'], vy = a[t.id + '|y'];
      ok = same(parseNum(vx ?? ''), t.x ?? NaN) && same(parseNum(vy ?? ''), t.y ?? NaN);
      shown = `x = ${vx || '–'}, y = ${vy || '–'}`; correct = t.disp ? stripTags(t.disp) : `x = ${t.x}, y = ${t.y}`;
      break;
    }
    case 'self': pts = v != null ? Math.min(t.pts, Math.max(0, Number(v) || 0)) : 0; shown = v != null ? `${pts} b (sebehodnocení)` : 'zatím neohodnoceno'; correct = 'Porovnej se správným postupem'; break;
    case 'yn': ok = v === t.a; correct = t.a === 'A' ? 'ANO' : 'NE'; shown = v === 'A' ? 'ANO' : v === 'N' ? 'NE' : '–'; break;
    default: ok = v != null && Number(v) === t.c; correct = `${letter(t.c ?? 0)}) ${t.o?.[t.c ?? 0] ?? ''}`; shown = v != null && t.o ? `${letter(+v)}) ${t.o[+v]}` : '–';
  }
  return { got: pts != null ? pts : ok ? t.pts : 0, max: t.pts, ans, ok, shown, correct };
}

/** Pole úlohy, která prozrazují správnou odpověď nebo postup. Do prohlížeče před odevzdáním nepatří. */
export const ANSWER_FIELDS = ['a', 'c', 'x', 'y', 'ex', 'acc', 'disp', 'exp', 'tol', 'fac', 'cz', 'cap', 'ai'] as const;
/** Úloha pro prohlížeč: zadání a možnosti ano, správná odpověď ne. */
export function stripTask(t: TestTask): TestTask {
  const r: Record<string, unknown> = { ...t };
  for (const k of ANSWER_FIELDS) delete r[k];
  return r as TestTask;
}
export const stripAnswers = (t: TestDef): TestDef => ({ ...t, tasks: t.tasks.map(stripTask) });
