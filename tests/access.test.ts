import { describe, expect, it } from 'vitest';
import { isFreeLesson, paywallOn, PAYWALL_DEFAULT } from '../lib/access-rules';
import meta from '../content/data/lesson-meta.json';
import lessons from '../content/data/lessons.json';

describe('zámky na lekce', () => {
  it('zdarma je jen první lekce každého modulu (X.1)', () => {
    expect(['1.1', '2.1', '3.1', '4.1'].every(isFreeLesson)).toBe(true);
    expect(['1.2', '2.3', '4.8', '1.11'].some(isFreeLesson)).toBe(false);
  });
  it('proměnná PAYWALL má přednost před výchozím stavem', () => {
    expect(paywallOn({})).toBe(PAYWALL_DEFAULT);
    expect(paywallOn({ PAYWALL: '0' })).toBe(false);
    expect(paywallOn({ PAYWALL: '1' })).toBe(true);
  });
});

describe('veřejná metadata lekcí', () => {
  it('odpovídají skutečným lekcím a neobsahují texty', () => {
    const L = lessons as unknown as Record<string, { name: string; steps: unknown[] }>;
    expect(Object.keys(meta.math)).toEqual(Object.keys(L).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true })));
    for (const [id, m] of Object.entries(meta.math)) {
      expect(m.name).toBe(L[id].name);
      expect(m.n).toBe(L[id].steps.length);
      expect(m.titles).toHaveLength(m.n);
      expect(Object.keys(m).sort()).toEqual(['ex', 'n', 'name', 'titles']); // žádný text výkladu
    }
    expect(JSON.stringify(meta).length).toBeLessThan(20000);
  });
});
