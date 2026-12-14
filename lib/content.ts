import modules from '@/content/data/modules.json';
import lessons from '@/content/data/lessons.json';

export type Module = { num: string; name: string; desc: string; c: string; t: string; les: [string, string][]; test: number };
export type Example = { typ: string; q: string; z: string; s: [string, string][]; r: string };
export type Step = { title: string; heading: string; html: string; examples: Example[] };
export type Lesson = { name: string; steps: Step[] };

export const MATH_MODULES = modules.math as Module[];
export const CZECH_MODULES = modules.czech as Module[];
export const LESSONS = lessons as unknown as Record<string, Lesson>;

export const moduleOf = (id: string) => MATH_MODULES.find((m) => m.les.some(([x]) => x === id));
export const slug = (id: string) => id; // /lekce/1.2

import testsData from '@/content/data/tests.json';
import type { TestDef } from '@/lib/engine/grade';
import genData from '@/content/data/tests-gen.json';
export const TESTS = { ...(testsData as unknown as Record<string, TestDef>), ...(genData as unknown as Record<string, TestDef>), ...CZ_TESTS };
export const NANECISTO_KEYS = Object.keys(genData);
export const isNanecisto = (k: string) => k.startsWith('nanecisto-');
export const TEST_ORDER = ['vstup', 'n1', 'n2', 'n3', 'mg', 'm2', 'm4'] as const;
export const lessonName = (id: string) => LESSONS[id]?.name ?? (id.startsWith('c') ? CZ_LESSONS[id.slice(1)]?.name : undefined) ?? id;

import { MODUL1 } from '@/content/czech/modul1';
import { MODUL2 } from '@/content/czech/modul2';
import { MODUL3 } from '@/content/czech/modul3';
import { CZ_TESTS } from '@/content/czech/tests';
import type { CzLesson } from '@/content/czech/types';
export const CZ_LESSONS: Record<string, CzLesson> = Object.fromEntries([...MODUL1, ...MODUL2, ...MODUL3].map((l) => [l.id, l]));
/** Klíče dovedností z češtiny mají předponu c (c1.3), ať se nepletou s čísly lekcí z matiky. */
export const CZ_IDS = Object.keys(CZ_LESSONS).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true })).map((k) => 'c' + k);
