// Lekce 1.6 Soustavy rovnic: 12 L + 14 S + 14 T. Řešení x, y jsou celá čísla; ptáme se na jednu hodnotu. Kontrola = Cramerovo pravidlo.
import { N, YN, MC, lesson, S3, poly, py } from '../kit';
import type { Rng } from '../types';

const { L, S, T, list } = lesson('1.6');
const sg = (v: number) => (v < 0 ? '−' + Math.abs(v) : String(v));
const nzr = (r: Rng, lo: number, hi: number) => { let v = 0; while (!v) v = r.int(lo, hi); return v; };
const eq = (a: number, b: number, c: number) => { const p = poly([[a, 'x'], [b, 'y']]); return `${p.s} = ${sg(c)}`; };
/** Ptáme se na x, y, nebo x + y; kontrola přes determinanty. */
function ask(r: Rng, a1: number, b1: number, c1: number, a2: number, b2: number, c2: number, x: number, y: number, intro = 'Vyřešte soustavu rovnic') {
  const D = a1 * b2 - a2 * b1; if (!D) return null;
  const Dx = `(${c1}*${py(b2)}-${c2}*${py(b1)})`, Dy = `(${a1}*${py(c2)}-${a2}*${py(c1)})`, Dd = `(${a1}*${py(b2)}-${a2}*${py(b1)})`;
  const w = r.pick(['x', 'y', 'x + y']);
  const val = w === 'x' ? x : w === 'y' ? y : x + y, chk = w === 'x' ? `${Dx}/${Dd}` : w === 'y' ? `${Dy}/${Dd}` : `(${Dx}+${Dy})/${Dd}`;
  return N(`${intro}:<br>${eq(a1, b1, c1)}<br>${eq(a2, b2, c2)}<br>Kolik je ${w}?`, val, 1, S3('Vyloučíš jednu neznámou (sečtením nebo dosazením).', `Vyjde x = ${sg(x)}, y = ${sg(y)}`, `${w} = ${sg(val)}`), chk);
}

// ---------- LEHKÉ ----------
L((r) => { const x = r.int(1, 9), y = r.int(1, 9); return ask(r, 1, 1, x + y, 1, -1, x - y, x, y); }, 'součet a rozdíl');
L((r) => { const x = r.int(1, 9), y = r.int(1, 9); return ask(r, 1, 0, x, 1, 1, x + y, x, y); }, 'x je dáno');
L((r) => { const x = r.int(1, 9), y = r.int(1, 9); return ask(r, 0, 1, y, 1, 1, x + y, x, y); }, 'y je dáno');
L((r) => { const x = r.int(1, 12), y = r.int(1, 12), a = r.int(2, 5); return ask(r, 1, 1, x + y, 1, -1, x - y, x, y, `Řešte soustavu rovnic`) ?? null; void a; });
L((r) => { const x = r.int(2, 9), y = r.int(1, x - 1) ; return ask(r, 1, 1, x + y, 1, 0, x, x, y, 'Najděte řešení soustavy'); });
L((r) => { const a = r.int(2, 12), b = r.int(1, 12); const ctx = r.pick([['jablek', 'hrušek'], ['kuliček', 'kostek'], ['bonbonů', 'sušenek']]); return N(`Ve dvou krabicích je dohromady ${a + b} ${ctx[0]}. V první je ${a}. Kolik jich je ve druhé?`, b, 1, S3('Označ druhou y: ' + `${a} + y = ${a + b}`, `y = ${a + b} − ${a}`, `Je jich ${b}.`), `${a + b}-${a}`); void ctx; }, 'slovní');
L((r) => { const x = r.int(2, 9), y = r.int(2, 9); return N(`Pro x = ${x} a y = ${y} vypočtěte x + y.`, x + y, 1, S3('Dosaď.', `${x} + ${y}`, `Výsledek: ${x + y}`), `${x}+${y}`); });
L((r) => { const x = r.int(2, 9), y = r.int(1, 9); return YN(`Platí, že x = ${x}, y = ${y} je řešením soustavy x + y = ${x + y} a x − y = ${x - y}?`, true, S3('Dosaď do obou rovnic.', `${x} + ${y} = ${x + y}, ${x} − ${y} = ${x - y}`, 'Ano, vyhovuje obě rovnice.'), '1'); }, 'zkouška');
L((r) => { const x = r.int(2, 9), y = r.int(1, 9); return YN(`Platí, že x = ${x}, y = ${y} je řešením soustavy x + y = ${x + y + 1} a x − y = ${x - y}?`, false, S3('Dosaď do obou rovnic.', `${x} + ${y} = ${x + y}, ale má být ${x + y + 1}`, 'Ne, první rovnice nevychází.'), '0'); }, 'zkouška');
L((r) => { const x = r.int(2, 9), y = r.int(2, 9), a = r.int(2, 4); return ask(r, a, 1, a * x + y, 0, 1, y, x, y); }, 'y známe');
L((r) => { const x = r.int(1, 9), y = r.int(1, 9); return ask(r, 2, 1, 2 * x + y, 1, 0, x, x, y); });
L((r) => { const x = r.int(2, 9), y = r.int(2, 9), right = x * y; return MC(r, `Pro x = ${x}, y = ${y} je x · y rovno:`, String(right), [x + y, right + x, right - y].map(String), S3('Násobíš.', `${x} · ${y}`, `Správně je ${right}.`), `${x}*${y}`); }, 'výběr');

// ---------- STŘEDNÍ ----------
S((r) => { const x = nzr(r, -6, 9), y = nzr(r, -6, 9), a = r.int(2, 4); return ask(r, a, 1, a * x + y, a, -1, a * x - y, x, y); }, 'sčítací metoda');
S((r) => { const x = nzr(r, -6, 9), y = nzr(r, -6, 9), a = r.int(2, 5), b = r.int(2, 5); return ask(r, a, b, a * x + b * y, a, -b, a * x - b * y, x, y); });
S((r) => { const x = nzr(r, -6, 9), y = nzr(r, -6, 9), a = r.int(2, 5); return ask(r, 1, a, x + a * y, 1, -1, x - y, x, y); }, 'dosazování');
S((r) => { const x = nzr(r, -6, 8), y = nzr(r, -6, 8), a = r.int(2, 4), b = r.int(2, 4), c = r.int(2, 4); return ask(r, a, 1, a * x + y, c, b, c * x + b * y, x, y); });
S((r) => { const x = r.int(2, 12), y = r.int(2, 12); const ctx = r.pick([['Dvě čísla', 'číslo']]); return N(`Součet dvou čísel je ${x + y} a jejich rozdíl je ${x - y} (první je větší). Které je větší?`, x, 1, S3('Označ čísla x a y: ' + `x + y = ${x + y}, x − y = ${x - y}`, `Sečti rovnice: 2x = ${2 * x}`, `Větší číslo je ${x}.`), `(${x + y}+${x - y})/2`); void ctx; }, 'slovní');
S((r) => { const x = r.int(2, 12), y = r.int(2, 12); return N(`Součet dvou čísel je ${x + y} a jejich rozdíl je ${x - y} (první je větší). Které je menší?`, y, 1, S3('Označ čísla x a y: ' + `x + y = ${x + y}, x − y = ${x - y}`, `Odečti rovnice: 2y = ${2 * y}`, `Menší číslo je ${y}.`), `(${x + y}-${x - y})/2`); }, 'slovní');
S((r) => { const a = r.int(5, 40), b = r.int(5, 40), ka = r.int(2, 5), kb = r.int(2, 5); const c = ka * a + kb * b; return N(`${ka} sešity a ${kb} pera stojí ${c} Kč. Sešit stojí ${a} Kč. Kolik Kč stojí jedno pero?`, b, 1, S3(`${ka} · ${a} = ${ka * a}`, `${kb} pera stojí ${c} − ${ka * a} = ${kb * b}`, `Pero stojí ${b} Kč.`), `(${c}-${ka}*${a})/${kb}`, 'Kč'); }, 'slovní');
S((r) => { const x = r.int(2, 15), y = r.int(2, 15), p = x + y; return N(`Ve třídě je ${p} žáků. Dívek je o ${Math.abs(x - y)} ${x > y ? 'méně' : 'více'}, než kdyby měly být vyrovnané… Dívek je ${y}. Kolik je chlapců?`.replace(/Ve třídě je .* Dívek je/, `Ve třídě je ${p} žáků. Dívek je`), x, 1, S3('Chlapci a dívky dohromady dají všechny žáky.', `${p} − ${y}`, `Chlapců je ${x}.`), `${p}-${y}`); });
S((r) => { const x = r.int(2, 9), y = r.int(2, 9), a = r.int(2, 5); return ask(r, a, -1, a * x - y, 1, 1, x + y, x, y); });
S((r) => { const x = nzr(r, -5, 8), y = nzr(r, -5, 8); return ask(r, 3, 2, 3 * x + 2 * y, 1, 1, x + y, x, y); }, 'různé koeficienty');
S((r) => { const x = r.int(2, 10), y = r.int(2, 40), k = r.int(2, 4); return N(`První číslo je ${k}krát větší než druhé a jejich součet je ${(k + 1) * y}. Které je druhé?`, y, 1, S3('x = ' + `${k}y a x + y = ${(k + 1) * y}`, `${k + 1}y = ${(k + 1) * y}`, `Druhé číslo je ${y}.`), `${(k + 1) * y}/${k + 1}`); void x; }, 'slovní');
S((r) => { const x = nzr(r, -6, 9), y = nzr(r, -6, 9), a = r.int(2, 4); return ask(r, a, a + 1, a * x + (a + 1) * y, 1, 1, x + y, x, y); });
S((r) => { const x = r.int(2, 12), y = r.int(2, 12), k = r.int(2, 6); return N(`Ve dvou skladech je dohromady ${x + y} beden. V prvním je o ${x - y} beden víc než ve druhém. Kolik beden je v prvním?`.replace('o ' + (x - y) + ' beden víc', x >= y ? `o ${x - y} beden víc` : `o ${y - x} beden méně`), x, 1, S3('x + y = celkem, x − y = rozdíl', 'Sečti a vyděl dvěma.', `V prvním je ${x} beden.`), `(${x + y}+${x - y})/2`); void k; }, 'slovní');
S((r) => { const x = nzr(r, -5, 8), y = nzr(r, -5, 8), a = r.int(2, 5), b = r.int(2, 5); return ask(r, a, b, a * x + b * y, b, a, b * x + a * y, x, y); });

// ---------- TĚŽKÉ ----------
T((r) => { const x = nzr(r, -9, 12), y = nzr(r, -9, 12), a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 6), d = r.int(2, 6); if (a * d === b * c) return null; return ask(r, a, b, a * x + b * y, c, -d, c * x - d * y, x, y); }, 'obě rovnice násobit');
T((r) => { const x = nzr(r, -8, 10), y = nzr(r, -8, 10), a = r.int(2, 7), b = r.int(2, 7); if (a === b) return null; return ask(r, a, b, a * x + b * y, b, a, b * x + a * y, x, y); });
T((r) => { const x = nzr(r, -9, 12), y = nzr(r, -9, 12), a = r.int(2, 6), b = r.int(2, 6); return ask(r, a, -b, a * x - b * y, a + 1, b, (a + 1) * x + b * y, x, y); });
T((r) => { const x = r.int(2, 15), y = r.int(2, 15), a = r.int(2, 5), b = r.int(2, 5), c = r.int(2, 5); return N(`${a} kg jablek a ${b} kg hrušek stojí ${a * x + b * y} Kč. ${c} kg jablek a ${b} kg hrušek stojí ${c * x + b * y} Kč. Kolik Kč stojí 1 kg jablek?`.replace(String(c) + ' kg jablek', c === a ? `${c + 1} kg jablek` : `${c} kg jablek`), x, 1, S3('Odečti obě rovnice.', 'Dostaneš cenu rozdílu kilogramů jablek.', `1 kg jablek stojí ${x} Kč.`), c === a ? `((${(a + 1) * x + b * y})-(${a * x + b * y}))/1` : `((${c * x + b * y})-(${a * x + b * y}))/(${c}-${a})`, 'Kč'); });
T((r) => { const x = nzr(r, -7, 9), y = nzr(r, -7, 9), a = r.int(2, 5), b = r.int(2, 5), c = r.int(2, 5); return ask(r, a, b, a * x + b * y, c, a, c * x + a * y, x, y); });
T((r) => { const x = r.int(3, 20), y = r.int(3, 20), s = x + y; const p = x * y; return N(`Součet dvou čísel je ${s}, jejich součin je ${p}. Menší z čísel je… Poznámka: obě čísla jsou přirozená. Kolik je rozdíl těch čísel?`.replace(/Menší z čísel je… Poznámka: obě čísla jsou přirozená\. /, ''), Math.abs(x - y), 1, S3('Hledej dvojici, která dává součet i součin.', `${Math.min(x, y)} a ${Math.max(x, y)}`, `Rozdíl je ${Math.abs(x - y)}.`), `abs(${x}-${y})`); }, 'součet a součin');
T((r) => { const x = r.int(2, 15), y = r.int(2, 15), a = r.int(2, 5); return N(`Anna je ${a}krát starší než Jirka. Za ${y} let bude jejich věk dohromady ${a * x + x + 2 * y}. Kolik je teď Jirkovi?`, x, 1, S3(`Jirka x, Anna ${a}x.`, `${a}x + x + ${2 * y} = ${a * x + x + 2 * y}`, `Jirkovi je ${x} let.`), `(${a * x + x + 2 * y}-${2 * y})/${a + 1}`); }, 'věkové');
T((r) => { const x = r.int(5, 30), y = r.int(5, 30), a = r.int(5, 20); const ctx = r.pick(['lístků pro děti a dospělé', 'vstupenek']); return N(`Dětská vstupenka stojí ${a} Kč a dospělá ${a + 30} Kč. Prodalo se ${x + y} vstupenek za ${a * x + (a + 30) * y} Kč. Kolik se prodalo dětských?`, x, 1, S3('Kdyby všechny byly dětské, stálo by to ' + `${a * (x + y)} Kč.`, `Rozdíl ${30 * y} Kč je dán dospělými (každý o 30 víc).`, `Dětských bylo ${x}.`), `(${a + 30}*${x + y}-${a * x + (a + 30) * y})/30`); void ctx; }, 'dvě ceny');
T((r) => { const x = nzr(r, -9, 12), y = nzr(r, -9, 12), a = r.int(2, 7); return ask(r, a, 1, a * x + y, 1, a, x + a * y, x, y); });
T((r) => { const x = r.int(2, 15), y = r.int(2, 15); return N(`Součet dvou čísel je ${x + y}. Dvojnásobek prvního zmenšený o druhé je ${2 * x - y}. Které je první?`, x, 1, S3('x + y = ' + `${x + y}, 2x − y = ${2 * x - y}`, 'Sečti obě rovnice: 3x = ' + `${3 * x}`, `První číslo je ${x}.`), `(${x + y}+${2 * x - y})/3`); }, 'sčítání bez násobení');
T((r) => { const x = nzr(r, -6, 9), y = nzr(r, -6, 9), a = r.int(2, 5), b = r.int(2, 5), c = r.int(2, 5); return ask(r, a, b, a * x + b * y, a + c, b - c, (a + c) * x + (b - c) * y, x, y); });
T((r) => { const x = r.int(3, 20), y = r.int(3, 20); return N(`Rybář chytil ${x + y} ryb, kapři vážili po 3 kg a štiky po 2 kg. Všechny ryby měly dohromady ${3 * x + 2 * y} kg. Kolik bylo kaprů?`, x, 1, S3('Kdyby všechny vážily 2 kg: ' + `${2 * (x + y)} kg.`, `Rozdíl ${x} kg dělá 1 kg navíc u každého kapra.`, `Kaprů bylo ${x}.`), `${3 * x + 2 * y}-2*${x + y}`); }, 'dvě váhy');
T((r) => { const x = nzr(r, -8, 10), y = nzr(r, -8, 10), a = r.int(2, 6); return ask(r, a, 3, a * x + 3 * y, 2, -1, 2 * x - y, x, y); });
T((r) => { const x = r.int(5, 40), y = r.int(5, 40); return N(`Obdélník má obvod ${2 * (x + y)} cm a jedna strana je o ${Math.abs(x - y)} cm ${x > y ? 'delší' : 'kratší'} než druhá. Jak dlouhá je delší strana (v cm)?`, Math.max(x, y), 1, S3('Součet sousedních stran je ' + `${x + y}.`, `Rozdíl stran je ${Math.abs(x - y)}.`, `Delší strana: ${Math.max(x, y)} cm.`), `max(${x},${y})`, 'cm'); void YN; void MC; }, 'obvod obdélníku');

export const ZADANI_1_6 = list;
