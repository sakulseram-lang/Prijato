import type { Hotove, Rng, Typ, Zadani } from './types';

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
    if (!o || !o.q || !o.sol.length) continue;
    const base = { id: z.id, lekce: z.lekce, uroven: z.uroven, q: o.q.replace(/(^|[\s(])-(?=\d)/g, '$1−'), u: o.u, sol: o.sol, chk: o.chk, img: o.img, key: `${z.id}|${o.q}${o.opts ? '|' + [...o.opts].sort().join(',') : ''}` };
    if (o.ex != null) { if (!o.ex) continue; return { ...base, typ: 'expr', a: 0, frac: false, exact: [0, 1], ex: o.ex, fac: o.fac }; }
    if (o.yn != null) return { ...base, typ: 'yn', a: 0, frac: false, exact: [o.yn ? 1 : 0, 1], yn: o.yn };
    if (o.opts) {
      if (o.opts.length < 3 || new Set(o.opts).size !== o.opts.length || o.ok == null || o.ok < 0 || o.ok >= o.opts.length) continue;
      return { ...base, typ: 'mc', a: 0, frac: false, exact: [0, 1], opts: o.opts, ok: o.ok };
    }
    if (!Number.isInteger(o.n) || !Number.isInteger(o.d) || (o.d as number) <= 0) continue;
    const g = gcd(o.n as number, o.d as number), n = (o.n as number) / g, d = (o.d as number) / g;
    const typ: Typ = z.typ === 'frac' || o.frac ? 'frac' : 'num';
    return { ...base, typ, a: n / d, frac: typ === 'frac' && d > 1, exact: [n, d] };
  }
  return null;
}
