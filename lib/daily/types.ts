// Denní procvičování: generovaná zadání. Odpověď počítá kód v celých číslech (n/d), ne v plovoucí čárce.
export type Level = 'L' | 'S' | 'T';
export const LEVELS: Level[] = ['L', 'S', 'T'];
export const LEVEL_NAME: Record<Level, string> = { L: 'lehká', S: 'střední', T: 'těžká' };
export const LEVEL_LIMIT: Record<Level, number> = { L: 60, S: 120, T: 180 }; // sekundy na správnou a rychlou odpověď

export type Rng = { int: (a: number, b: number) => number; pick: <T>(arr: readonly T[]) => T };

/** Výstup šablony. n/d = přesná odpověď (zlomek). chk = výraz pro nezávislou kontrolu v Pythonu (Fraction). */
export type Out = { q: string; n: number; d: number; u?: string; sol: string[]; chk: string; img?: string };

export type Zadani = {
  id: string; // "1.2-S-07"
  lekce: string;
  uroven: Level;
  typ: 'num' | 'frac';
  kontext?: string;
  gen: (r: Rng) => Out | null; // null = nevyhovuje, zkusí se znovu
};

/** Hotové zadání s konkrétními čísly. */
export type Hotove = {
  id: string; lekce: string; uroven: Level; typ: 'num' | 'frac';
  q: string; a: number; frac: boolean; exact: [number, number]; u?: string; sol: string[]; chk: string; img?: string;
  key: string; // otisk parametrů (zadání), podle něj se hlídá neopakování
};
