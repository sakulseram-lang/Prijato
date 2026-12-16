// Vytáhne z content/generated/domu.json (bloky krajů z prototypu) čísla pro graf škol na úvodní stránce.
// Spuštění: node scripts/gen-home-schools.mjs  → content/generated/domu-skoly.json
import { readFileSync, writeFileSync } from 'node:fs';

const d = JSON.parse(readFileSync(new URL('../content/generated/domu.json', import.meta.url), 'utf8'));
const NAMES = { 'ČR': 'celá ČR', 'Hlavní město Praha': 'Praha', 'Kraj Vysočina': 'Vysočina' };
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const out = [];
for (const [key, html] of Object.entries(d.krj)) {
  const rows = [];
  const re = /<div class="krjr"><div class="krjl">[\s\S]*?<b>([^<]+)<\/b><span>([^<]*)<\/span>[\s\S]*?<i class="rng" style="left:(\d+)%;width:(\d+)%"><\/i><i class="avg" style="left:(\d+)%"><\/i>[\s\S]*?<div class="krjtop">nejvíc: ([\s\S]*?) <b>(\d+) b<\/b> · (\d+) obor/g;
  for (const m of html.matchAll(re)) rows.push({ typ: m[1], pozn: m[2], od: +m[3], do: +m[3] + +m[4], prumer: +m[5], top: strip(m[6]), topBody: +m[7], oboru: +m[8] });
  if (rows.length < 5) throw new Error(`Kraj ${key}: našlo se jen ${rows.length} řádků`);
  out.push({ key, name: NAMES[key] ?? `${key} kraj`, rows });
}
writeFileSync(new URL('../content/generated/domu-skoly.json', import.meta.url), JSON.stringify(out));
console.log(out.length, 'krajů,', out[0].rows.map((r) => `${r.typ} ${r.prumer}`).join(', '));
