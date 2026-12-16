import { describe, expect, it } from 'vitest';
import { TESTS } from '../lib/content';
import { ANSWER_FIELDS, stripAnswers } from '../lib/engine/grade';
import testsData from '../content/data/tests.json';
import genData from '../content/data/tests-gen.json';
import { CZ_TESTS } from '../content/czech/tests';
import type { TestDef } from '../lib/engine/grade';

// lib/tests-server.ts nejde ve vitestu načíst (server-only), proto stejná data skládáme zde
const TESTS_FULL = { ...(testsData as unknown as Record<string, TestDef>), ...(genData as unknown as Record<string, TestDef>), ...CZ_TESTS } as Record<string, TestDef>;

describe('test pro prohlížeč neobsahuje odpovědi', () => {
  it('stripAnswers odstraní všechna pole s odpovědí', () => {
    for (const t of Object.values(TESTS_FULL)) {
      for (const q of stripAnswers(t).tasks) for (const f of ANSWER_FIELDS) expect(f in q, `${t.name} ${q.id} ${f}`).toBe(false);
    }
  });
  it('metadata testů (TESTS) odpovědi také nemají', () => {
    for (const t of Object.values(TESTS)) for (const q of t.tasks) for (const f of ANSWER_FIELDS) expect(f in q).toBe(false);
  });
});
