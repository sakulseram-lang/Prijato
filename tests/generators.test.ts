import { describe, it, expect } from 'vitest';
import { MINI } from '../lib/generators/mini';
import { withSeed } from '../lib/generators/rng';
import { checkAnswer, formatNum } from '../lib/engine/answers';

describe('mini() generátory', () => {
  for (const id of Object.keys(MINI)) {
    it(`lekce ${id}: 6 úloh, vlastní odpověď projde, stejný seed = stejné úlohy`, () => {
      for (let seed = 1; seed <= 200; seed++) {
        const tasks = withSeed(seed, MINI[id]);
        expect(tasks).toHaveLength(6);
        expect(withSeed(seed, MINI[id])).toEqual(tasks);
        for (const t of tasks) {
          expect(typeof t.q).toBe('string');
          expect(t.sol || t.why).toBeTruthy();
          const given = t.ex ? t.ex.replace(/\s/g, '') : t.frac ? null : String(t.disp ?? formatNum(t.a));
          if (given != null) expect(checkAnswer(t, given), `${id} seed ${seed}: ${t.q} → ${given}`).toBe(true);
        }
      }
    });
  }
});
