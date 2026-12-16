// Vygeneruje content/data/test-meta.json: jen to, co smí do prohlížeče (názvy, počty bodů, témata). Žádné zadání ani odpovědi.
// Spuštění: npx vite-node scripts/gen-test-meta.ts
import fs from 'node:fs';
import tests from '../content/data/tests.json';
import gen from '../content/data/tests-gen.json';
import { CZ_TESTS } from '../content/czech/tests';
import { CJ_JPZ } from '../content/czech/jpz/all';

type Src = { key: string; num: string | null; name: string; full: string; col: string; min: number; note: string; fixed: boolean; tasks: { id: string; pts: number; type: string; topic: string; les: string; tx?: number }[] };
const meta: Record<string, unknown> = {};
for (const t of [...Object.values(tests), ...Object.values(gen), ...Object.values(CZ_TESTS), ...Object.values(CJ_JPZ)] as unknown as Src[]) {
  meta[t.key] = { key: t.key, num: t.num, name: t.name, full: t.full, col: t.col, min: t.min, note: t.note, fixed: t.fixed,
    tasks: t.tasks.map(({ id, pts, type, topic, les, tx }) => ({ id, pts, type, topic, les, ...(tx != null ? { tx } : {}) })) };
}
fs.writeFileSync(new URL('../content/data/test-meta.json', import.meta.url), JSON.stringify(meta));
console.log('testů:', Object.keys(meta).length, Object.keys(meta).join(' '));
