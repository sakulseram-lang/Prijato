// Který test je „na řadě“: matematika = další test nanečisto, čeština = další modulový test. Používá hub testů i souhrnný test.
import { NANECISTO_KEYS } from '@/lib/content';
import type { Progress } from '@/lib/client/progress';

export const NAN: [string, string, string][] = [['n1', 'Test nanečisto 1', 'podle 2. řádného termínu 2026'], ['n2', 'Test nanečisto 2', 'podle 1. náhradního termínu 2026'], ['n3', 'Test nanečisto 3', 'podle 2. náhradního termínu 2026'],
  ...NANECISTO_KEYS.map((k, i): [string, string, string] => [k, `Test nanečisto ${i + 4}`, 'nová čísla, stejná stavba'])];
export const CZ_TEST_KEYS = ['cj1', 'cj2', 'cj3', 'cj4', 'cj5', 'cj6'] as const;
const first = (keys: readonly string[], p: Progress) => keys.find((k) => !p.results[k]?.length) ?? keys.slice().sort((a, b) => (p.results[a][0].at || 0) - (p.results[b][0].at || 0))[0];
/** Matematika: první test nanečisto, který ještě nebyl; když byly všechny, ten nejstarší. */
export const nextMathKey = (p: Progress) => first(NAN.map(([k]) => k), p);
/** Čeština: první modulový test, který ještě nebyl; když byly všechny, ten nejstarší. */
export const nextCzKey = (p: Progress) => first(CZ_TEST_KEYS, p);
