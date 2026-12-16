// Pomůcky pro psaní šablon denních zadání (celočíselná aritmetika, zápis čísel a výrazů, tvůrce zadání).
import { dnum, fr } from '../generators/helpers';
import type { Level, Out, Rng, Zadani } from './types';

export const dc = dnum as (k: number, p: number) => string; // celé číslo se zadaným počtem desetinných míst → „12,5“
export { fr };
export const gcd = (a: number, b: number): number => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const nz = (v: number) => (v % 10 === 0 ? v + 1 : v); // bez nuly na konci
export const ch = (v: number, s: number) => (v / 10 ** s).toFixed(s); // desetinný zápis pro Python
export const S3 = (a: string, b: string, c: string) => [a, b, c];
export const num = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('cs-CZ', { maximumFractionDigits: 6 }).replace(/ /g, ' ');
/** 1 den, 2–4 dny, 5+ dní … */
export const pl = (k: number, one: string, few: string, many: string) => `${k} ${k === 1 ? one : k < 5 ? few : many}`;
export const shuffle = <T,>(r: Rng, a: T[]): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = r.int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---- tvůrci výstupu ----
export const N = (q: string, n: number, d: number, sol: string[], chk: string, u?: string): Out => ({ q, n, d, sol, chk, u });
export const F = (q: string, n: number, d: number, sol: string[], chk: string): Out => ({ q, n, d, frac: true, sol, chk });
export const E = (q: string, ex: string, sol: string[], chk: string, fac = false): Out => ({ q, ex, fac, sol, chk });
export const YN = (q: string, yn: boolean, sol: string[], chk: string): Out => ({ q, yn, sol, chk });
/** Výběr z možností: right = správná, wrong = špatné (aspoň 2). Možnosti jsou čísla zapsaná textem. */
export const MC = (r: Rng, q: string, right: string, wrong: string[], sol: string[], chk: string, u?: string): Out | null => {
  const opts = shuffle(r, [right, ...wrong]);
  if (new Set(opts).size !== opts.length) return null;
  return { q, opts, ok: opts.indexOf(right), sol, chk, u };
};

/** Mnohočlen: [[koeficient, "x^2"], …] → zobrazení a zápis pro kontrolu odpovědi. */
export function poly(t: [number, string][]): { s: string; e: string } {
  const ts = t.filter(([c]) => c !== 0);
  if (!ts.length) return { s: '0', e: '0' };
  let s = '', e = '';
  ts.forEach(([c, m], i) => {
    const a = Math.abs(c), co = a === 1 && m ? '' : String(a), sup = m.replace(/\^2/g, '²').replace(/\^3/g, '³');
    s += (i ? (c < 0 ? ' − ' : ' + ') : c < 0 ? '−' : '') + co + sup;
    e += (i ? (c < 0 ? '-' : '+') : c < 0 ? '-' : '') + co + m;
  });
  return { s, e };
}
/** Lineární dvojčlen a·x + b zobrazený hezky (pro závorky). */
export const lin = (a: number, b: number, v = 'x') => poly([[a, v], [b, '']]).s;
export const linE = (a: number, b: number, v = 'x') => poly([[a, v], [b, '']]).e;
export const py = (c: number) => (c < 0 ? `(${c})` : String(c)); // záporné číslo do závorky pro Python výraz

/** Tvůrce lekce: L(), S(), T() přidají šablonu dané úrovně, ID se čísluje samo (1.2-S-07). */
export function lesson(id: string) {
  const list: Zadani[] = [], cnt: Record<Level, number> = { L: 0, S: 0, T: 0 };
  const add = (u: Level) => (gen: (r: Rng) => Out | null, kontext?: string) => { list.push({ id: `${id}-${u}-${String(++cnt[u]).padStart(2, '0')}`, lekce: id, uroven: u, kontext, gen }); };
  return { L: add('L'), S: add('S'), T: add('T'), list };
}
