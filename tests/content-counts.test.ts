import { describe, expect, it } from 'vitest';
import lessons from '../content/data/lessons.json';
import schools from '../content/data/schools.json';
import mods from '../content/data/modules.json';

describe('obsah z prototypu (úkol 2)', () => {
  it('matematika má 25 lekcí ve 4 modulech', () => {
    expect(Object.keys(lessons)).toHaveLength(25);
    expect((mods as { math: unknown[] }).math).toHaveLength(4);
  });
  it('databáze škol: 1 035 škol, 2 477 oborů, každý obor patří existující škole', () => {
    const { s, o, k, t } = schools.SDB as { s: unknown[][]; o: number[][]; k: string[]; t: string[] };
    expect(s).toHaveLength(1035);
    expect(o).toHaveLength(2477);
    for (const x of o) expect(s[x[0]], `obor ${x[1]}`).toBeDefined();
    for (const x of s) expect(k[x[2] as number]).toBeDefined();
    expect(t).toEqual(['GY4', 'LYC', 'SOS', 'SOU']);
  });
});
