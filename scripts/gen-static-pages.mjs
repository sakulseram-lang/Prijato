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
void stripMail; // formulář „Ať vám nic neuteče“ se ponechá: odesílá ho StaticPage přes /api/rodic-email
const MAIL_RE = /<span class="muted">Pošleme vám tento přehled pro [^<]*? a připomeneme termíny: přihlášky, přijímačky, výsledky\.<\/span>/;
for (const k of Object.keys(krj)) {
  if (!MAIL_RE.test(krj[k])) throw new Error('Text e-mailového formuláře nenalezen: ' + k);
  krj[k] = krj[k].replace(MAIL_RE, '<span class="muted">Zadejte svůj e-mail a pošleme vám tuto statistiku a vše, co potřebujete vědět o přijímačkách od Cermatu: termíny, jak se hlásit, jak se počítají body.</span>');
}
write('domu.json', JSON.stringify({ pre: fix(domu.slice(0, a)), post: fix(domu.slice(b)), krj }));
write('cenik.json', JSON.stringify({ html: fix(P.vCenik()) }));
write('navod.json', JSON.stringify({ html: fix(P.vNavod()) }));
write('navod-cz.json', JSON.stringify({ html: fix(P.vNavodCz()) }));
write('info-mat.json', JSON.stringify({ html: fix(P.vInfoMat()) }));
write('info-cz.json', JSON.stringify({ html: fix(P.vInfoCz()) }));

// ---- Doplňky proti prototypu: kartičky na opakování (v prototypu jsou jen u lekcí) ----
// Vloží HTML před/za kotvu, která musí v textu být právě jednou, jinak skript skončí chybou.
const once = (html, anchor) => { const i = html.indexOf(anchor); if (i < 0 || html.indexOf(anchor, i + 1) >= 0) throw new Error('Kotva není jednoznačná: ' + anchor.slice(0, 60)); return i; };
const before = (html, anchor, add) => { const i = once(html, anchor); return html.slice(0, i) + add + html.slice(i); };
const swap = (html, anchor, to) => { const i = once(html, anchor); return html.slice(0, i) + to + html.slice(i + anchor.length); };
const liBefore = (html, marker, add) => { const i = once(html, marker); const li = html.lastIndexOf('<li', i); return html.slice(0, li) + add + html.slice(li); };
const tick = (c, sz = 22) => `<svg width="${sz}" height="${sz}" viewBox="0 0 26 26" aria-hidden="true" style="flex:none"><circle cx="13" cy="13" r="13" fill="${c}"/><path d="M7.5 13.5 L11.5 17.5 L19 9" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Ukázková kartička na Domů je z opravdových dat (první kartička lekce 1.1).
const KARTY_DATA = JSON.parse(fs.readFileSync(new URL('../content/data/cards.json', import.meta.url), 'utf8'));
const [kq, , kb] = KARTY_DATA['2.1'].find((c) => c[0].includes('lichoběžník'));
const TRAP = '<svg viewBox="0 0 160 74" width="170" height="79" role="img" aria-label="Lichoběžník se stranami a, c a výškou v" style="display:block;margin:0 auto 8px"><polygon points="30,60 140,60 112,12 52,12" fill="var(--blueT)" stroke="var(--blueD)" stroke-width="2.4" stroke-linejoin="round"/><line x1="112" y1="12" x2="112" y2="60" stroke="var(--blueD)" stroke-width="1.6" stroke-dasharray="4 3"/><text x="86" y="72" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">a</text><text x="82" y="8" font-size="15" font-weight="700" text-anchor="middle" fill="currentColor">c</text><text x="120" y="40" font-size="15" font-weight="700" fill="currentColor">v</text></svg>';
const kartySection = `<section class="h-sec" id="karticky">
    <h2>Kartičky na opakování k lekcím</h2>
    <p class="sub">Vzorce a pravidla na jedné kartičce. Otoč ji, řekni odpověď a označ, jestli jsi ji věděl.</p>
    <div class="kpr">
      <div class="kpr-txt">
        <ul class="plist"><li>${tick('#16A34A')}<span><b>Otázka na přední straně,</b> odpověď a vysvětlení po otočení.</span></li><li>${tick('#16A34A')}<span><b>Věděl jsem, nevěděl jsem.</b> Co nešlo, se vrátí a můžeš si to projet znovu.</span></li><li>${tick('#16A34A')}<span><b>Dvě minuty po lekci.</b> Stejné kartičky si projeď za pár dní znovu, vydrží ti až do přijímaček.</span></li><li>${tick('#16A34A')}<span><b>Můžeš je zamíchat</b> a procvičit jen to, co ti dělalo potíže.</span></li></ul>
        <a class="btn pri" style="align-self:flex-start" href="/karticky/1.1">Vyzkoušet kartičky →</a>
      </div>
      <div class="kpr-vis" aria-hidden="true">
        <div class="kpr-card"><span class="kpr-tag">Otázka · 2.1</span><span class="kpr-q">${kq}</span></div>
        <div class="kpr-card back"><span class="kpr-tag">Odpověď</span><span style="display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;width:100%">${TRAP}<span class="kpr-q" style="color:var(--blueD);white-space:nowrap">S = (a + c) : 2 · v</span><span class="small muted" style="font-size:13px">${kb}</span></span></div>
        <div class="kpr-btns"><span class="kpr-no">✗ Nevěděl jsem</span><span class="kpr-yes">✓ Věděl jsem</span></div>
      </div>
    </div>
  </section>

  `;

// Domů
{
  const d = JSON.parse(fs.readFileSync(new URL('domu.json', out), 'utf8'));
  let pre = d.pre;
  pre = swap(pre, 'v obrázcích a krok za krokem, <b style="color:var(--ink)">neomezeně testů', 'v obrázcích a krok za krokem, <b style="color:var(--ink)">kartičky na opakování</b> k lekcím, <b style="color:var(--ink)">neomezeně testů');
  pre = swap(pre, '<span><b>Diskusní fórum s lektory:</b> když něčemu nerozumí, zeptá se a lektor mu odpoví.</span>', '<span><b>Algoritmus, který stupňuje obtížnost:</b> začíná na lehkých příkladech a postupně jde až na nejtěžší (3 úrovně). Co ti nejde, nabízí častěji.</span>');
  pre = liBefore(pre, '<span><b>Algoritmus, který stupňuje obtížnost:', `<li>${tick('#16A34A')}<span><b>Kartičky na opakování k lekcím:</b> otočíš, řekneš odpověď a označíš, jestli jsi ji věděl.</span></li>`);
  pre = before(pre, '<section class="h-sec">\n    <h2>Tady ostatní ztrácejí body', kartySection);
  write('domu.json', JSON.stringify({ ...d, pre }));
}
// ---- Společné doplňky proti prototypu (viz TODO/zadání): bez fóra, algoritmus stupňuje obtížnost, tlačítko „Kam se hlásíš?“ ----
const LEVELS_TXT = 'začíná na lehčích příkladech a postupně jde až na nejtěžší (3 úrovně)';
const dropRow = (html, label) => { const i = once(html, `<tr><td style="font-weight:600">${label}</td>`); const e = html.indexOf('</tr>', i) + 5; return html.slice(0, i) + html.slice(e); };
{
  const d = JSON.parse(fs.readFileSync(new URL('domu.json', out), 'utf8'));
  let pre = d.pre;
  pre = swap(pre, '</b>, který se postará o tu nejlepší přípravu.', `</b>, který častěji nabízí to, co dítěti nejde, a zároveň stupňuje obtížnost: ${LEVELS_TXT}.`);
  pre = swap(pre, 'nové příklady od specializovaného algoritmu, který hlídá, aby dítě nezapomnělo', `nové příklady od algoritmu, který hlídá, aby dítě nezapomnělo, a stupňuje obtížnost od lehkých úloh po nejtěžší (3 úrovně)`);
  pre = swap(pre, '15 minut denně příkladů na míru. Od základů až po nejtěžší úlohy.', '15 minut denně příkladů na míru. Co ti nejde, nabízí častěji, a obtížnost stoupá z lehkých příkladů až po nejtěžší (3 úrovně).');
  pre = swap(pre, 'Algoritmus každý den vybere příklady na míru. Co dítěti nejde, vrací častěji.', `Algoritmus každý den vybere příklady na míru. Co dítěti nejde, vrací častěji. Zároveň stupňuje obtížnost: ${LEVELS_TXT}.`);
  pre = swap(pre, ' A když to nestačí, může se zeptat v diskusním fóru, kde odpovídají lektoři.', ' A když to nestačí, může si lekci projít znovu nebo zkusit kartičky na opakování.');
  pre = swap(pre, '<p>V sekci Procvičování. Test na čas', '<p>V sekci Testy nanečisto. Test na čas');
  pre = dropRow(pre, 'Fórum, kde na dotazy odpovídají lektoři');
  // tlačítko vedle „Pro rodiče“: vede na konec stránky, kde si žák zadá školy
  pre = swap(pre, '<button type="button" class="btn big" data-scroll="rodice">Pro rodiče</button>', '<button type="button" class="btn big" data-scroll="rodice">Pro rodiče</button><button type="button" class="btn big" data-scroll="body">Kam se hlásíš?</button>');
  // karta 2 = Testy nanečisto, karta 3 = Denní procvičování s algoritmem; Můj pokrok a Pro rodiče zůstávají (jen se přečíslují na 4 a 5)
  {
    const a0 = pre.indexOf('<div class="prod">', pre.indexOf('Testy nanečisto a denní procvičování') - 600);
    const a1 = pre.indexOf('<div class="prod">', a0 + 10);
    if (a0 < 0 || a1 < 0 || !pre.slice(a0, a1).includes('Testy nanečisto a denní procvičování')) throw new Error('Karta 2 nenalezena');
    const li = (t, c = '#16A34A') => `<li>${tick(c)}<span>${t}</span></li>`;
    const card = (n, color, title, h3, intro, items, cta, vis) => `<div class="prod">
    <div class="txt"><span class="ptag" style="color:${color}"><span class="mnum" style="background:${color};width:32px;height:32px;font-size:15px">${n}</span>${title}</span>
      <h3>${h3}</h3><p class="muted" style="margin:0;font-size:18px">${intro}</p><ul class="plist">${items.map((t) => li(t)).join('')}</ul>${cta}</div>
    <div class="pvis" style="background:${color}14"><div style="display:flex;flex-direction:column;gap:12px">${vis}</div></div></div>
      `;
    const shadow = 'box-shadow:0 18px 44px rgba(27,20,64,.10)';
    const timer = `<div class="card" style="padding:16px 20px;display:flex;align-items:center;gap:14px;${shadow}"><span class="timer" style="font-size:24px">69:12</span><div style="display:flex;flex-direction:column"><b>Test nanečisto z matiky</b><span class="small muted">16 úloh · 50 bodů · bez kalkulačky</span></div></div>`;
    const week = pre.slice(pre.indexOf('<div class="card" style="padding:16px 20px;display:flex;flex-direction:column;gap:10px', a0), a1).replace(/(<\/div>\s*){3}$/, '').replace('Dnes pro tebe: 8 příkladů', 'Dnes pro tebe: 8 z matematiky + 8 z češtiny');
    const chip = (t, c) => `<span class="pill" style="background:${c}1F;color:${c};font-weight:700">${t}</span>`;
    const chain = `<div class="card" style="padding:16px 20px;display:flex;flex-direction:column;gap:10px;${shadow}"><b>Od základu ke slovním úlohám</b><div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px">${chip('Výrazy', '#16A34A')}<span aria-hidden="true">→</span>${chip('Rovnice', '#0F9F8F')}<span aria-hidden="true">→</span>${chip('Soustavy', '#2563EB')}<span aria-hidden="true">→</span>${chip('Slovní úlohy', '#6D4AFF')}</div><span class="small muted">Další krok přijde, až zvládneš ten předchozí.</span></div>`;
    const c2 = card(2, '#0F9F8F', 'Testy nanečisto', 'Neomezeně testů nanečisto z matiky i češtiny, ve stejném formátu jako u přijímaček.', 'Testy na čas a s body přesně podle Cermatu. Každý se vygeneruje znovu, takže si jich dítě napíše, kolik chce.',
      ['<b>Neomezeně testů nanečisto</b> z matiky i češtiny, ve stejném formátu jako u přijímaček.', '<b>Souhrnný test (matika + čeština):</b> nejdřív matematika na čas, pak pauza, jak dlouho chceš, a pak čeština. Výsledky přijdou až po obou částech.', '<b>Kdykoli a z domova:</b> nikam nedojíždí a nečeká na termín. Za další test nic nedoplácíte, žádné placení za každý test zvlášť.', '<b>Rozbor každé úlohy</b> po odevzdání a historie všech pokusů.', '<b>Hlídáme čas u každé úlohy</b> a víme přesně, kde má dítě zrychlit.'],
      '<a class="btn pri" style="align-self:flex-start;margin-top:4px" href="/testy">Vstupní test zdarma →</a>', timer);
    const c3 = card(3, '#2563EB', 'Denní procvičování s algoritmem', 'Každý den příklady na míru. A pořád o něco těžší.', 'Denní procvičování je rozdělené na dvě sekce: matematiku a češtinu. V každé je každý den 8 příkladů. Algoritmus hlídá, co dítěti jde a co ne.',
      ['<b>Dvě sekce, v každé 8 příkladů:</b> každý den 8 příkladů z matematiky a 8 z češtiny. Vynechaný den se nesčítá.', '<b>Algoritmus denního procvičování</b> každý den vybere příklady na míru a stupňuje obtížnost: začíná na lehčích příkladech a postupně jde až na nejtěžší (3 úrovně).', '<b>Co dítěti nejde, vrací častěji.</b> Co umí, zopakuje ve správnou chvíli, aby do přijímaček nic nezapomnělo.', '<b>Od základu ke komplexním úlohám.</b> Nejdřív ověří, zda dítě umí algebraické výrazy, pak naváže rovnicemi, soustavou rovnic a teprve potom slovními úlohami na rovnici a soustavu.'],
      '<a class="btn pri" style="align-self:flex-start;margin-top:4px" href="/denni/ukazka/1.4">Vyzkoušet ukázku →</a>', week + chain);
    pre = pre.slice(0, a0) + c2 + c3 + pre.slice(a1);
    pre = swap(pre, '">3</span>Sekce Můj pokrok', '">4</span>Sekce Můj pokrok');
    pre = swap(pre, '">4</span>Pro rodiče', '">5</span>Pro rodiče');
    pre = swap(pre, 'Čtyři věci, které jinde platíte zvlášť.', 'Pět věcí, které jinde platíte zvlášť.');
  }
  write('domu.json', JSON.stringify({ ...d, pre }));
  const c = JSON.parse(fs.readFileSync(new URL('cenik.json', out), 'utf8'));
  let ch = c.html;
  ch = dropRow(ch, 'Fórum s lektory');
  while (ch.includes('<span>Fórum s odpověďmi lektorů</span>')) { const k = ch.indexOf('<span>Fórum s odpověďmi lektorů</span>'); ch = ch.slice(0, ch.lastIndexOf('<li', k)) + ch.slice(ch.indexOf('</li>', k) + 5); }
  ch = ch.replace(/Denní procvičování od algoritmu/g, 'Denní procvičování od algoritmu (3 úrovně obtížnosti)');
  if (/fórum|lektor(ů|ům)/i.test(ch)) throw new Error('V ceníku zůstalo fórum');
  write('cenik.json', JSON.stringify({ html: ch }));
}
// Jak se učit
{
  const n = JSON.parse(fs.readFileSync(new URL('navod.json', out), 'utf8'));
  let html = n.html;
  html = swap(html, 'podle toho, co ti jde a co začínáš zapomínat. Pár minut denně stačí.', 'podle toho, co ti jde a co začínáš zapomínat. Co ti nejde, dostaneš častěji. Obtížnost stoupá: začínáš na lehkých příkladech a jdeš až na nejtěžší (3 úrovně). Pár minut denně stačí.');
  html = swap(html, 'tě každý den čekají příklady, které algoritmus vybírá', 'tě každý den čeká 8 příkladů z matematiky a 8 z češtiny. Algoritmus je vybírá');
  html = swap(html, 'kolik kroků máš za sebou.', 'kolik kroků máš za sebou. Kartičky k lekci najdeš pod tlačítkem Kartičky.');
  html = liBefore(html, '<span><b>Nezapomeň na denní dávku příkladů.', `<li style="display:flex;gap:14px;align-items:flex-start"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="10" fill="var(--blueT)"/><path d="M7.5 12.5 L10.5 15.5 L16.5 9" stroke="#6D4AFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Po lekci si projeď kartičky.</b> Najdeš je v lekci pod tlačítkem Kartičky. Otoč kartičku, řekni odpověď nahlas a označ, jestli jsi ji věděl. Co nešlo, si projeď znovu. Stejné kartičky zopakuj za pár dní, pak se vzorce a pravidla opravdu usadí.</span></li>`);
  write('navod.json', JSON.stringify({ html }));
}
// Čeština: návod
{
  const n = JSON.parse(fs.readFileSync(new URL('navod-cz.json', out), 'utf8'));
  const html = swap(n.html, 'podle toho, co ti jde a co začínáš zapomínat. Pár minut denně stačí.', 'podle toho, co ti jde a co začínáš zapomínat. Co ti nejde, dostaneš častěji. Obtížnost stoupá: začínáš na lehkých úlohách a jdeš až na nejtěžší (3 úrovně). Pár minut denně stačí.');
  write('navod-cz.json', JSON.stringify({ html }));
}
