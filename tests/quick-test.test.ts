import { describe, expect, it } from 'vitest';
import { QUICK } from '../content/quick-test';
import { isOpenLesson } from '../lib/access-rules';
import { PRODEJ, SITE } from '../lib/site';
import { guaranteeDays } from '../lib/billing';

describe('krátký test bez e-mailu', () => {
  it('má 5 úloh, čtyři různé možnosti a vysvětlení', () => {
    expect(QUICK).toHaveLength(5);
    for (const t of QUICK) {
      expect(new Set(t.opts).size).toBe(4);
      expect(t.opts[t.ok]).toBeDefined();
      expect(t.why.length).toBeGreaterThan(1);
    }
  });
  it('početní úlohy mají správný výsledek', () => {
    expect(5 / 6 - (1 / 2) * (1 / 3)).toBeCloseTo(2 / 3);
    expect(QUICK[0].opts[QUICK[0].ok]).toBe('2/3');
    expect((1200 * 80) / 100).toBe(960);
    expect(QUICK[2].opts[QUICK[2].ok]).toBe('1 200 Kč');
    expect((3 * 8) / 4).toBe(6);
    expect(QUICK[4].opts[QUICK[4].ok]).toBe('za 6 hodin');
  });
});
it('bez e-mailu je otevřená jen lekce 1.1', () => {
  expect(['1.1', '1.2', '2.1', '1.11'].map(isOpenLesson)).toEqual([true, false, false, false]);
});
it('bez IČO se neprodává', () => { if (!SITE.ico) expect(PRODEJ).toBe(false); });
it('garance vrácení peněz je 30 dní na webu i v platbách', () => { expect(SITE.vraceniDni).toBe(30); expect(guaranteeDays()).toBe(30); });
