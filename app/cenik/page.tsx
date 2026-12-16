import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/cenik.json';
import { PRICE, kc } from '@/lib/prices';
export const metadata = { title: 'Ceník – Přijato' };

// Ceny z lib/prices.ts: v kartách i v tabulce jsou balíčky v pořadí Matematika, Čeština, Komplet.
const ORDER = [PRICE.ma, PRICE.cz, PRICE.komplet, PRICE.ma, PRICE.cz, PRICE.komplet];
let k = 0;
const priced = d.html.replace(/\[CENA\]/g, () => kc(ORDER[k++]));
if (k !== ORDER.length) throw new Error(`Ceník: čekal jsem ${ORDER.length} cen, našel ${k}`);
// Kotva, na kterou míří „Ceník a balíčky“ z úvodní stránky.
const html = priced.replace('<div class="pkgs">', '<div class="pkgs" id="balicky" style="scroll-margin-top:110px">');

export default function Page() { return <StaticPage html={html} />; }
