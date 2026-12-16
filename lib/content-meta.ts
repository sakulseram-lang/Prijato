// Veřejná (lehká) část obsahu: moduly, názvy a počty kroků lekcí. Smí do prohlížeče.
// Texty lekcí jsou jen na serveru (lib/lessons-server.ts) a vydávají se po kontrole balíčku.
import modules from '@/content/data/modules.json';
import meta from '@/content/data/lesson-meta.json';

export type Module = { num: string; name: string; desc: string; c: string; t: string; les: [string, string][]; test: number };
export type Example = { typ: string; q: string; z: string; s: [string, string][]; r: string };
export type Step = { title: string; heading: string; html: string; examples: Example[] };
export type Lesson = { name: string; steps: Step[] };
/** Jen název, počet kroků, názvy kroků (bez textu) a počet vyřešených příkladů: dost na ukázku zamčené lekce, ne na výklad. */
export type LessonMeta = { name: string; n: number; titles: string[]; ex: number };

export const MATH_MODULES = modules.math as Module[];
export const CZECH_MODULES = modules.czech as Module[];
/** Matematika: id lekce → název a počet kroků (texty kroků tu nejsou). */
export const LESSON_META = meta.math as Record<string, LessonMeta>;
/** Čeština: id lekce (bez předpony c) → název a počet kroků. */
export const CZ_META = meta.cz as Record<string, LessonMeta>;
export const LESSON_IDS_ALL = Object.keys(LESSON_META);

export const moduleOf = (id: string) => MATH_MODULES.find((m) => m.les.some(([x]) => x === id));

import testMeta from '@/content/data/test-meta.json';
/** Úloha testu bez zadání a odpovědí: jen to, co klient potřebuje na statistiky a rozbory. */
export type MetaTask = { id: string; pts: number; type: 'num' | 'expr' | 'txt' | 'xy' | 'self' | 'yn' | 'mc'; topic: string; les: string; tx?: number };
export type TestMeta = { key: string; num: string | null; name: string; full: string; col: string; min: number; note: string; fixed: boolean; tasks: MetaTask[] };
export const TEST_META = testMeta as unknown as Record<string, TestMeta>;
export const NANECISTO_KEYS = Object.keys(TEST_META).filter((k) => k.startsWith('nanecisto-'));
/** Modul češtiny → klíč jeho testu. */
export const CZ_MODULE_TEST: Record<string, string> = { '1': 'cj1', '2': 'cj2', '3': 'cj3', '4': 'cj4', '5': 'cj5', '6': 'cj6' };
