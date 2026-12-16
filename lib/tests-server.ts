import 'server-only';
// Plné testy se zadáním a správnými odpověďmi. Jen server: klientský import shodí build.
import testsData from '@/content/data/tests.json';
import genData from '@/content/data/tests-gen.json';
import { CZ_TESTS } from '@/content/czech/tests';
import { CJ_JPZ } from '@/content/czech/jpz/all';
import type { TestDef } from '@/lib/engine/grade';

export const TESTS_FULL: Record<string, TestDef> = {
  ...(testsData as unknown as Record<string, TestDef>),
  ...(genData as unknown as Record<string, TestDef>),
  ...CZ_TESTS,
  ...CJ_JPZ,
};
