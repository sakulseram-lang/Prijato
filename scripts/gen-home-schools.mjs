// Vytáhne z content/generated/domu.json (bloky krajů z prototypu) čísla pro graf škol na úvodní stránce.
// Spuštění: node scripts/gen-home-schools.mjs  → content/generated/domu-skoly.json
// od–do = rozpětí průměrů přijatých u většiny oborů (10. až 90. percentil), topBody = nejvyšší průměr v kraji a typu školy.
import { readFileSync, writeFileSync } from 'node:fs';

const d = JSON.parse(readFileSync(new URL('../content/generated/domu.json', import.meta.url), 'utf8'));
const NAMES = { 'ČR': 'celá ČR', 'Hlavní město Praha': 'Praha', 'Kraj Vysočina': 'Vysočina' };
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const OVERRIDE = {
  'SKOLAEUPRAHA': 'SOŠ pro administrativu Evropské unie',
  'PORG - gymnázium, ZŠ a MŠ, o.p.s.': 'PORG – gymnázium',
  'Gymnázium, Pardubice, Mozartova 449': 'Gymnázium Mozartova, Pardubice',
  'CÍRKEVNÍ GYMNÁZIUM NĚMECKÉHO ŘÁDU': 'Církevní gymnázium Německého řádu',
  'Cyrilometodějské gymnázium, SPedŠ a MŠ Brno': 'Cyrilometodějské gymnázium, Brno',
  'SOŠ veter.,mech.a zahr. a JŠ s práv. SJZ': 'SOŠ veterinární, mechanizační a zahradnická',
  'VOŠ ekon., soc. a zdrav., OA, SPgŠ a SZŠ': 'OA, SPgŠ a SZŠ',
  'OA, VOŠZ a SZŠ, SOŠS a JŠ s právem SJZ': 'OA a SZŠ',
  'Škola ekonomiky a CR, soukr. SOŠ s.r.o.': 'Škola ekonomiky a cestovního ruchu',
  'VOŠ mez.obch.a OA,příspěvková organizace': 'Obchodní akademie',
  'OA, VOŠ cest.ruchu a Jaz.škola s pr. SJZ': 'Obchodní akademie',
  'Vyšší polic.škola a Střed.polic.škola MV': 'Střední policejní škola MV',
  'SZdŠ a VOŠ zdr. E. Pöttinga a JŠ s PSJZ': 'SZŠ E. Pöttinga',
  'G a SOŠ pedag.,příspěvková organizace': 'Gymnázium a SOŠ pedagogická',
  'Obch.akademie T.Bati a VOŠ ekonomická': 'Obchodní akademie T. Bati',
  'SZdŠ, příspěvková organizace': 'SZŠ',
  'ISŠ, příspěvková organizace': 'Integrovaná střední škola',
  'SUPŠ sklářská, příspěvková organizace': 'SUPŠ sklářská',
  'Střední škola - COP technické': 'Střední škola – COP technické',
  'ŠKODA AUTO a.s., SOU strojírenské, o.z.': 'SOU strojírenské ŠKODA AUTO',
  'SPŠ, SOŠ a G, Praha 2, Podskalská 10': 'SPŠ, SOŠ a gymnázium Podskalská, Praha',
};
function cleanSchool(name) {
  let s = name.trim();
  // název + obec: „X, Praha“ → obec zůstane za poslední čárkou
  const i = s.lastIndexOf(', ');
  let base = i > 0 ? s.slice(0, i) : s, obec = i > 0 ? s.slice(i + 2) : '';
  if (OVERRIDE[s]) return OVERRIDE[s];
  if (OVERRIDE[base]) base = OVERRIDE[base];
  base = base
    .replace(/,?\s*příspěvková organizace|,?\s*přísp\. org\./g, '')
    .replace(/,?\s*s\.r\.o\.?|,?\s*o\.p\.s\.|,?\s*a\.s\./g, '')
    .replace(/,?\s*(a\s+)?(JŠ|Jaz\.\s?škola|jazyková škola)\s+s\s+(právem|pr\.|práv\.|PSJZ)[^,]*/gi, '')
    .replace(/Střední\s+zdrav(?:ot)?\.\s*škola/g, 'Střední zdravotnická škola')
    .replace(/^VOŠ zdravotnická a Střední zdravotnická škola$/, 'Střední zdravotnická škola')
    .replace(/^Střední zdravotnická škola a VOŠ zdravotnická$/, 'Střední zdravotnická škola')
    .replace(/VOŠ zdrav\.(?=,|$)/g, 'VOŠ zdravotnická')
    .replace(/SZdŠ/g, 'SZŠ').replace(/^OA$/, 'Obchodní akademie')
    .replace(/Střední pedagog\. škola/g, 'Střední pedagogická škola')
    .replace(/^Střední zdravotnická škola a VOŠ zdravotnická$/, 'Střední zdravotnická škola')
    .replace(/\s*-\s+/g, ' – ')
    .replace(/,\s*,/g, ',').replace(/\s+/g, ' ').trim();
  obec = obec.replace(/\s*-\s*/g, '-').replace(/^Praha-Ruzyně$/, 'Praha');
  if (!obec || base.includes(obec) || /^(Praha \d+|Podskalská)/.test(obec)) return base;
  return `${base}, ${obec}`;
}

// Obor s nejvyšším průměrem dohledáme v databázi škol (např. u lycea je v čele zdravotnická škola, protože má Zdravotnické lyceum).
const { SDB } = JSON.parse(readFileSync(new URL('../content/data/schools.json', import.meta.url), 'utf8'));
const findObor = (top, body) => {
  const hits = SDB.o.filter((o) => o[4] === body && (() => { const [n, obec] = SDB.s[o[0]]; return top === n || top === `${n}, ${obec}` || top.startsWith(`${n}, `); })());
  const names = [...new Set(hits.map((o) => o[1]))];
  return names.length === 1 ? names[0] : '';
};
const out = [];
for (const [key, html] of Object.entries(d.krj)) {
  const rows = [];
  const re = /<div class="krjr"><div class="krjl">[\s\S]*?<b>([^<]+)<\/b><span>([^<]*)<\/span>[\s\S]*?<i class="rng" style="left:(\d+)%;width:(\d+)%"><\/i><i class="avg" style="left:(\d+)%"><\/i>[\s\S]*?<div class="krjtop">nejvíc: ([\s\S]*?) <b>(\d+) b<\/b> · (\d+) obor/g;
  for (const m of html.matchAll(re)) rows.push({ typ: m[1], pozn: m[2], od: +m[3], do: +m[3] + +m[4], prumer: +m[5], top: cleanSchool(strip(m[6])), topObor: findObor(strip(m[6]), +m[7]), topBody: +m[7], oboru: +m[8] });
  if (rows.length < 5) throw new Error(`Kraj ${key}: našlo se jen ${rows.length} řádků`);
  out.push({ key, name: NAMES[key] ?? `${key} kraj`, rows });
}
writeFileSync(new URL('../content/generated/domu-skoly.json', import.meta.url), JSON.stringify(out));
console.log(out.length, 'krajů,', out[0].rows.map((r) => `${r.typ} ${r.prumer}`).join(', '));
