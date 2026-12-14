import { describe, it, expect } from 'vitest';
import cards from '../content/data/cards.json';
import { buildItems, shuffle, startRound, mark, back, isDone, current, toRepeat, sortLessons, type RawCard } from '../lib/engine/deck';

const ALL = cards as unknown as Record<string, RawCard[]>;
const total = Object.values(ALL).reduce((s, c) => s + c.length, 0);

describe('buildItems', () => {
  it('bere všechny kartičky z KARTY a řadí lekce číselně', () => {
    const it = buildItems(ALL);
    expect(it).toHaveLength(total);
    expect(new Set(it.map((x) => x.key)).size).toBe(total);
    expect(sortLessons(['2.1', '1.10', '1.2'])).toEqual(['1.2', '1.10', '2.1']);
    expect(it[0].lesson).toBe('1.1');
  });
  it('vybere jednu lekci; neznámá dá prázdný balíček', () => {
    expect(buildItems(ALL, '1.2')).toHaveLength(ALL['1.2'].length);
    expect(buildItems(ALL, '9.9')).toEqual([]);
  });
});

describe('shuffle', () => {
  it('zachová prvky a nemění původní pole', () => {
    const a = [1, 2, 3, 4, 5, 6]; const s = shuffle(a, () => 0.3);
    expect([...s].sort()).toEqual(a); expect(a).toEqual([1, 2, 3, 4, 5, 6]);
  });
});

describe('kolo', () => {
  const items = buildItems(ALL, '1.1');
  it('označuje Věděl / Nevěděl a na konci nabídne ty, co nešly', () => {
    let r = startRound(items);
    r = mark(r, true); r = mark(r, false);
    for (let k = 2; k < items.length; k++) r = mark(r, true);
    expect(isDone(r)).toBe(true);
    expect(r.known).toHaveLength(items.length - 1);
    expect(toRepeat(r).map((x) => x.key)).toEqual([items[1].key]);
    expect(mark(r, true)).toBe(r);
  });
  it('krok zpět zruší označení', () => {
    let r = mark(startRound(items), false);
    r = back(r);
    expect(r.i).toBe(0); expect(r.learning).toEqual([]); expect(current(r)?.key).toBe(items[0].key);
    expect(back(r)).toBe(r);
  });
});

describe('obsah kartiček', () => {
  it('používá jen povolené značky (br, span) a žádné cizí jako <br2>', () => {
    const tags = new Set<string>();
    for (const it of buildItems(ALL)) for (const m of `${it.q}${it.a}${it.why}`.matchAll(/<\/?([a-z0-9]+)[^>]*>/gi)) tags.add(m[1].toLowerCase());
    expect([...tags].sort()).toEqual(['br', 'span']);
  });
});
