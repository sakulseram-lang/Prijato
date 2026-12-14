import { describe, expect, it } from 'vitest';
import tests from '../content/data/tests.json';
import { gradeTask, type TestDef } from '../lib/engine/grade';

const T = tests as unknown as Record<string, TestDef>;
describe('gradeTask', () => {
  it('správná odpověď na každou číselnou úlohu dostane plné body', () => {
    for (const t of Object.values(T)) for (const q of t.tasks) {
      if (q.type === 'num' && typeof q.a === 'number') expect(gradeTask(q, { [q.id]: String(q.a).replace('.', ',') }).got, `${t.key} ${q.id}`).toBe(q.pts);
    }
  });
  it('prázdná odpověď = 0 bodů, test má 50 b ve struktuře Cermatu', () => {
    for (const k of ['vstup', 'n1', 'n2', 'n3']) { expect(T[k].tasks.reduce((a, q) => a + q.pts, 0)).toBe(50); T[k].tasks.forEach((q) => expect(gradeTask(q, {}).got).toBe(0)); }
  });
  it('mc, yn, xy', () => {
    const mc = T.n1.tasks.find((q) => q.type === 'mc')!; expect(gradeTask(mc, { [mc.id]: String(mc.c) }).ok).toBe(true);
    const yn = T.n1.tasks.find((q) => q.type === 'yn')!; expect(gradeTask(yn, { [yn.id]: yn.a as string }).ok).toBe(true);
    const xy = T.n2.tasks.find((q) => q.type === 'xy')!; expect(gradeTask(xy, { [xy.id + '|x']: String(xy.x), [xy.id + '|y']: String(xy.y) }).ok).toBe(true);
  });
});
