import { describe, it, expect } from 'vitest';
import { recordSkill, getProgress } from '@/lib/client/progress';
import { dayNo } from '@/lib/engine/leitner';

describe('procvičování dopředu', () => {
  it('odpovědi se zapíšou do dnešních statistik, termíny se počítají od dne dopředu', () => {
    const today = dayNo();
    recordSkill('1.1', true, true, undefined, 'ma', today + 1);
    recordSkill('1.1', false, true, undefined, 'ma', today + 1);
    const p = getProgress();
    expect(p.log[today]).toEqual({ n: 2, ok: 1 });
    expect(p.log[today + 1]).toBeUndefined();
    expect(p.skills['1.1'].due).toBeGreaterThan(today); // špatná odpověď: krabička 1, termín den po dni dopředu
    expect(p.streak).toBeUndefined(); // série se nezvýšila
  });
});
