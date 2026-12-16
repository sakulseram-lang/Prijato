import { describe, expect, it } from 'vitest';
import { pickCz, type CzQ } from '../lib/engine/cz-pick';

const q = (t: string, lvl?: 'L' | 'S' | 'T'): CzQ => ({ q: t, o: ['a', 'b', 'c'], c: 0, why: 'x', ...(lvl ? { lvl } : {}) });
const bank = [q('l1', 'L'), q('l2', 'L'), q('s1', 'S'), q('t1', 'T')];
const r = () => 0;

describe('pickCz: úroveň', () => {
  it('vybere úlohu požadované úrovně a předá ji dál', () => {
    expect(pickCz(bank, 'c1', new Set(), r, 'S')?.q).toBe('s1');
    expect(pickCz(bank, 'c1', new Set(), r, 'T')?.lvl).toBe('T');
  });
  it('když na úrovni nic není, vezme nejbližší', () => {
    const b = [q('l1', 'L'), q('t1', 'T')];
    expect(pickCz(b, 'c1', new Set(), r, 'S')?.q).toBe('l1');
  });
  it('už ukázané přeskočí, i když jsou ze správné úrovně', () => {
    const seen = new Set([pickCz([bank[0]], 'c1', new Set(), r)!.key]);
    expect(pickCz(bank, 'c1', seen, r, 'L')?.q).toBe('l2');
  });
  it('bez úrovní v bance a bez požadavku se chová jako dřív', () => {
    expect(pickCz([q('a'), q('b')], 'c1', new Set(), r)?.lvl).toBeUndefined();
    expect(pickCz([q('a')], 'c1', new Set(), r, 'T')?.q).toBe('a');
  });
});
