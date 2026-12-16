import { describe, it, expect } from 'vitest';
import { dailyPlan8, isWeak } from '../lib/engine/daily';
import { newSkill, updateSkill } from '../lib/engine/leitner';

describe('denní dávka: „nejde ti“ jen po chybě', () => {
  const t = 100;
  const ok = updateSkill(newSkill(t), true, t), bad = updateSkill(newSkill(t), false, t);
  it('správná odpověď není „nejde ti“', () => { expect(isWeak(ok)).toBe(false); expect(isWeak(bad)).toBe(true); });
  it('plán označí správně zodpovězené téma jako opakování', () => {
    const plan = dailyPlan8(['a', 'b'], { a: ok, b: bad }, {}, t + 5, 8, {});
    expect(plan.filter((x) => x.id === 'a').every((x) => x.why === 'opakování')).toBe(true);
    expect(plan.some((x) => x.id === 'b' && x.why === 'nejde ti')).toBe(true);
  });
});
