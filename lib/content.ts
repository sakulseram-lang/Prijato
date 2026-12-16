// Klientsky bezpečný obsah: názvy, počty a témata. Texty lekcí, zadání a odpovědi testů a banky češtiny jsou jen na serveru
// (lib/lessons-server.ts, lib/tests-server.ts, lib/cz-server.ts) a vydávají se po kontrole balíčku.
import { LESSON_META, CZ_META, TEST_META, NANECISTO_KEYS } from '@/lib/content-meta';
export { MATH_MODULES, CZECH_MODULES, LESSON_META, CZ_META, moduleOf, NANECISTO_KEYS, CZ_MODULE_TEST, type Module, type Lesson, type Step, type Example, type TestMeta, type MetaTask } from '@/lib/content-meta';
export const slug = (id: string) => id; // /lekce/1.2

/** Testy bez zadání a odpovědí (názvy, body, témata). Plné testy: lib/tests-server.ts. */
export const TESTS = TEST_META;
export const isNanecisto = (k: string) => k.startsWith('nanecisto-');
export const TEST_ORDER = ['vstup', 'n1', 'n2', 'n3', 'mg', 'm2', 'm4'] as const;
export const lessonName = (id: string) => LESSON_META[id]?.name ?? (id.startsWith('c') ? CZ_META[id.slice(1)]?.name : undefined) ?? id;

/** Klíče dovedností z češtiny mají předponu c (c1.3), ať se nepletou s čísly lekcí z matiky. */
export const CZ_IDS = Object.keys(CZ_META).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true })).map((k) => 'c' + k);
void NANECISTO_KEYS;
