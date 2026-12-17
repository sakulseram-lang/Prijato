import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/cenik.json';
import { PRICE, kc } from '@/lib/prices';
import { NAN, CZ_NAN } from '@/lib/nextTests';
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
// Tlačítka „Vybrat …“ vedou rovnou na platbu (v prototypu vedla na přehled).
const buy = (s2: string, label: string, plan: string) => sure(s2, new RegExp(`href="/prehled">${label}`, 'g'), `href="/koupit?plan=${plan}">${label}`);
texts = buy(texts, 'Vybrat matiku', 'ma');
texts = buy(texts, 'Vybrat češtinu', 'cz');
texts = buy(texts, 'Vybrat Komplet', 'komplet');
// Kotva, na kterou míří „Ceník a balíčky“ z úvodní stránky.
const html = texts.replace('<div class="pkgs">', '<div class="pkgs" id="balicky" style="scroll-margin-top:110px">');

export default function Page() { return <StaticPage html={html} />; }
