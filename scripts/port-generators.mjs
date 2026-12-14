// Port generátorů mini() z prototypu do TS: kopíruje zdrojový text funkcí a pomocných definic.
// Math.random() se nahrazuje seedovaným rnd(). Výstup: lib/generators/{helpers,mini}.ts
import fs from 'node:fs';
import { loadPrototype } from './load-prototype.mjs';

const P = loadPrototype();
const lines = fs.readFileSync(new URL('../docs/prototyp.html', import.meta.url), 'utf8').split('\n');
const s0 = lines.findIndex((l) => l.startsWith('<script>')) + 1;
const defs = {};
let cur = null;
for (let i = s0; i < lines.length; i++) {
  const l = lines[i];
  const m = l.match(/^(?:const|let|function)\s+([A-Za-z_$][\w$]*)/);
  if (m) { cur = { name: m[1], start: i, end: i, first: l }; defs[m[1]] = cur; }
  else if (cur && /^(document|\$app|window|\/\*|\/\/|S\.|if |try|\{|<)/.test(l)) cur = null;
  else if (cur) cur.end = i;
}
const text = (d) => lines.slice(d.start, d.end + 1).join('\n');
const ids = (src) => new Set(src.match(/[A-Za-z_$][\w$]*/g) || []);
// stavové / nepřenositelné definice (UI, localStorage, časovače) – ve generátorech je nechceme
const EXCLUDE = new Set(['S', 'mt', 'left', 'v2', 'm2', 'dn', 'toLocaleString', 'Q']);

const NEED = (roots) => {
  const need = new Set(), q = [];
  for (const src of roots) for (const n of ids(src)) if (defs[n] && !EXCLUDE.has(n) && !need.has(n)) { need.add(n); q.push(n); }
  while (q.length) { const n = q.pop(); for (const m of ids(text(defs[n]))) if (defs[m] && !EXCLUDE.has(m) && !need.has(m)) { need.add(m); q.push(m); } }
  return [...need].sort((a, b) => defs[a].start - defs[b].start);
};

const fix = (s) => s.replace(/Math\.random\(\)/g, 'rnd()');
const minis = Object.entries(P.L2).map(([id, l]) => [id, String(l.mini)]);
const names = NEED(minis.map(([, s]) => s));

let helpers = `// @ts-nocheck\n// AUTOMATICKY VYGENEROVÁNO scripts/port-generators.mjs z docs/prototyp.html. Neupravuj ručně.\n// Pomocné funkce generátorů úloh (zlomky, HTML výpisy, obrázky). Náhoda je seedovaná (rnd).\nimport { rnd } from './rng';\n\n`;
for (const n of names) helpers += fix(text(defs[n])).replace(/^(const|let|function)\s/, 'export $1 ') + '\n';
fs.writeFileSync(new URL('../lib/generators/helpers.ts', import.meta.url), helpers);

// vedlejší názvy z vícenásobných deklarací (const GS = ..., GF = ...)
const extra = [];
for (const n of names) for (const m of text(defs[n]).matchAll(/^const [^;]*?,\s*([A-Z]\w*)\s*=/gm)) extra.push(m[1]);
const allNames = [...new Set([...names, ...extra])];


let mini = `// @ts-nocheck\n// AUTOMATICKY VYGENEROVÁNO scripts/port-generators.mjs z docs/prototyp.html. Neupravuj ručně.\n// Generátory mini-testu (6 úloh s novými čísly) pro každou lekci.\nimport { rnd } from './rng';\nimport { ${allNames.join(', ')} } from './helpers';\n\nexport type MiniTask = { q: string; a: number; why: string; sol: string; disp?: string; frac?: boolean; ex?: string; fac?: boolean; u?: string; img?: string };\n\nexport const MINI: Record<string, () => MiniTask[]> = {\n`;
for (const [id, src] of minis) mini += `  '${id}': ${fix(src)},\n`;
mini += '};\n';
fs.writeFileSync(new URL('../lib/generators/mini.ts', import.meta.url), mini);
console.log('helpers:', names.length, 'definic;', 'mini:', minis.length, 'generátorů');
