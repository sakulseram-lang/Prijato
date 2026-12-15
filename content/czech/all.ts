import { MODUL1 } from './modul1';
import { MODUL2 } from './modul2';
import { MODUL3 } from './modul3';
import { MODUL4 } from './modul4';
import { MODUL5 } from './modul5';
import { MODUL6 } from './modul6';
import type { CzLesson } from './types';

/** Všechny lekce češtiny (výklad + banka úloh). Do prohlížeče se nesmí dostat: importuje to jen lib/cz-server.ts a testy. */
export const CZ_LESSONS: Record<string, CzLesson> = Object.fromEntries([...MODUL1, ...MODUL2, ...MODUL3, ...MODUL4, ...MODUL5, ...MODUL6].map((l) => [l.id, l]));
