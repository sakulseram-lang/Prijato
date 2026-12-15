import { describe, expect, it } from 'vitest';
import tests from '../content/data/tests.json';
import gen from '../content/data/tests-gen.json';
import { gradeTask, type TestDef, type TestTask, type Answers } from '../lib/engine/grade';
import { CZ_TESTS } from '../content/czech/tests';

// Datový test: ke každé úloze ve všech testech dosadí správnou odpověď (odvozenou z dat) a čeká plné body.
const ALL: TestDef[] = [...Object.values(tests), ...Object.values(gen)] as unknown as TestDef[];
const CZ = Object.values(CZ_TESTS as unknown as Record<string, TestDef>);

/** Správná odpověď tak, jak ji zadá žák (čísla s desetinnou čárkou). */
function right(q: TestTask): Answers {
  switch (q.type) {
    case 'num': return { [q.id]: String(q.a).replace('.', ',') };
    case 'expr': return { [q.id]: q.ex };
    case 'txt': return { [q.id]: q.acc?.[0] };
    case 'xy': return { [q.id + '|x']: String(q.x), [q.id + '|y']: String(q.y) };
    case 'self': return { [q.id]: String(q.pts) };
    case 'yn': return { [q.id]: String(q.a) };
    default: return { [q.id]: String(q.c) };
  }
}

describe.each([['matematika', ALL], ['čeština', CZ]] as const)('každá úloha: %s', (_n, defs) => {
  it('správná odpověď = plné body, bez odpovědi = 0 (kromě sebehodnocení)', () => {
    let n = 0;
    for (const d of defs) for (const q of d.tasks) {
      n++;
      expect(gradeTask(q, right(q)).got, `${d.key} ${q.id} (${q.type}) správně`).toBe(q.pts);
      expect(gradeTask(q, {}).got, `${d.key} ${q.id} bez odpovědi`).toBe(0);
    }
    expect(n).toBeGreaterThan(20);
  });
});

describe('typy úloh', () => {
  it('v datech jsou jen typy, které umíme hodnotit', () => {
    const ok = new Set(['num', 'expr', 'txt', 'xy', 'self', 'yn', 'mc']);
    for (const d of [...ALL, ...CZ]) for (const q of d.tasks) expect(ok.has(q.type), `${d.key} ${q.id}`).toBe(true);
  });
});
