import { describe, expect, it } from 'vitest';
import { SHOWCASE_CZ, SHOWCASE_MA, pickShowcase } from '@/lib/daily/showcase';
import { ZADANI } from '@/lib/daily/registry';
import { generate } from '@/lib/daily/core';
import { CZ_LESSONS } from '@/content/czech/all';

describe('ukázková dávka zdarma', () => {
  it('sada má 30 položek (15 + 15)', () => { expect(SHOWCASE_MA.length).toBe(15); expect(SHOWCASE_CZ.length).toBe(15); });
  it.each(SHOWCASE_MA.map((id) => [id]))('matika %s existuje a jde vygenerovat', (id) => {
    const z = ZADANI.find((x) => x.id === id);
    expect(z).toBeDefined();
    for (let s = 1; s <= 20; s++) expect(generate(z!, s * 7919)).not.toBeNull();
  });
  it.each(SHOWCASE_CZ.map(([l, u]) => [l, u]))('čeština %s má úlohy úrovně %s', (l, u) => {
    expect((CZ_LESSONS[l]?.bank ?? []).filter((q) => q.lvl === u).length).toBeGreaterThan(0);
  });
  it('výběr: 8 různých v původním pořadí', () => {
    const got = pickShowcase(SHOWCASE_MA, 8, () => 0.37);
    expect(new Set(got).size).toBe(8);
    expect(got).toEqual([...got].sort((a, b) => SHOWCASE_MA.indexOf(a) - SHOWCASE_MA.indexOf(b)));
  });
});
