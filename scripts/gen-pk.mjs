// Vygeneruje lib/client/pk-html.js z prototypu (Můj pokrok: grafy a karty). Spuštění: node scripts/gen-pk.mjs
import fs from 'node:fs';
const L = fs.readFileSync('docs/prototyp.html', 'utf8').split('\n');
const pick = (a, b) => L.slice(a - 1, b).join('\n'); // čísla řádků jsou 1-based, včetně
const find = (re, from = 0) => { for (let i = from; i < L.length; i++) if (re.test(L[i])) return i + 1; throw new Error('nenalezeno ' + re); };
const gb0 = find(/^const bodu100/), gb1 = find(/^function vCil/) - 1;
const code = [
  pick(find(/^const PKC =/), find(/^const dfm2 =/)),
  pick(find(/^function pkDemo/), find(/^function pkData/) - 1),
  pick(find(/^const pkSkill/), find(/^const PK_FREE/) - 1),
  pick(gb0, gb1),
].join('\n');
// Statistika testů nanečisto: z matematického pkMath uděláme parametrizované pkTest(D, C), aby stejné karty šly i pro češtinu.
const rep = (txt, a, b) => { if (!txt.includes(a)) throw new Error('nenalezeno: ' + a); return txt.split(a).join(b); };
let code2 = code;
[
  ['function pkMath(D) {', 'function pkTest(D, C) {'],
  ["pkEmpty('Zatím nemáš napsaný žádný test z matiky.', 'Napiš vstupní test zdarma a tady uvidíš, jak se zlepšuješ, kde ztrácíš body a jak stíháš čas.', '#testy', 'Na testy →')", "pkEmpty(C.empty1, C.empty2, C.href, 'Na testy →')"],
  ['Body z matiky v každém testu', 'Body z ${C.subj} v každém testu'],
  ["label: 'Body z matiky v jednotlivých testech'", "label: 'Body z ${C.subj} v jednotlivých testech'"],
  ['Úlohy 1–16 v každém testu', 'Úlohy 1–${C.nTasks} v každém testu'],
  ['${heatmap(A)}', '${heatmap(A, C.nTasks)}'],
  ["kpi(avgMin + ' min', 'průměrně z 70')", "kpi(avgMin + ' min', 'průměrně z ' + C.min)"],
  ['čára = 70 min', 'čára = ${C.min} min'],
  ['max: 75, mark: 70, col: a.secs >= 4195', 'max: C.min + 5, mark: C.min, col: a.secs >= C.min * 60 - 5'],
  ['{ max: 75 }', '{ max: C.min + 5 }'],
  ['TXof2(a.key, r.id)', 'TXof2(a.key, r.id, C.tx)'],
  ['function heatmap(A) {', 'function heatmap(A, N = 16) {'],
  ['[...Array(16)].map((_, i) => String(i + 1))', '[...Array(N)].map((_, i) => String(i + 1))'],
  ['H = 30 + 16 * 24', 'H = 30 + N * 24'],
  ['return (t && t.tx) || 84; };', 'return (t && t.tx) || d || 84; };'],
  ['const TXof2 = (k, id) =>', 'const TXof2 = (k, id, d) =>'],
  ["${C.length ? '' : '<p class=\"small muted\" style=\"margin:0\">Testy z češtiny připravujeme. Do té doby je v součtu jen matika (otazník místo češtiny).</p>'}", "${C.length ? '' : '<p class=\"small muted\" style=\"margin:0\">Zatím jsi nenapsal žádný test z češtiny. Do té doby je v součtu jen matika (otazník místo češtiny).</p>'}"],
  ["'<p class=\"muted\" style=\"margin:0\">Až přibude čeština, půjde v Testech nanečisto napsat oba testy najednou. Tady pak uvidíš graf jejich celkových bodů ze 100.</p>'", "'<p class=\"muted\" style=\"margin:0\">Souhrnný test je matematika a čeština za sebou. Až ho napíšeš, uvidíš tady graf celkových bodů ze 100.</p>'"],
  ['return { pkMath, pkCzTests, pkSouhrn, pkBoth', 'return { pkMath, pkCzTests, pkSouhrn, pkBoth'],
].forEach(([a, b]) => { if (a.startsWith('return {')) return; code2 = rep(code2, a, b); });
code2 += `
PKINFO['průměrně z 60'] = [PKINFO['průměrně z 70'][0], PKINFO['průměrně z 70'][1].map((t) => t.replace(/70/g, '60'))];
const PKM = { subj: 'matiky', empty1: 'Zatím nemáš napsaný žádný test z matiky.', empty2: 'Napiš vstupní test zdarma a tady uvidíš, jak se zlepšuješ, kde ztrácíš body a jak stíháš čas.', href: '#testy', nTasks: 16, min: 70, tx: 84 };
const PKCZ = { subj: 'češtiny', empty1: 'Zatím nemáš napsaný žádný test z češtiny.', empty2: 'Napiš test nanečisto z češtiny a tady uvidíš, jak se zlepšuješ, kde ztrácíš body a jak stíháš čas.', href: '#testy', nTasks: 30, min: 60, tx: 120 };
const pkMath = (D) => pkTest(D, PKM), pkCzTests = (D) => pkTest(D, PKCZ);`;
code2 += '\n' + fs.readFileSync('scripts/pk-souhrn.js', 'utf8');
const out = `// GENEROVÁNO scripts/gen-pk.mjs z docs/prototyp.html. Needituj ručně.
/* eslint-disable */
export function makePk(env) {
  const { dayNo, goalOf, goalTarget, areaOf, lessonName, SKILL_IDS, mss, esc, LV3, lesInfo, TESTS, PK } = env;
${code2}
  return { pkMath, pkCzTests, pkSouhrn, pkBoth, pkDaily, pkCJ, pkCJDaily, pkEmpty, pkDemo };
}
`;
fs.writeFileSync('lib/client/pk-html.js', out);
console.log('ok', out.length);
