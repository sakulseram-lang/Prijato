// Vygeneruje statické stránky (Domů, Ceník, Návod, Info) z funkcí prototypu, aby vzhled seděl přesně.
// Spuštění: node scripts/gen-static-pages.mjs
import fs from 'node:fs';
import { loadPrototype } from './load-prototype.mjs';

const P = loadPrototype();
const out = new URL('../content/generated/', import.meta.url);
fs.mkdirSync(out, { recursive: true });

const route = (h) => {
  const x = h.replace(/^#/, '');
  if (x === 'domu' || x === '') return '/';
  let m;
  if ((m = x.match(/^lekce-(\d+)-(\d+)$/))) return `/lekce/${m[1]}.${m[2]}`;
  if ((m = x.match(/^mini-(\d+)-(\d+)$/))) return `/mini/${m[1]}.${m[2]}`;
  if ((m = x.match(/^karty-(\d+)-(\d+)$/))) return `/karticky/${m[1]}.${m[2]}`;
  if (x === 'test-modulu') return '/test/m1';
  if ((m = x.match(/^test-(.+)$/))) return `/test/${m[1]}`;
  if (x === 'vysledky') return '/vysledky/m1';
  if ((m = x.match(/^vysledky-(.+)$/))) return `/vysledky/${m[1]}`;
  return '/' + x;
};
const fix = (html) => html.replace(/href="(#[^"]*)"/g, (_, h) => `href="${route(h)}"`);
const write = (n, s) => { fs.writeFileSync(new URL(n, out), s); console.log(n.padEnd(18), (s.length / 1024).toFixed(1) + ' kB'); };

// Domů: sekci s krajem vyřízneme a uložíme pro všechny kraje (přepíná se v prohlížeči)
let domu = P.vDomu();
const a = domu.indexOf('<section class="h-sec krj" id="body">');
const b = domu.indexOf('</section>', a) + '</section>'.length;
const krj = {};
for (const k of P.KRJ_ORD) {
  P.S.kraj = k;
  krj[k] = fix(P.krjBox()).replace(/<div class="card krjmail">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, (m) => m); // viz níže: formulář s e-mailem se odstraní ručně
}
P.S.kraj = 'ČR';
// e-mailový formulář „Ať vám nic neuteče“ nic neodesílá, proto ho z webu vynecháme
const stripMail = (h) => h.replace(/<div class="card krjmail">[\s\S]*?(?=<\/div>\s*<\/div>\s*<p class="small muted")/, '');
for (const k of Object.keys(krj)) krj[k] = stripMail(krj[k]);
write('domu.json', JSON.stringify({ pre: fix(domu.slice(0, a)), post: fix(domu.slice(b)), krj }));
write('cenik.json', JSON.stringify({ html: fix(P.vCenik()) }));
write('navod.json', JSON.stringify({ html: fix(P.vNavod()) }));
write('navod-cz.json', JSON.stringify({ html: fix(P.vNavodCz()) }));
write('info-mat.json', JSON.stringify({ html: fix(P.vInfoMat()) }));
write('info-cz.json', JSON.stringify({ html: fix(P.vInfoCz()) }));
