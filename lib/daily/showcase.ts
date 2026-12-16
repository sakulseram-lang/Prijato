// Ukázková dávka zdarma: bez balíčku dostane žák jednou 8 příkladů vybraných náhodně z této sady.
// Sada má ukázat, co aplikace umí: chytáky z přijímaček, různé typy úloh a postup krok za krokem.
import type { Level } from './types';

/** Matematika: konkrétní šablony (id z lib/daily/templates). */
export const SHOWCASE_MA = [
  '1.1-T-01', // složený zlomek
  '1.3-T-01', // −5² − (−5)²: chyták s mocninou
  '1.4-T-03', // (x − a)²: vzorec
  '1.5-T-01', // rovnice se závorkami
  '1.6-T-01', // soustava rovnic
  '2.1-T-02', // čtverec: zvětšení obsahu
  '2.2-T-01', // dráha s půlkruhy
  '2.3-T-02', // Pythagorova věta
  '3.1-T-01', // zdražení a zlevnění o stejná procenta: chyták
  '3.2-T-02', // měřítko mapy
  '3.4-T-02', // nepřímá úměrnost
  '4.1-T-01', // věk
  '4.3-T-03', // ředění roztoku
  '4.4-T-01', // pohyb: dohánění
  '4.5-T-02', // společná práce
] as const;

/** Čeština: lekce a úroveň (konkrétní úlohu z banky vybere server). */
export const SHOWCASE_CZ: readonly (readonly [string, Level])[] = [
  ['1.1', 'S'], // i/y v kořenech
  ['1.3', 'T'], // shoda přísudku s podmětem
  ['1.4', 'S'], // s-/z-/vz-
  ['1.7', 'S'], // kolik chyb je ve větě
  ['2.2', 'S'], // vzor podstatného jména
  ['2.5', 'T'], // zájmena
  ['2.7', 'S'], // spisovné tvary
  ['3.3', 'S'], // kolik vět má souvětí
  ['3.4', 'S'], // druhy vedlejších vět
  ['3.6', 'T'], // čárky
  ['4.1', 'S'], // význam slova v kontextu
  ['4.5', 'S'], // frazémy a přísloví
  ['5.2', 'S'], // básnické figury
  ['6.1', 'S'], // co z textu vyplývá
  ['6.3', 'S'], // postoj autora
];

/** Náhodně vybere n položek a vrátí je v původním pořadí (od základů ke slovním úlohám). */
export function pickShowcase<T>(all: readonly T[], n = 8, rnd: () => number = Math.random): T[] {
  const idx = all.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx.slice(0, n).sort((a, b) => a - b).map((i) => all[i]);
}
