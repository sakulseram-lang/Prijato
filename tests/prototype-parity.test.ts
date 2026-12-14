import { describe, it, expect } from 'vitest';
// @ts-expect-error JS modul bez typů
import { loadPrototype } from '../scripts/load-prototype.mjs';
import { checkAnswer, formatNum } from '../lib/engine/answers';

const P = loadPrototype();

describe('parita s prototypem: mini() úlohy', () => {
  for (const id of Object.keys(P.L2)) {
    it(`lekce ${id}: správná odpověď projde a shoduje se s chkA z prototypu`, () => {
      for (let round = 0; round < 40; round++) {
        for (const t of P.L2[id].mini()) {
          // jako ansDisp, ale bez zaokrouhlení na 3 místa (chyba prototypu: 0,0036 se zobrazilo jako 0,004)
          const given = t.ex ? t.ex.replace(/\s/g, '') : t.frac ? null : String(t.disp ?? formatNum(t.a));
          if (given == null) continue;
          expect(checkAnswer(t, given), `${id}: ${t.q} → ${given}`).toBe(true);
          // shoda s původní funkcí na zjevně špatné odpovědi
          for (const bad of ['', '0,12345', 'x+99']) {
            expect(checkAnswer(t, bad), `${id} (${bad})`).toBe(!!P.chkA(t, bad));
          }
        }
      }
    });
  }
});
