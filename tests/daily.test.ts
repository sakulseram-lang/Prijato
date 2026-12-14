import { describe, it, expect } from 'vitest';
import { writeFileSync } from 'node:fs';
import { ZADANI } from '../lib/daily/registry';
import { generate } from '../lib/daily/core';
import { checkAnswer, formatNum } from '../lib/engine/answers';

const RUNS = 200;
describe('denní zadání', () => {
  it('lekce 1.2 má 12 L + 14 S + 14 T a jedinečná ID', () => {
    const z = ZADANI.filter((x) => x.lekce === '1.2');
    expect(z.filter((x) => x.uroven === 'L')).toHaveLength(12);
    expect(z.filter((x) => x.uroven === 'S')).toHaveLength(14);
    expect(z.filter((x) => x.uroven === 'T')).toHaveLength(14);
    expect(new Set(ZADANI.map((x) => x.id)).size).toBe(ZADANI.length);
  });

  it('každá šablona: 200× vygenerovat, vlastní odpověď projde kontrolou, stejný seed = stejné zadání', () => {
    const dump: unknown[] = [];
    for (const z of ZADANI) for (let seed = 1; seed <= RUNS; seed++) {
      const h = generate(z, seed);
      expect(h, `${z.id} seed ${seed}: generátor nenašel zadání`).not.toBeNull();
      expect(generate(z, seed)).toEqual(h);
      const given = h!.frac ? `${h!.exact[0]}/${h!.exact[1]}` : formatNum(h!.a);
      expect(checkAnswer({ a: h!.a, frac: h!.frac }, given), `${z.id} seed ${seed}: ${h!.q} → ${given}`).toBe(true);
      dump.push({ id: h!.id, seed, q: h!.q, n: h!.exact[0], d: h!.exact[1], chk: h!.chk, typ: h!.typ });
    }
    if (process.env.DAILY_DUMP) writeFileSync(process.env.DAILY_DUMP, JSON.stringify(dump));
  });
});
