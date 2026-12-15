// Vygeneruje content/data/lesson-meta.json: názvy a počty kroků lekcí. Je veřejné (smí do prohlížeče), texty lekcí ne.
// Spuštění: npx vite-node scripts/gen-lesson-meta.ts
import fs from 'node:fs';
import lessons from '../content/data/lessons.json';
import { MODUL1 } from '../content/czech/modul1';
import { MODUL2 } from '../content/czech/modul2';
import { MODUL3 } from '../content/czech/modul3';
import { MODUL4 } from '../content/czech/modul4';
import { MODUL5 } from '../content/czech/modul5';
import { MODUL6 } from '../content/czech/modul6';

const CZ_LESSONS = Object.fromEntries([...MODUL1, ...MODUL2, ...MODUL3, ...MODUL4, ...MODUL5, ...MODUL6].map((l) => [l.id, l]));

const sorted = (o: Record<string, unknown>) => Object.keys(o).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true }));
const math = Object.fromEntries(sorted(lessons).map((id) => { const l = (lessons as unknown as Record<string, { name: string; steps: { title: string; examples: unknown[] }[] }>)[id]; return [id, { name: l.name, n: l.steps.length, titles: l.steps.map((x) => x.title), ex: l.steps.reduce((a, x) => a + x.examples.length, 0) }]; }));
const cz = Object.fromEntries(sorted(CZ_LESSONS).map((id) => [id, { name: CZ_LESSONS[id].name, n: CZ_LESSONS[id].steps.length, titles: CZ_LESSONS[id].steps.map((x) => x.title), ex: CZ_LESSONS[id].steps.reduce((a, x) => a + x.examples.length, 0) }]));
fs.writeFileSync(new URL('../content/data/lesson-meta.json', import.meta.url), JSON.stringify({ math, cz }, null, 1) + '\n');
console.log('lekce matematika:', Object.keys(math).length, 'čeština:', Object.keys(cz).length);
