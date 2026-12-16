import { describe, it, expect } from 'vitest';
import { writeFileSync } from 'node:fs';
import { ZADANI } from '../lib/daily/registry';
import { generate } from '../lib/daily/core';
import { checkAnswer, formatNum } from '../lib/engine/answers';

const RUNS = 200;
const lessons = [...new Set(ZADANI.map((z) => z.lekce))];
describe('denní zadání', () => {
  it('každá hotová lekce má 12 L + 14 S + 14 T a jedinečná ID', () => {
    expect(lessons.length).toBeGreaterThan(0);
    for (const l of lessons) {
      const z = ZADANI.filter((x) => x.lekce === l);
      expect(z.filter((x) => x.uroven === 'L'), `${l} L`).toHaveLength(12);
      expect(z.filter((x) => x.uroven === 'S'), `${l} S`).toHaveLength(14);
      expect(z.filter((x) => x.uroven === 'T'), `${l} T`).toHaveLength(14);
    }
    expect(new Set(ZADANI.map((x) => x.id)).size).toBe(ZADANI.length);
  });

  it('každá šablona: 200× vygenerovat, vlastní odpověď projde kontrolou, stejný seed = stejné zadání', () => {
    const dump: unknown[] = [];
    for (const z of ZADANI) for (let seed = 1; seed <= RUNS; seed++) {
      const h = generate(z, seed);
      expect(h, `${z.id} seed ${seed}: generátor nenašel zadání`).not.toBeNull();
      expect(generate(z, seed)).toEqual(h);
      const w = `${z.id} seed ${seed}: ${h!.q}`;
      if (h!.typ === 'expr') expect(checkAnswer({ ex: h!.ex, fac: h!.fac }, h!.ex!.replace(/\^/g, '^')), w).toBe(true);
      else if (h!.typ === 'yn' || h!.typ === 'mc') expect(h!.sol.length, w).toBeGreaterThan(0);
      else {
        const given = h!.frac ? `${h!.exact[0]}/${h!.exact[1]}` : formatNum(h!.a);
        expect(checkAnswer({ a: h!.a, frac: h!.frac }, given), `${w} → ${given}`).toBe(true);
      }
      dump.push({ id: h!.id, seed, q: h!.q + (h!.opts ? ` [${[...h!.opts].sort().join('|')}]` : ''), typ: h!.typ, chk: h!.chk, n: h!.exact[0], d: h!.exact[1], ex: h!.ex, yn: h!.yn, opts: h!.opts, ok: h!.ok });
    }
    if (process.env.DAILY_DUMP) writeFileSync(process.env.DAILY_DUMP, JSON.stringify(dump));
  });
});
