import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/cenik.json';
import { PRICE, kc } from '@/lib/prices';
import { NAN, CZ_NAN } from '@/lib/nextTests';
import { SITE, PRODEJ } from '@/lib/site';
export const metadata = { title: 'Ceník – Přijato' };

// Ceny z lib/prices.ts: v kartách i v tabulce jsou balíčky v pořadí Matematika, Čeština, Komplet.
const ORDER = [PRICE.ma, PRICE.cz, PRICE.komplet, PRICE.ma, PRICE.cz, PRICE.komplet];
let k = 0;
const priced = d.html.replace(/\[CENA\]/g, () => kc(ORDER[k++]));
if (k !== ORDER.length) throw new Error(`Ceník: čekal jsem ${ORDER.length} cen, našel ${k}`);
// Úpravy textů proti prototypu: počet testů nanečisto místo „neomezeně“ a bez e-mailů rodičům.
const sure = (s: string, re: RegExp, to: string) => { if (!re.test(s)) throw new Error(`Ceník: nenašel jsem ${re}`); return s.replace(re, to); };
let texts = priced;
texts = sure(texts, /Neomezeně testů nanečisto z matiky/, `${NAN.length} testů nanečisto z matiky s rozborem`);
texts = sure(texts, /Neomezeně testů nanečisto z češtiny/, `${CZ_NAN.length} testů nanečisto z češtiny s rozborem`);
texts = sure(texts, /Neomezeně testů nanečisto z obou předmětů/, `Přes ${Math.floor((NAN.length + CZ_NAN.length - 1) / 10) * 10} testů nanečisto s rozborem z obou předmětů`);
texts = sure(texts, />matika ∞</, `>matika ${NAN.length}<`);
texts = sure(texts, />čeština ∞</, `>čeština ${CZ_NAN.length}<`);
texts = sure(texts, />oba ∞</, `>oba, přes ${Math.floor((NAN.length + CZ_NAN.length - 1) / 10) * 10}<`);
texts = sure(texts, /<li>(?:(?!<li>).)*?E-mail rodičům každých 10 dní<\/span><\/li>/, '');
texts = sure(texts, /<tr><td[^>]*>E-mail rodičům každých 10 dní<\/td>.*?<\/tr>/, '');
// Bez srovnání s cenou kurzu a s lhůtou vrácení peněz z lib/site.ts.
texts = sure(texts, / Běžná komplexní příprava stojí klidně až 17 000 Kč\./, '');
texts = sure(texts, /<span class="small muted" style="text-decoration:line-through">komplexní kurz jinde až 17 000 Kč<\/span>/, '');
texts = sure(texts, /do \[14\] dní nebude vyhovovat/, `do ${SITE.vraceniDni} dnů nebude vyhovovat`);
texts = sure(texts, /Do \[14\] dní od zaplacení/, `Do ${SITE.vraceniDni} dnů od zaplacení`);
// Zdarma je i ukázka denního procvičování (stejně jako na úvodní stránce).
texts = sure(texts, /(Denní procvičování od algoritmu \(3 úrovně obtížnosti\)<\/td><td class="">)<span class="no" aria-label="ne">–<\/span>/, '$1<span class="small" style="color:var(--muted)">8 příkladů z\u00a0předmětu</span>');
if (!PRODEJ) texts = sure(texts, /<div class="pkgs">/, '<p class="fb warn" style="margin:0;display:block"><b>Prodej balíčků spustíme brzy.</b> U balíčku nám můžete nechat e-mail a dáme vám vědět. Všechno zdarma funguje už teď.</p><div class="pkgs">');
// „Začít zdarma“ vede rovnou na vstupní test (sekce /#zdarma na úvodní stránce už není nabídka zdarma).
texts = sure(texts, /href="\/#zdarma"/g, 'href="/test/vstup"');
// Kotva, na kterou míří „Ceník a balíčky“ z úvodní stránky.
texts = sure(texts, /href="\/prehled">Vybrat matiku/, 'href="/koupit?plan=matematika">Vybrat matiku');
texts = sure(texts, /href="\/prehled">Vybrat češtinu/, 'href="/koupit?plan=cestina">Vybrat češtinu');
texts = sure(texts, /href="\/prehled">Vybrat Komplet/, 'href="/koupit?plan=komplet">Vybrat Komplet');
const html = texts.replace('<div class="pkgs">', '<div class="pkgs" id="balicky" style="scroll-margin-top:110px">');

export default function Page() { return <StaticPage html={html} />; }
