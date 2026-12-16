import { describe, it, expect } from 'vitest';
// @ts-expect-error JS modul bez typů
import { loadPrototype } from '../scripts/load-prototype.mjs';
import { dayNo, updateSkill, newSkill, dailyPlan, touchStreak, streakLength, INTERVALS } from '../lib/engine/leitner';

const ids = ['1.1', '1.2', '1.3', '2.1', '3.1'];

describe('dayNo', () => {
  it('používá pražské datum, ne UTC', () => {
    // 23:30 UTC v prosinci = 00:30 následujícího dne v Praze
    expect(dayNo(new Date('2026-12-14T23:30:00Z'))).toBe(dayNo(new Date('2026-12-15T10:00:00Z')));
    expect(dayNo(new Date('2026-12-14T10:00:00Z'))).toBe(dayNo(new Date('2026-12-14T00:10:00Z')) );
  });
});

describe('updateSkill', () => {
  it('správně posune krabičku a termín, špatně vrátí na 1', () => {
    let s = newSkill(100);
    s = updateSkill(s, true, 100); expect(s).toEqual({ box: 1, due: 100 + INTERVALS[1], seen: 1, ok: 1 });
    s = updateSkill(s, true, 101); expect(s.box).toBe(2);
    for (let i = 0; i < 6; i++) s = updateSkill(s, true, 102);
    expect(s.box).toBe(5);
    s = updateSkill(s, false, 103); expect(s.box).toBe(1); expect(s.ok).toBeLessThan(s.seen);
  });
});

describe('dailyPlan', () => {
  it('nový žák: samá nová témata, nejvýše 8', () => {
    const p = dailyPlan(ids, {}, {}, 100);
    expect(p.length).toBeGreaterThan(0); expect(p.length).toBeLessThanOrEqual(8);
    expect(p.every((x) => x.why === 'nové')).toBe(true);
  });
  it('slabé splatné téma je první a dvakrát', () => {
    const p = dailyPlan(ids, { '1.2': { box: 1, due: 90, seen: 3, ok: 1 } }, { '1.2': 3 }, 100);
    expect(p[0]).toEqual({ id: '1.2', why: 'nejde ti' }); expect(p[1]).toEqual({ id: '1.2', why: 'nejde ti' });
  });
  it('invariants na náhodných stavech: max 8, jen známé lekce, intervaly jako v prototypu', () => {
    const P = loadPrototype();
    // přímé porovnání s prototypem nejde (čte globální S), proto jen invarianty
    for (let r = 0; r < 200; r++) {
      const sk: Record<string, any> = {}; const steps: Record<string, number> = {};
      for (const id of ids) { if (Math.random() < 0.7) sk[id] = { box: Math.floor(Math.random() * 6), due: 95 + Math.floor(Math.random() * 10), seen: 1 + Math.floor(Math.random() * 5), ok: 1 }; if (Math.random() < 0.5) steps[id] = 2; }
      const p = dailyPlan(ids, sk, steps, 100);
      expect(p.length).toBeLessThanOrEqual(8);
      for (const x of p) expect(ids).toContain(x.id);
    }
    expect(P.INTV).toEqual([...INTERVALS]);
  });
});

describe('série', () => {
  it('navazuje, přeruší se a po dni pauzy stále platí', () => {
    let s = touchStreak(undefined, 10); expect(s.n).toBe(1);
    s = touchStreak(s, 10); expect(s.n).toBe(1);
    s = touchStreak(s, 11); expect(s.n).toBe(2);
    expect(streakLength(s, 12)).toBe(2); expect(streakLength(s, 13)).toBe(0);
    expect(touchStreak(s, 15).n).toBe(1);
  });
});

import { updateLevel, NEW_LEVEL, type LevelState } from '../lib/engine/level';
describe('úroveň zadání (L/S/T)', () => {
  it('3 správné po sobě → o úroveň výš, ale nejdřív po 2 dnech od posledního skoku', () => {
    let s = updateLevel(NEW_LEVEL, true, 100); s = updateLevel(s, true, 100); s = updateLevel(s, true, 100);
    expect(s.lvl).toBe('S');
    s = updateLevel(s, true, 101); s = updateLevel(s, true, 101); s = updateLevel(s, true, 101);
    expect(s.lvl).toBe('S'); // dřív než po 2 dnech se nepovýší
    s = updateLevel(s, true, 102);
    expect(s.lvl).toBe('T');
  });
  it('chyba přeruší řadu správných', () => {
    let s = updateLevel(NEW_LEVEL, true, 100); s = updateLevel(s, true, 100); s = updateLevel(s, false, 100); s = updateLevel(s, true, 100);
    expect(s.lvl).toBe('L');
  });
  it('2 špatné po sobě → o úroveň níž, nejníž L', () => {
    let s: LevelState = { ...NEW_LEVEL, lvl: 'T' };
    s = updateLevel(s, false, 100); expect(s.lvl).toBe('T');
    s = updateLevel(s, false, 100); expect(s.lvl).toBe('S');
    s = updateLevel({ ...NEW_LEVEL }, false, 1); s = updateLevel(s, false, 1); expect(s.lvl).toBe('L');
  });
});

import { dailyPlan8 } from '../lib/engine/daily';
describe('dailyPlan8: vždy přesně 8 příkladů', () => {
  const ids = Array.from({ length: 25 }, (_, i) => `${1 + Math.floor(i / 7)}.${(i % 7) + 1}`);
  const rules = (p: { id: string }[]) => {
    expect(p).toHaveLength(8);
    const c: Record<string, number> = {}; p.forEach((x) => (c[x.id] = (c[x.id] ?? 0) + 1));
    expect(Math.max(...Object.values(c))).toBeLessThanOrEqual(2);
    p.slice(1).forEach((x, k) => expect(x.id).not.toBe(p[k].id));
  };
  it('nový žák', () => rules(dailyPlan8(ids, {}, {}, 100)));
  it('samá slabá témata splatná dnes (box 1 se opakuje)', () => {
    const sk = Object.fromEntries(ids.slice(0, 3).map((id) => [id, { box: 1, due: 90, seen: 4, ok: 1 }]));
    rules(dailyPlan8(ids, sk, {}, 100));
  });
  it('všechno umí', () => rules(dailyPlan8(ids, Object.fromEntries(ids.map((id) => [id, { box: 5, due: 99, seen: 9, ok: 9 }])), {}, 100)));
  it('i s málem lekcí je dávka plná (8)', () => expect(dailyPlan8(['1.1', '1.2'], {}, {}, 100)).toHaveLength(8));
});

import { blocker, isKnown, PREREQ } from '../lib/engine/daily';
describe('dailyPlan8: návaznost lekcí', () => {
  const ids = Object.keys(PREREQ).concat(['1.1', '1.2', '4.7']).filter((x, k, a) => a.indexOf(x) === k);
  const ok = { box: 2, due: 200, seen: 2, ok: 2 };
  it('nový žák: nic, co stojí na neznámém základu', () => {
    const p = dailyPlan8(ids, {}, {}, 100);
    p.forEach((x) => expect(blocker(x.id, {}, new Set(ids))).toBeNull());
  });
  it('rovnice (1.5) až po výrazech (1.4) a zlomcích (1.1); slovní úloha (4.1) až po rovnicích', () => {
    const sk = { '1.1': ok, '1.2': ok }; // umí zlomky a desetinná čísla, výrazy ne
    expect(blocker('4.1', sk, new Set(ids))).toBe('1.4');
    const known = { ...sk, '1.3': ok, '1.4': ok };
    expect(blocker('4.1', known, new Set(ids))).toBe('1.5');
    expect(blocker('4.1', { ...known, '1.5': ok }, new Set(ids))).toBeNull();
  });
  it('slabá slovní úloha se nahradí neznámým základem a řekne, pro kterou lekci', () => {
    const sk = { '4.1': { box: 1, due: 90, seen: 3, ok: 0 } };
    const p = dailyPlan8(ids, sk, {}, 100);
    expect(p.some((x) => x.id === '4.1')).toBe(false);
    expect(p.some((x) => x.for === '4.1')).toBe(true);
  });
  it('isKnown: jedna správná odpověď stačí, chyba ne', () => {
    expect(isKnown({ box: 1, due: 0, seen: 1, ok: 1 })).toBe(true);
    expect(isKnown({ box: 1, due: 0, seen: 1, ok: 0 })).toBe(false);
    expect(isKnown(undefined)).toBe(false);
  });
});

import { avgDifficulty } from '../components/DifficultyStat';
describe('průměrná obtížnost', () => {
  const z = { n: 0, ok: 0 };
  it('2 správné lehké z 8 = mezi 0 a 33 %', () => expect(avgDifficulty({ L: { n: 8, ok: 2 }, S: z, T: z })).toBe(8));
  it('samé správné lehké 33 %, střední 67 %, těžké 100 %', () => {
    expect(avgDifficulty({ L: { n: 8, ok: 8 }, S: z, T: z })).toBe(33);
    expect(avgDifficulty({ L: z, S: { n: 8, ok: 8 }, T: z })).toBe(67);
    expect(avgDifficulty({ L: z, S: z, T: { n: 8, ok: 8 } })).toBe(100);
  });
  it('bez příkladů nic', () => expect(avgDifficulty({ L: z, S: z, T: z })).toBeNull());
});
describe('dailyPlan8: vynechané dny se nesčítají', () => {
  it('po 3 dnech bez procvičování je dávka pořád 8', () => {
    const ids = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6'];
    const sk = Object.fromEntries(ids.map((id) => [id, { box: 1, due: 97, seen: 2, ok: 1 }]));
    expect(dailyPlan8(ids, sk, {}, 100)).toHaveLength(8);
  });
});
