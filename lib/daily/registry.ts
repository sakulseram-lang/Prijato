import { generate } from './core';
import { ZADANI_1_1 } from './templates/l1_1';
import { ZADANI_1_2 } from './templates/l1_2';
import { ZADANI_1_3 } from './templates/l1_3';
import { ZADANI_1_4 } from './templates/l1_4';
import { ZADANI_1_5 } from './templates/l1_5';
import { ZADANI_1_6 } from './templates/l1_6';
import { ZADANI_2_1 } from './templates/l2_1';
import { ZADANI_2_2 } from './templates/l2_2';
import { ZADANI_2_3 } from './templates/l2_3';
import { ZADANI_2_4 } from './templates/l2_4';
import { ZADANI_2_5 } from './templates/l2_5';
import { ZADANI_2_6 } from './templates/l2_6';
import { ZADANI_3_1 } from './templates/l3_1';
import { ZADANI_3_2 } from './templates/l3_2';
import { ZADANI_3_3 } from './templates/l3_3';
import { ZADANI_3_4 } from './templates/l3_4';
import { ZADANI_3_5 } from './templates/l3_5';
import { ZADANI_4_1 } from './templates/l4_1';
import { ZADANI_4_2 } from './templates/l4_2';
import { ZADANI_4_3 } from './templates/l4_3';
import { ZADANI_4_4 } from './templates/l4_4';
import { ZADANI_4_5 } from './templates/l4_5';
import { ZADANI_4_6 } from './templates/l4_6';
import { ZADANI_4_7 } from './templates/l4_7';
import { ZADANI_4_8 } from './templates/l4_8';
import type { Hotove, Level, Zadani } from './types';

// Sem přibudou další lekce (1.1, 1.3 …). Dokud lekce není hotová, denní procvičování použije mini-test.
export const ZADANI: Zadani[] = [...ZADANI_1_1, ...ZADANI_1_2, ...ZADANI_1_3, ...ZADANI_1_4, ...ZADANI_1_5, ...ZADANI_1_6, ...ZADANI_2_1, ...ZADANI_2_2, ...ZADANI_2_3, ...ZADANI_2_4, ...ZADANI_2_5, ...ZADANI_2_6, ...ZADANI_3_1, ...ZADANI_3_2, ...ZADANI_3_3, ...ZADANI_3_4, ...ZADANI_3_5, ...ZADANI_4_1, ...ZADANI_4_2, ...ZADANI_4_3, ...ZADANI_4_4, ...ZADANI_4_5, ...ZADANI_4_6, ...ZADANI_4_7, ...ZADANI_4_8];

export const hasDaily = (lekce: string) => ZADANI.some((z) => z.lekce === lekce);
export const byLevel = (lekce: string, u: Level) => ZADANI.filter((z) => z.lekce === lekce && z.uroven === u);

/** Vybere šablonu dané lekce a úrovně a vygeneruje zadání, jehož parametry se v poslední době neobjevily. */
export function vyber(lekce: string, u: Level, rnd: () => number, seen: ReadonlySet<string> = new Set(), avoidId?: string): Hotove | null {
  const all = byLevel(lekce, u);
  if (!all.length) return null;
  for (let k = 0; k < 30; k++) {
    const pool = all.length > 1 && avoidId ? all.filter((z) => z.id !== avoidId) : all;
    const z = pool[Math.floor(rnd() * pool.length)];
    const h = generate(z, Math.floor(rnd() * 2 ** 31));
    if (h && !seen.has(h.key)) return h;
  }
  return null;
}
