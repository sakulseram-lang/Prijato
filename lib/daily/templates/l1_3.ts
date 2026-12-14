// Lekce 1.3 Mocniny a odmocniny: 12 L + 14 S + 14 T. Odmocňujeme jen čísla, z nichž jde odmocnit beze zbytku.
import { N, MC, lesson, S3, dc, ch, py, fr, gcd } from '../kit';

const pw = (b: number | string, k: number) => `${b}<sup>${k}</sup>`;
const sq = (b: number) => (b < 0 ? `(${String(b).replace('-', '−')})` : String(b));
const sg = (v: number) => (v < 0 ? '−' + Math.abs(v) : String(v));
const V = (r: { pick<T>(a: T[]): T }) => r.pick(['Vypočtěte', 'Spočítejte', 'Určete hodnotu', 'Jaká je hodnota výrazu']);
const { L, S, T, list } = lesson('1.3');

// ---------- LEHKÉ ----------
L((r) => { const a = r.int(2, 15); return N(`${V(r)}: ${pw(a, 2)}`, a * a, 1, S3(`${a}² = ${a} · ${a}`, `${a} · ${a} = ${a * a}`, `Výsledek: ${a * a}`), `${a}**2`); });
L((r) => { const a = r.int(2, 15); return N(`${V(r)}: √${a * a}`, a, 1, S3('Hledáš číslo, které umocněné na druhou dá zadané číslo.', `${a} · ${a} = ${a * a}`, `√${a * a} = ${a}`), `sqrt(${a * a})`); });
L((r) => { const a = r.int(2, 15); return N(`${V(r)}: (−${a})²`, a * a, 1, S3('Záporné číslo je celé v závorce, umocní se i se znaménkem.', `(−${a}) · (−${a}) = ${a * a}`, 'Minus krát minus je plus.'), `(-${a})**2`); });
L((r) => { const a = r.int(2, 12); return N(`${V(r)}: ${pw(a, 3)}`, a ** 3, 1, S3(`${a}³ = ${a} · ${a} · ${a}`, `${a * a} · ${a} = ${a ** 3}`, `Výsledek: ${a ** 3}`), `${a}**3`); });
L((r) => { const k = r.int(2, 9); return N(`${V(r)}: ${pw(10, k)}`, 10 ** k, 1, S3(`10 umocněno na ${k} je 1 a ${k} nul.`, `10^${k} = ${(10 ** k).toLocaleString('cs-CZ')}`, 'Počet nul odpovídá exponentu.'), `10**${k}`); });
L((r) => { const a = r.int(2, 9), b = r.int(2, 9); return N(`${V(r)}: ${pw(a, 2)} + ${pw(b, 2)}`, a * a + b * b, 1, S3(`${a}² = ${a * a}, ${b}² = ${b * b}`, `${a * a} + ${b * b}`, `Výsledek: ${a * a + b * b}`), `${a}**2+${b}**2`); });
L((r) => { const a = r.int(5, 15), b = r.int(2, a - 1); return N(`${V(r)}: ${pw(a, 2)} − ${pw(b, 2)}`, a * a - b * b, 1, S3(`${a}² = ${a * a}, ${b}² = ${b * b}`, `${a * a} − ${b * b}`, `Výsledek: ${a * a - b * b}`), `${a}**2-${b}**2`); });
L((r) => { const a = r.int(3, 20), ctx = r.pick([['Čtverec', 'cm'], ['Čtvercový pokoj', 'm'], ['Čtvercové pole', 'm']]);
  return N(`${ctx[0]} má stranu ${a} ${ctx[1]}. Jaký je jeho obsah (v ${ctx[1]}²)?`, a * a, 1, S3('Obsah čtverce je strana krát strana.', `${a} · ${a} = ${a * a}`, `Obsah: ${a * a} ${ctx[1]}².`), `${a}*${a}`, `${ctx[1]}²`); }, 'obsah čtverce');
L((r) => { const a = r.int(3, 20), ctx = r.pick(['cm', 'm', 'dm']);
  return N(`Čtverec má obsah ${a * a} ${ctx}². Jak dlouhá je jeho strana (v ${ctx})?`, a, 1, S3('Strana je číslo, které umocněné na druhou dá obsah.', `√${a * a} = ${a}`, `Strana: ${a} ${ctx}.`), `sqrt(${a * a})`, ctx); }, 'strana čtverce');
L((r) => { const k = r.int(2, 9); return N(`${V(r)}: ${pw(2, k)}`, 2 ** k, 1, S3(`2 vynásobíš samo sebou ${k}krát.`, Array.from({ length: k }, () => 2).join(' · '), `Výsledek: ${2 ** k}`), `2**${k}`); });
L((r) => { const a = r.int(3, 20), wrong = [a * 2, a + 2 + r.int(0, 3), a * a + r.int(1, 3)], right = a * a; return MC(r, `Která hodnota je rovna ${pw(a, 2)}?`, String(right), wrong.map(String), S3(`${a}² = ${a} · ${a}`, `${a} · ${a} = ${right}`, `Správně je ${right}.`), `${a}**2`); }, 'výběr');

L((r) => { const a = r.int(2, 9), b = r.int(2, 9); return N(`${V(r)}: √${a * a} · √${b * b}`, a * b, 1, S3(`√${a * a} = ${a}, √${b * b} = ${b}`, `${a} · ${b}`, `Výsledek: ${a * b}`), `sqrt(${a * a})*sqrt(${b * b})`); });

// ---------- STŘEDNÍ ----------
S((r) => { const a = r.int(2, 9); return N(`${V(r)}: −${pw(a, 2)}`, -a * a, 1, S3('Bez závorky se umocňuje jen číslo, minus zůstane před výsledkem.', `−(${a} · ${a}) = −${a * a}`, `Výsledek: −${a * a}`), `-(${a}**2)`); }, 'chyták: minus bez závorky');
S((r) => { const a = r.int(2, 12), b = r.int(2, 12); return N(`${V(r)}: √${a * a} + √${b * b}`, a + b, 1, S3(`√${a * a} = ${a}, √${b * b} = ${b}`, `${a} + ${b}`, `Výsledek: ${a + b}`), `sqrt(${a * a})+sqrt(${b * b})`); });
S((r) => { const a = r.int(5, 12), b = r.int(2, 9); return N(`${V(r)}: ${pw(a, 2)} − √${b * b}`, a * a - b, 1, S3(`${a}² = ${a * a}, √${b * b} = ${b}`, `${a * a} − ${b}`, `Výsledek: ${a * a - b}`), `${a}**2-sqrt(${b * b})`); });
S((r) => { const a = r.int(2, 9), b = r.int(2, 9); return N(`${V(r)}: (${a} + ${b})²`, (a + b) ** 2, 1, S3(`Nejdřív závorka: ${a} + ${b} = ${a + b}`, `${a + b}² = ${(a + b) ** 2}`, 'Pozor: (a + b)² není a² + b².'), `(${a}+${b})**2`); });
S((r) => { const k = r.int(2, 5), m = r.int(2, 5), b = r.int(2, 4); return N(`${V(r)}: ${pw(b, k)} · ${pw(b, m)}`, b ** (k + m), 1, S3('Stejný základ: exponenty se sečtou.', `${b}^${k} · ${b}^${m} = ${b}^${k + m}`, `${b}^${k + m} = ${b ** (k + m)}`), `${b}**${k}*${b}**${m}`); });
S((r) => { const a = r.int(2, 5), b = r.int(2, 6), c = r.int(2, 9); return N(`${V(r)}: ${a} · ${pw(b, 2)} − ${c} · ${a}`, a * b * b - c * a, 1, S3('Nejdřív mocnina, pak násobení, pak odčítání.', `${a} · ${b * b} − ${c * a}`, `${a * b * b} − ${c * a} = ${a * b * b - c * a}`), `${a}*${b}**2-${c}*${a}`); }, 'pořadí operací');
S((r) => { const t = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29], [12, 16, 20], [15, 20, 25], [10, 24, 26], [18, 24, 30]]); return N(`${V(r)}: √(${t[0] ** 2} + ${t[1] ** 2})`, t[2], 1, S3(`Nejdřív pod odmocninou: ${t[0] ** 2} + ${t[1] ** 2} = ${t[2] ** 2}`, `√${t[2] ** 2}`, `Výsledek: ${t[2]}`), `sqrt(${t[0] ** 2}+${t[1] ** 2})`); }, 'pod odmocninou součet');
S((r) => { const a = r.pick([2, 3, 5, 6, 7, 10]), b = r.int(2, 9), x = a * b; return N(`${V(r)}: √${a * a * b * b} : √${a * a}`, b, 1, S3(`√${a * a * b * b} = ${x}, √${a * a} = ${a}`, `${x} : ${a}`, `Výsledek: ${b}`), `sqrt(${a * a * b * b})/sqrt(${a * a})`); });
S((r) => { const a = r.int(3, 9), b = r.int(2, 5), c = r.int(2, 5); const v = a * a - b * c * c; return N(`${V(r)}: ${pw(a, 2)} − ${b} · ${sq(-c)}²`, v, 1, S3(`(−${c})² = ${c * c}`, `${a * a} − ${b} · ${c * c} = ${a * a} − ${b * c * c}`, `Výsledek: ${sg(v)}`), `${a}**2-${b}*(-${c})**2`); }, 'záporný základ');
S((r) => { const a = r.int(2, 9), b = r.pick([1, 2, 3]); const v = a * a; return N(`${V(r)}: ${dc(a, 1)}²`, v, 100, S3(`Bez čárky: ${a} · ${a} = ${v}`, 'Dvě desetinná místa v zadání × 2 = dvě místa ve výsledku.', `${dc(a, 1)}² = ${dc(v, 2)}`), `${ch(a, 1)}**2`); }, 'desetinné číslo');
S((r) => { const n = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6]]), k = r.int(2, 3); return F2(r, n[0], n[1], k); });
S((r) => { const a = r.int(2, 15), d = r.pick([[1, 2], [2, 2], [3, 2]]), v = a * a * d[0]; return N(`${V(r)}: √${dc(a * a, 2)}`, a, 10, S3(`${dc(a * a, 2)} = ${a * a}/100`, `√${a * a} : √100 = ${a} : 10`, `Výsledek: ${dc(a, 1)}`), `sqrt(${ch(a * a, 2)})`); }, 'odmocnina z desetinného');
S((r) => { const a = r.int(4, 25), ctx = r.pick(['pole', 'zahrada', 'pozemek']); return N(`Čtvercový ${ctx} má obsah ${a * a} m². Jaký je jeho obvod (v m)?`, 4 * a, 1, S3(`Strana: √${a * a} = ${a} m`, `Obvod: 4 · ${a}`, `Obvod: ${4 * a} m.`), `4*sqrt(${a * a})`, 'm'); }, 'obvod z obsahu');
S((r) => { const b = r.pick([2, 3, 5]), m = r.int(2, 5); return N(`${V(r)}: (${pw(b, m)})²`, b ** (2 * m), 1, S3('Mocnina mocniny: exponenty se násobí.', `(${b}^${m})² = ${b}^${2 * m}`, `${b}^${2 * m} = ${b ** (2 * m)}`), `(${b}**${m})**2`); });

// ---------- TĚŽKÉ ----------
T((r) => { const a = r.int(2, 9); return N(`${V(r)}: −${pw(a, 2)} − (−${a})²`, -2 * a * a, 1, S3(`−${a}² = −${a * a}`, `(−${a})² = ${a * a}`, `−${a * a} − ${a * a} = −${2 * a * a}`), `-(${a}**2)-(-${a})**2`); }, 'chyták: minus a závorka');
T((r) => { const a = r.int(5, 15), b = r.int(2, a - 1); return N(`${V(r)}: (${pw(a, 2)} − ${pw(b, 2)}) : (${a} − ${b})`, a + b, 1, S3(`Čitatel: ${a * a} − ${b * b} = ${a * a - b * b}`, `Jmenovatel: ${a} − ${b} = ${a - b}`, `${a * a - b * b} : ${a - b} = ${a + b}`), `(${a}**2-${b}**2)/(${a}-${b})`); }, 'a² − b²');
T((r) => { const a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 6); const v = 2 ** (a + b - c); if (a + b <= c) return null; return N(`${V(r)}: (${pw(2, a)} · ${pw(2, b)}) : ${pw(2, c)}`, v, 1, S3('Při násobení se exponenty sčítají, při dělení odčítají.', `2^(${a} + ${b} − ${c}) = 2^${a + b - c}`, `Výsledek: ${v}`), `(2**${a}*2**${b})/2**${c}`); });
T((r) => { const a = r.int(2, 4), b = r.int(2, 3), c = r.int(2, 4); const v = (-a) ** 3 + (-b) ** 2 - c ** 3; return N(`${V(r)}: (−${a})³ + (−${b})² − ${pw(c, 3)}`, v, 1, S3(`(−${a})³ = ${(-a) ** 3}, (−${b})² = ${b * b}, ${c}³ = ${c ** 3}`, `${(-a) ** 3} + ${b * b} − ${c ** 3}`, `Výsledek: ${sg(v)}`), `(-${a})**3+(-${b})**2-${c}**3`); }, 'liché a sudé mocniny');
T((r) => { const a = r.int(2, 9), k = r.int(2, 4), b = r.int(1, 9), m = r.int(1, 3); return N(`Zapište číslo ${a} · 10<sup>${k}</sup> + ${b} · 10<sup>${m}</sup> obyčejným zápisem.`, a * 10 ** k + b * 10 ** m, 1, S3(`${a} · 10^${k} = ${a * 10 ** k}`, `${b} · 10^${m} = ${b * 10 ** m}`, `Součet: ${a * 10 ** k + b * 10 ** m}`), `${a}*10**${k}+${b}*10**${m}`); }, 'mocniny deseti');
T((r) => { const t = r.pick([[2, 8], [3, 12], [2, 18], [3, 27], [5, 20], [2, 32], [6, 24], [7, 28]]), v = Math.sqrt(t[0] * t[1]); if (!Number.isInteger(v)) return null; return N(`${V(r)}: √${t[0]} · √${t[1]}`, v, 1, S3('Součin odmocnin je odmocnina ze součinu.', `√(${t[0]} · ${t[1]}) = √${t[0] * t[1]}`, `Výsledek: ${v}`), `sqrt(${t[0] * t[1]})`); }, 'součin odmocnin');
T((r) => { const a = r.int(5, 40); return N(`Kolik je x, když x² = ${a * a} a x je kladné? Vypočtěte ještě x + ${a}.`, 2 * a, 1, S3(`x = √${a * a} = ${a}`, `x + ${a} = ${a} + ${a}`, `Výsledek: ${2 * a}`), `sqrt(${a * a})+${a}`); });
T((r) => { const lo = r.int(5, 40), hi = lo + r.int(30, 90), n = [] as number[]; for (let k = 1; k <= 13; k++) if (k * k > lo && k * k < hi) n.push(k); const chk = Array.from({ length: 13 }, (_, i) => `(${i + 1}*${i + 1}>${lo} and ${i + 1}*${i + 1}<${hi})`).join('+'); if (!n.length) return null;
  return N(`Kolik celých čísel leží mezi √${lo} a √${hi}?`, n.length, 1, S3(`Hledáš celá čísla k, pro která ${lo} < k² < ${hi}.`, `Vyhovují: ${n.join(', ')}`, `Je jich ${n.length}.`), chk); }, 'odhad odmocniny');
T((r) => { const a = r.int(1000, 2999), b = r.int(1000, 2999); const v = (-1) ** a + (-1) ** b; return N(`${V(r)}: (−1)<sup>${a}</sup> + (−1)<sup>${b}</sup>`, v, 1, S3('Záporné číslo na lichou mocninu je záporné, na sudou kladné.', `${a % 2 ? '−1' : '1'} + ${b % 2 ? '−1' : '1'}`, `Výsledek: ${sg(v)}`), `(-1)**${a}+(-1)**${b}`); }, '(−1) na velké mocniny');
T((r) => { const a = r.int(6, 14), b = r.int(2, 5); return N(`Kolikrát je ${pw(2, a)} větší než ${pw(2, a - b)}?`, 2 ** b, 1, S3('Dělíme: odečteš exponenty.', `2^${a} : 2^${a - b} = 2^${b}`, `Je ${2 ** b}krát větší.`), `2**${a}/2**${a - b}`); });
T((r) => { const a = r.int(2, 12); return N(`${V(r)}: √${dc(a * a, 4)}`, a, 100, S3(`${dc(a * a, 4)} = ${a * a}/10 000`, `√${a * a} : √10 000 = ${a} : 100`, `Výsledek: ${dc(a, 2)}`), `sqrt(${ch(a * a, 4)})`); }, 'čtyři desetinná místa');
T((r) => { const a = r.int(5, 12), b = r.int(2, 4); const v = (a - b) ** 2 - (a + b) * (a - b); return N(`${V(r)}: (${a} − ${b})² − (${a} + ${b}) · (${a} − ${b})`, v, 1, S3(`(${a} − ${b})² = ${(a - b) ** 2}`, `(${a} + ${b}) · (${a} − ${b}) = ${(a + b) * (a - b)}`, `${(a - b) ** 2} − ${(a + b) * (a - b)} = ${sg(v)}`), `(${a}-${b})**2-(${a}+${b})*(${a}-${b})`); });
T((r) => { const n = r.int(4, 13); let s = 0; for (let k = 1; k <= n; k++) s += k * k; return N(`${V(r)}: ${Array.from({ length: n }, (_, i) => `${i + 1}²`).join(' + ')}`, s, 1, S3('Spočítej druhé mocniny jednu po druhé.', Array.from({ length: n }, (_, i) => (i + 1) ** 2).join(' + '), `Součet: ${s}`), Array.from({ length: n }, (_, i) => `${i + 1}**2`).join('+')); }, 'součet čtverců');
T((r) => { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9); const v = a * a * b - c * 2; return N(`${V(r)}: ${pw(a, 2)} · ${b} − 2 · ${c}`, v, 1, S3('Nejdřív mocnina, pak násobení, na konec odčítání.', `${a * a} · ${b} − ${2 * c} = ${a * a * b} − ${2 * c}`, `Výsledek: ${v}`), `${a}**2*${b}-2*${c}`); });

function F2(r: { pick<T>(a: T[]): T }, n: number, d: number, k: number) {
  const nn = n ** k, dd = d ** k;
  return { q: `${V(r)}: (${fr(n, d)})<sup>${k}</sup> (výsledek zlomkem)`, n: nn, d: dd, frac: true, sol: S3('Umocníš čitatele i jmenovatele.', `${n}^${k} / ${d}^${k} = ${nn}/${dd}`, `Výsledek: ${fr(nn, dd)}`), chk: `(${n}/${d})**${k}` };
}
void gcd; void py; void MC;
export const ZADANI_1_3 = list;
