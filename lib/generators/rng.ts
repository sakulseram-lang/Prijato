// Seedovaná náhoda (mulberry32). Stejný seed = stejné úlohy, takže rozbor testu jde znovu zobrazit.
let state = (Math.random() * 2 ** 32) >>> 0;

export function setSeed(seed: number): void {
  state = seed >>> 0;
}

export function rnd(): number {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Spustí generátor se zadaným seedem a vrátí výsledek. */
export function withSeed<T>(seed: number, fn: () => T): T {
  const saved = state;
  setSeed(seed);
  try {
    return fn();
  } finally {
    state = saved;
  }
}
