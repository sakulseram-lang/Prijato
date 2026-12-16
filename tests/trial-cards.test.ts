import { describe, expect, it } from 'vitest';
import cards from '../content/data/cards.json';
import { trialCards, type RawCard } from '../lib/engine/deck';

const C = cards as unknown as Record<string, RawCard[]>;
describe('zkušební kartičky', () => {
  const t = trialCards(C, 12);
  it('je jich 12 a jsou z různých modulů', () => {
    expect(t).toHaveLength(12);
    const mods = new Set(t.map((x) => x.lesson.split('.')[0]));
    expect(mods.size).toBeGreaterThanOrEqual(3);
  });
  it('moduly se střídají: hned po sobě nejdou dvě kartičky ze stejné lekce', () => {
    for (let i = 1; i < t.length; i++) expect(t[i].lesson).not.toBe(t[i - 1].lesson);
  });
  it('jsou stejné při každém volání a bez duplicit', () => {
    expect(trialCards(C, 12).map((x) => x.key)).toEqual(t.map((x) => x.key));
    expect(new Set(t.map((x) => x.key)).size).toBe(12);
  });
});
