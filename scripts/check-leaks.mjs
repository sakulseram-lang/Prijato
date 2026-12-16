// Hlídač úniků: po `npm run build` zkontroluje, že se do prohlížeče nedostal placený obsah (výklad lekcí, zadání a odpovědi testů, banky češtiny).
// Spuštění: npm run build && npm run check:leaks
import fs from 'node:fs';
import path from 'node:path';

const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? walk(p) : /\.(js|html)$/.test(f.name) && files.push(p); } })('.next/static');
const blob = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const read = (p) => JSON.parse(fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const plain = (h) => String(h ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const esc = (s) => JSON.stringify(s).slice(1, -1); // jak se text zapíše do JS řetězce
const has = (s) => s.length >= 18 && (blob.includes(s) || blob.includes(esc(s)));

// Generátory mini-testů a denního cvičení jsou algoritmy v klientu (bez klíče k pevným testům) – to je záměr.
const genSrc = ['lib/generators', 'lib/daily'].flatMap((d) => fs.existsSync(d) ? fs.readdirSync(d).filter((f) => /\.tsx?$/.test(f)).map((f) => fs.readFileSync(path.join(d, f), 'utf8')) : []).join('\n');
const found = [];
const probe = (label, texts) => { let n = 0, hit = 0; for (const t of texts) { const s = plain(t).slice(8, 44); if (s.length < 18) continue; n++; if (has(s) && !genSrc.includes(s)) { hit++; found.push(`${label}: „${s}“`); } } return `${label}: ${hit} z ${n} úryvků v klientském JS`; };

const L = read('content/data/lessons.json');
const T = { ...read('content/data/tests.json'), ...read('content/data/tests-gen.json') };
const report = [
  probe('výklad lekcí z matematiky', Object.values(L).flatMap((l) => l.steps.map((s) => s.html))),
  probe('zadání testů z matematiky', Object.values(T).flatMap((t) => t.tasks.map((q) => q.q))),
  probe('postupy řešení testů z matematiky', Object.values(T).flatMap((t) => t.tasks.map((q) => q.exp))),
];
// čeština: úryvky ze zdrojových souborů lekcí a testů (texty v uvozovkách a šablonových řetězcích)
const cz = ['modul1', 'modul2', 'modul3', 'tests'].flatMap((m) => [...fs.readFileSync(new URL(`../content/czech/${m}.ts`, import.meta.url), 'utf8').matchAll(/[`'“]([^`'“”]{30,120})[`'”]/g)].map((x) => x[1]));
report.push(probe('lekce a testy z češtiny', cz.filter((x) => /[ěščřžýáíé]/.test(x) && !/[{}$]|=>|import /.test(x)).slice(0, 400)));

console.log(report.join('\n'));
if (found.length) { console.error('\nÚNIK! Tyto texty jsou v klientském JS (prvních 8):\n' + found.slice(0, 8).join('\n')); process.exit(1); }
console.log('OK: žádný placený obsah v klientském JS.');
