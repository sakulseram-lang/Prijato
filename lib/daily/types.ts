// Denní procvičování: generovaná zadání. Odpověď počítá kód v celých číslech (n/d), ne v plovoucí čárce.
export type Level = 'L' | 'S' | 'T';
export const LEVELS: Level[] = ['L', 'S', 'T'];
export const LEVEL_NAME: Record<Level, string> = { L: 'lehká', S: 'střední', T: 'těžká' };
/** Barvy úrovní: lehká zelená, střední žlutá, těžká červená. [pozadí, text, výplň sloupce] */
export const LEVEL_COLOR: Record<Level, [string, string, string]> = { L: ['#E7F7EC', '#15803D', '#16A34A'], S: ['#FEF3C7', '#A16207', '#EAB308'], T: ['#FDECEC', '#B91C1C', '#DC2626'] };
/** Váha úrovně pro „průměrnou obtížnost“: samé lehké = 33 %, samé střední = 67 %, samé těžké = 100 %. */
export const LEVEL_WEIGHT: Record<Level, number> = { L: 1, S: 2, T: 3 };

export type Rng = { int: (a: number, b: number) => number; pick: <T>(arr: readonly T[]) => T };
export type Typ = 'num' | 'frac' | 'expr' | 'mc' | 'yn';

/**
 * Výstup šablony. Podle toho, co vyplní, je zadání:
 * - číslo / zlomek: n/d (přesná odpověď), frac = zapsat jako zlomek,
 * - výraz: ex (např. "6x^2-5x+1"), fac = musí být rozložený na součin,
 * - ANO/NE: yn,
 * - výběr: opts (čísla jako text) a ok (index správné).
 * chk = výraz pro nezávislou kontrolu v Pythonu (jiný zápis téhož výpočtu).
 */
export type Out = { q: string; sol: string[]; chk: string; u?: string; img?: string; n?: number; d?: number; frac?: boolean; ex?: string; fac?: boolean; yn?: boolean; opts?: string[]; ok?: number };

export type Zadani = {
  id: string; // "1.2-S-07"
  lekce: string;
  uroven: Level;
  typ?: 'num' | 'frac'; // jen u starších šablon; jinak se druh pozná z výstupu
  kontext?: string;
  gen: (r: Rng) => Out | null; // null = nevyhovuje, zkusí se znovu
};

/** Hotové zadání s konkrétními čísly. */
export type Hotove = {
  id: string; lekce: string; uroven: Level; typ: Typ;
  q: string; a: number; frac: boolean; exact: [number, number]; u?: string; sol: string[]; chk: string; img?: string;
  ex?: string; fac?: boolean; yn?: boolean; opts?: string[]; ok?: number;
  key: string; // otisk parametrů (zadání), podle něj se hlídá neopakování
};
