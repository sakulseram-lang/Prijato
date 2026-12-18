// Jednorázová extrakce obsahu z docs/prototyp.html do content/data/*.json
// Spuštění: node scripts/extract-prototype.mjs [--regen-tests] [--regen-marketing]
// Generované sady (tests-gen.json, test m1) vznikají z náhodných čísel. Bez --regen-tests se hotové soubory nepřepisují,
// ať se zadání ani správné odpovědi tiše nemění. Výstup ostatních souborů je při každém spuštění stejný.
import fs from 'node:fs';
import { loadPrototype } from './load-prototype.mjs';

const P = loadPrototype();
const out = new URL('../content/data/', import.meta.url);
fs.mkdirSync(out, { recursive: true });
const write = (name, data) => {
  fs.writeFileSync(new URL(name, out), JSON.stringify(data));
  console.log(name.padEnd(20), (JSON.stringify(data).length / 1024).toFixed(1) + ' kB');
};

write('modules.json', { math: P.MODS, czech: P.CMODS });

// Lekce 2.x–4.x: statické kroky (HTML výkladu + vyřešené příklady). mini() generátory se portují zvlášť.
const lessons = {};
for (const [id, l] of Object.entries(P.L2)) {
  lessons[id] = { name: l.name, steps: l.steps.map((s) => ({ title: s.t, heading: s.h, html: s.body(), examples: s.ex || [] })) };
}
// Lekce 1.1 (zlomky) je v prototypu mimo L2 (LSTEPS + LEX)
if (!lessons['1.1']) {
  lessons['1.1'] = { name: 'Zlomky', steps: P.LSTEPS.map((s, i) => ({ title: s.t, heading: s.h, html: null, examples: P.LEX[i] || [] })), note: 'html=null: výklad lekce 1.1 se vykresluje funkcí vL1 v prototypu, doplnit ručně' };
}
write('lessons.json', lessons);

write('cards.json', P.KARTY);
write('prereq.json', P.PREREQ);
write('schools.json', { SDB: P.SDB, KRJ: P.KRJ });
// marketing.json je od fáze 2 upravený ručně (bez fóra, garance, ceny), proto ho skript nepřepisuje, jen když chybí nebo s --regen-marketing
if (process.argv.includes('--regen-marketing') || !fs.existsSync(new URL('marketing.json', out))) write('marketing.json', { PAINS: P.PAINS, TRAPS: P.TRAPS, FAQ: P.FAQ, FACTS: P.FACTS, PKGS: P.PKGS, PROWS: P.PROWS, PFAQ: P.PFAQ, COMPARE: P.COMPARE, STEPS4: P.STEPS4 });

console.log('lekce:', Object.keys(lessons).join(' '));

fs.writeFileSync(new URL('../app/prototype-injected.css', import.meta.url), '/* Styly, které prototyp vkládal skriptem za běhu (extract-prototype.mjs) */\n' + P.INJECTED_CSS.join('\n'));
console.log('injected css bloků:', P.INJECTED_CSS.length);

// Testy (mg, m2, m4 z modulů; vstup, n1–n3 ve struktuře Cermatu). Obrázky se vyřeší přes cfg.img.
const tests = {};
for (const key of ['vstup', 'n1', 'n2', 'n3', 'mg', 'm2', 'm4']) {
  const c = P.TESTS[key];
  tests[key] = { key, num: c.num ?? null, name: c.name, full: c.full ?? 'Test z modulu ' + c.name, col: c.col ?? '#6D4AFF', min: c.min, note: c.note ?? '', fixed: !!c.fixed,
    tasks: c.T.map((t) => { const { exp, ...r } = t; return { ...r, exp: typeof exp === 'string' ? exp : undefined, img: c.img ? c.img(t) || undefined : t.img }; }) };
}
// Úlohy 16 bez obrázku v prototypu (n2, n3): ilustrace z content/images/test16.mjs
const { TEST16_IMG } = await import('../content/images/test16.mjs');
for (const [key, img] of Object.entries(TEST16_IMG)) tests[key]?.tasks.forEach((t) => { if (/^16(\.|$)/.test(t.id) && !t.img) t.img = img; });
const REGEN_M1 = process.argv.includes('--regen-tests');
const prevM1 = (() => { try { return JSON.parse(fs.readFileSync(new URL('tests.json', out), 'utf8')).m1; } catch { return undefined; } })();
write('tests.json', tests);

// Generované testy nanečisto: prototyp je skládá za běhu z generátorů MG.u1–u16 (náhoda). Předgenerujeme 8 různých sad.
const REGEN = process.argv.includes('--regen-tests');
const genFile = new URL('tests-gen.json', out);
const gen = {};
const cfgN = P.TESTS.nanecisto;
if (!REGEN && fs.existsSync(genFile)) console.log('tests-gen.json     zachováno (použij --regen-tests pro nové sady)');
else for (let k = 1; k <= 8; k++) {
  const T = cfgN.gen();
  gen['nanecisto-' + k] = { key: 'nanecisto-' + k, num: '∞', name: 'Test nanečisto z matiky', full: `Test nanečisto z matiky (sada ${k})`, col: '#6D4AFF', min: 70, note: cfgN.note, fixed: true,
    tasks: T.map((t) => { const { exp, ...r } = t; return { ...r, exp: typeof exp === 'string' ? exp : undefined, img: t.img || undefined }; }) };
}
if (REGEN || !fs.existsSync(genFile)) write('tests-gen.json', gen);

// Test z modulu 1 (Výpočty): prototyp ho skládá za běhu (genModul). Předgenerujeme jednu sadu pod klíčem m1.
{
  const conv = (t) => {
    const base = { id: t.id, pts: t.pts, topic: t.topic, les: t.lesson, q: t.q, exp: typeof t.exp === 'string' ? t.exp : undefined };
    if (t.type === 'mc') return { ...base, type: 'mc', o: t.o, c: t.c };
    if (t.type === 'sys') return { ...base, type: 'xy', x: t.ans[0], y: t.ans[1], disp: `x = ${t.ans[0]}, y = ${t.ans[1]}` };
    const v = t.ans.n / t.ans.d;
    return { ...base, type: 'num', a: v, disp: t.type === 'fr' ? (t.ans.d === 1 ? String(t.ans.n) : `${t.ans.n}/${t.ans.d}`) : undefined };
  };
  const m1 = (!REGEN_M1 && prevM1) ? { m1: prevM1 } : { m1: { key: 'm1', num: '1', name: 'Výpočty', full: 'Test z modulu Výpočty', col: '#6D4AFF', min: 25, note: 'Úlohy 1–5 testu Cermatu, 15 bodů, 25 minut. Bez kalkulačky.', fixed: false, tasks: P.genModul().map(conv) } };
  const cur = JSON.parse(fs.readFileSync(new URL('tests.json', out), 'utf8'));
  write('tests.json', { m1: m1.m1, ...cur });
}
