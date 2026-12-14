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
const out = `// GENEROVÁNO scripts/gen-pk.mjs z docs/prototyp.html. Needituj ručně.
/* eslint-disable */
export function makePk(env) {
  const { dayNo, goalOf, goalTarget, areaOf, lessonName, SKILL_IDS, mss, esc, LV3, lesInfo, TESTS, PK } = env;
${code}
  return { pkMath, pkBoth, pkDaily, pkCJ, pkCJDaily, pkEmpty, pkDemo };
}
`;
fs.writeFileSync('lib/client/pk-html.js', out);
console.log('ok', out.length);
