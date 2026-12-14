import type { Hotove, Rng, Zadani } from './types';

export function makeRng(seed: number): Rng {
  let s = seed >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { int: (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick: (arr) => arr[Math.floor(rnd() * arr.length)] };
}
const gcd = (a: number, b: number): number => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };

/** Vygeneruje zadání ze seedu. Když šablona vrátí null nebo nesmysl, zkusí to znovu (nejvýš 50×). */
export function generate(z: Zadani, seed: number, tries = 50): Hotove | null {
  const r = makeRng(seed);
  for (let k = 0; k < tries; k++) {
    let o;
    try { o = z.gen(r); } catch { o = null; }
    if (!o || !Number.isInteger(o.n) || !Number.isInteger(o.d) || o.d <= 0 || !o.q || !o.sol.length) continue;
    const g = gcd(o.n, o.d), n = o.n / g, d = o.d / g;
    return { id: z.id, lekce: z.lekce, uroven: z.uroven, typ: z.typ, q: o.q, a: n / d, frac: z.typ === 'frac' && d > 1, exact: [n, d], u: o.u, sol: o.sol, chk: o.chk, img: o.img, key: `${z.id}|${o.q}` };
  }
  return null;
}
