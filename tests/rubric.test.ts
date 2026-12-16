import { describe, expect, it } from 'vitest';
import tests from '../content/data/tests.json';
import gen from '../content/data/tests-gen.json';
import { parseRubric, rubricFor } from '../lib/engine/rubric';
import type { TestDef } from '../lib/engine/grade';

describe('bodování konstrukcí', () => {
  it('každá konstrukční úloha má popsaný každý počet bodů od max do 0', () => {
    let n = 0;
    for (const d of [...Object.values(tests), ...Object.values(gen)] as unknown as TestDef[])
      for (const q of d.tasks.filter((x) => x.type === 'self')) {
        n++;
        const r = rubricFor(q);
        expect(r.map((x) => x.pts), `${d.key} ${q.id}`).toEqual(Array.from({ length: q.pts + 1 }, (_, k) => q.pts - k));
        expect(r.every((x) => x.text.length > 3), `${d.key} ${q.id} text`).toBe(true);
        expect(q.exp, `${d.key} ${q.id} řešení`).toBeTruthy();
      }
    expect(n).toBeGreaterThan(20);
  });
  it('rozebere řádek', () => {
    expect(parseRubric('Správně: x. 2 b = vše správně; 1 b = drobná chyba; 0 b = jinak.')).toEqual([{ pts: 2, text: 'vše správně' }, { pts: 1, text: 'drobná chyba' }, { pts: 0, text: 'jinak' }]);
  });
});
