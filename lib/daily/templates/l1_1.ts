// Lekce 1.1 Zlomky: 12 L + 14 S + 14 T. Zlomky se počítají celými čísly (čitatel/jmenovatel), kontrola v Pythonu je nezávislá.
import { F as Fz, add, sub, mul, div, fr, mx } from '../../generators/helpers';
import { F, N, MC, lesson, S3, gcd, shuffle } from '../kit';
import type { Rng } from '../types';

type Fx = { n: number; d: number };
const Z = ' Výsledek napiš zlomkem v základním tvaru.';
const rp = (r: Rng, lo = 2, hi = 9): Fx => { const d = r.int(lo, hi), n = r.int(1, d - 1); return Fz(n, d); }; // vlastní zlomek
const f = (x: Fx) => fr(x.n, x.d);
const p = (x: Fx) => `${x.n}/${x.d}`;
const OUT = (q: string, x: Fx, sol: string[], chk: string) => F(q + Z, x.n, x.d, sol, chk);
const mixed = (w: number, x: Fx) => mx(w, f(x));
const zk = (x: Fx, a: number, b: number) => (gcd(a, b) > 1 ? `Zkrať: ${fr(a, b)} = ${f(x)}` : `Výsledek: ${f(x)}`);

const { L, S, T, list } = lesson('1.1');

// ---------- LEHKÉ ----------
L((r) => { const d = r.int(3, 12), a = r.int(1, d - 2), b = r.int(1, d - 1 - a), x = Fz(a + b, d);
  return OUT(`Vypočtěte: ${fr(a, d)} + ${fr(b, d)}`, x, S3('Jmenovatel zůstává, sčítáš jen čitatele.', `${a} + ${b} = ${a + b}`, zk(x, a + b, d)), `${a}/${d}+${b}/${d}`); });
L((r) => { const d = r.int(3, 12), a = r.int(2, d - 1), b = r.int(1, a - 1), x = Fz(a - b, d);
  return OUT(`Vypočtěte: ${fr(a, d)} − ${fr(b, d)}`, x, S3('Jmenovatel zůstává, odčítáš jen čitatele.', `${a} − ${b} = ${a - b}`, zk(x, a - b, d)), `${a}/${d}-${b}/${d}`); });
L((r) => { const d = r.pick([2, 3, 4, 5]), k = r.int(2, 4), a = r.int(1, d - 1), b = r.int(1, d * k - 1), x = add(Fz(a, d), Fz(b, d * k));
  return OUT(`Vypočtěte: ${fr(a, d)} + ${fr(b, d * k)}`, x, S3(`Společný jmenovatel je ${d * k}.`, `${fr(a * k, d * k)} + ${fr(b, d * k)} = ${fr(a * k + b, d * k)}`, zk(x, a * k + b, d * k)), `${a}/${d}+${b}/${d * k}`); });
L((r) => { const d = r.pick([2, 3, 4, 5]), k = r.int(2, 4), b = r.int(1, d * k - 1), a = Math.ceil(((b + 1) * d) / (d * k)) + r.int(0, 1); if (a >= d || a * k <= b) return null; const x = sub(Fz(a, d), Fz(b, d * k));
  return OUT(`Vypočtěte: ${fr(a, d)} − ${fr(b, d * k)}`, x, S3(`Společný jmenovatel je ${d * k}.`, `${fr(a * k, d * k)} − ${fr(b, d * k)} = ${fr(a * k - b, d * k)}`, zk(x, a * k - b, d * k)), `${a}/${d}-${b}/${d * k}`); });
L((r) => { const d = r.int(3, 9), a = r.int(1, d - 1), k = r.int(2, 6), x = Fz(a * k, d);
  return OUT(`Vypočtěte: ${fr(a, d)} · ${k}`, x, S3('Celým číslem násobíš čitatele.', `${a} · ${k} = ${a * k}`, zk(x, a * k, d)), `${a}/${d}*${k}`); });
L((r) => { const x1 = rp(r, 2, 6), x2 = rp(r, 2, 6), x = mul(x1, x2);
  return OUT(`Vypočtěte: ${f(x1)} · ${f(x2)}`, x, S3('Čitatel krát čitatel, jmenovatel krát jmenovatel.', `${fr(x1.n * x2.n, x1.d * x2.d)}`, zk(x, x1.n * x2.n, x1.d * x2.d)), `${p(x1)}*${p(x2)}`); });
L((r) => { const d = r.int(3, 9), k = r.int(2, 5), a = k * r.int(1, 3), x = Fz(a, d * k);
  if (a >= d * k) return null;
  return OUT(`Vypočtěte: ${fr(a, d)} : ${k}`, Fz(a, d * k), S3('Dělit číslem znamená násobit jeho převrácenou hodnotou.', `${fr(a, d)} · ${fr(1, k)} = ${fr(a, d * k)}`, zk(x, a, d * k)), `${a}/${d}/${k}`); });
L((r) => { const x1 = rp(r, 2, 8), x2 = rp(r, 2, 8), x = div(x1, x2);
  return OUT(`Vypočtěte: ${f(x1)} : ${f(x2)}`, x, S3('Dělení zlomkem je násobení převráceným zlomkem.', `${f(x1)} · ${fr(x2.d, x2.n)} = ${fr(x1.n * x2.d, x1.d * x2.n)}`, zk(x, x1.n * x2.d, x1.d * x2.n)), `${p(x1)}/(${p(x2)})`); });
L((r) => { const a = r.int(6, 36), b = r.pick([12, 18, 24, 30, 36, 42, 48]), g = gcd(a, b); if (g === 1) return null; const x = Fz(a, b);
  return OUT(`Zkraťte zlomek: ${fr(a, b)}`, x, S3(`Společný dělitel čitatele a jmenovatele je ${g}.`, `${a} : ${g} = ${a / g}, ${b} : ${g} = ${b / g}`, `Základní tvar: ${f(x)}`), `${a}/${b}`); }, 'zkracování');
L((r) => { const d = r.pick([3, 4, 5, 6, 8]), k = r.int(2, 9), a = r.int(1, d - 1), c = d * k, ctx = r.pick([['žáků ve třídě', 'žáků'], ['Kč v peněžence', 'Kč'], ['stran v knize', 'stran']]);
  return N(`Je to ${fr(a, d)} z ${c} ${ctx[0]}. Kolik je to ${ctx[1]}?`, a * k, 1, S3(`${c} : ${d} = ${k}`, `${k} · ${a} = ${a * k}`, `Odpověď: ${a * k} ${ctx[1]}.`), `${c}*${a}/${d}`); }, 'část z celku');
L((r) => { const w = r.int(1, 5), x1 = rp(r, 2, 8), n = w * x1.d + x1.n;
  return F(`Převeďte smíšené číslo ${mixed(w, x1)} na zlomek (nepravý zlomek).`, n, x1.d, S3(`${w} · ${x1.d} = ${w * x1.d}`, `${w * x1.d} + ${x1.n} = ${n}`, `Výsledek: ${fr(n, x1.d)}`), `${w}+${p(x1)}`); }, 'smíšené číslo');
L((r) => { const ds = r.pick([[2, 3, 5], [3, 4, 6], [4, 5, 8], [2, 5, 7]]), xs = ds.map((d) => Fz(r.int(1, d - 1), d)), vals = xs.map((x) => x.n / x.d); if (new Set(vals).size < 3) return null;
  const k = vals.indexOf(Math.max(...vals)), right = p(xs[k]), wrong = xs.filter((_, i) => i !== k).map(p);
  return MC(r, `Který ze zlomků je největší?`, right, wrong, S3('Převeď na společného jmenovatele nebo na desetinná čísla.', xs.map((x, i) => `${f(x)} ≈ ${vals[i].toFixed(2).replace('.', ',')}`).join(', '), `Největší je ${f(xs[k])}.`), `max(${xs.map(p).join(',')})`); }, 'porovnání');

// ---------- STŘEDNÍ ----------
S((r) => { const x1 = rp(r, 3, 9), x2 = rp(r, 3, 9); if (x1.d === x2.d) return null; const x = add(x1, x2), l = (x1.d * x2.d) / gcd(x1.d, x2.d);
  return OUT(`Vypočtěte: ${f(x1)} + ${f(x2)}`, x, S3(`Společný jmenovatel je ${l}.`, `${fr(x1.n * (l / x1.d), l)} + ${fr(x2.n * (l / x2.d), l)} = ${fr(x1.n * (l / x1.d) + x2.n * (l / x2.d), l)}`, `Výsledek: ${f(x)}`), `${p(x1)}+${p(x2)}`); });
S((r) => { const x1 = rp(r, 3, 9), x2 = rp(r, 3, 9); if (x1.d === x2.d || x1.n / x1.d <= x2.n / x2.d) return null; const x = sub(x1, x2), l = (x1.d * x2.d) / gcd(x1.d, x2.d);
  return OUT(`Vypočtěte: ${f(x1)} − ${f(x2)}`, x, S3(`Společný jmenovatel je ${l}.`, `${fr(x1.n * (l / x1.d), l)} − ${fr(x2.n * (l / x2.d), l)} = ${fr(x1.n * (l / x1.d) - x2.n * (l / x2.d), l)}`, `Výsledek: ${f(x)}`), `${p(x1)}-${p(x2)}`); });
S((r) => { const x1 = rp(r, 2, 6), x2 = rp(r, 2, 6), x3 = rp(r, 2, 6), x = add(add(x1, x2), x3);
  return OUT(`Vypočtěte: ${f(x1)} + ${f(x2)} + ${f(x3)}`, x, S3('Najdi společného jmenovatele všech tří zlomků.', `Sečti čitatele po rozšíření na společného jmenovatele.`, `Výsledek: ${f(x)}`), `${p(x1)}+${p(x2)}+${p(x3)}`); });
S((r) => { const w1 = r.int(1, 4), w2 = r.int(1, 4), x1 = rp(r, 2, 6), x2 = rp(r, 2, 6), x = add(Fz(w1 * x1.d + x1.n, x1.d), Fz(w2 * x2.d + x2.n, x2.d));
  return OUT(`Vypočtěte: ${mixed(w1, x1)} + ${mixed(w2, x2)}`, x, S3('Smíšená čísla převeď na nepravé zlomky.', `${fr(w1 * x1.d + x1.n, x1.d)} + ${fr(w2 * x2.d + x2.n, x2.d)}`, `Výsledek: ${f(x)}`), `(${w1}+${p(x1)})+(${w2}+${p(x2)})`); });
S((r) => { const w1 = r.int(3, 6), w2 = r.int(1, 2), x1 = rp(r, 2, 8), x2 = rp(r, 2, 8), a = Fz(w1 * x1.d + x1.n, x1.d), b = Fz(w2 * x2.d + x2.n, x2.d); if (a.n / a.d <= b.n / b.d) return null; const x = sub(a, b);
  return OUT(`Vypočtěte: ${mixed(w1, x1)} − ${mixed(w2, x2)}`, x, S3('Smíšená čísla převeď na nepravé zlomky.', `${f(a)} − ${f(b)}`, `Výsledek: ${f(x)}`), `(${w1}+${p(x1)})-(${w2}+${p(x2)})`); });
S((r) => { const w1 = r.int(1, 3), w2 = r.int(1, 3), x1 = rp(r, 2, 5), x2 = rp(r, 2, 5), a = Fz(w1 * x1.d + x1.n, x1.d), b = Fz(w2 * x2.d + x2.n, x2.d), x = mul(a, b);
  return OUT(`Vypočtěte: ${mixed(w1, x1)} · ${mixed(w2, x2)}`, x, S3('Smíšená čísla převeď na nepravé zlomky.', `${f(a)} · ${f(b)}`, `Výsledek: ${f(x)}`), `(${w1}+${p(x1)})*(${w2}+${p(x2)})`); });
S((r) => { const x1 = rp(r, 3, 9), x2 = rp(r, 3, 9), x = div(x1, x2);
  return OUT(`Vypočtěte: ${f(x1)} : ${f(x2)}`, x, S3('Druhý zlomek převrať a násobíš.', `${f(x1)} · ${fr(x2.d, x2.n)}`, `Výsledek: ${f(x)}`), `${p(x1)}/(${p(x2)})`); });
S((r) => { const w1 = r.int(1, 3), w2 = r.int(1, 2), x1 = rp(r, 2, 5), x2 = rp(r, 2, 5), a = Fz(w1 * x1.d + x1.n, x1.d), b = Fz(w2 * x2.d + x2.n, x2.d), x = div(a, b);
  return OUT(`Vypočtěte: ${mixed(w1, x1)} : ${mixed(w2, x2)}`, x, S3('Převeď na nepravé zlomky a převrať dělitele.', `${f(a)} : ${f(b)} = ${f(a)} · ${fr(b.d, b.n)}`, `Výsledek: ${f(x)}`), `(${w1}+${p(x1)})/(${w2}+${p(x2)})`); });
S((r) => { const x1 = rp(r, 2, 6), x2 = rp(r, 2, 6), x = div(x1, x2);
  return OUT(`Zjednodušte složený zlomek: ${'<span class="math" style="display:inline-flex;align-items:center;gap:6px">'}${fr(x1.n, x1.d)}<span>/</span>${fr(x2.n, x2.d)}</span>`.replace('Zjednodušte složený zlomek:', 'Zjednodušte složený zlomek (čitatel děleno jmenovatel):'), x, S3('Hlavní zlomková čára znamená dělení.', `${f(x1)} : ${f(x2)}`, `Výsledek: ${f(x)}`), `${p(x1)}/(${p(x2)})`); });
S((r) => { const x1 = rp(r, 2, 5), x2 = rp(r, 2, 5), x3 = rp(r, 2, 6), x = mul(add(x1, x2), x3);
  return OUT(`Vypočtěte: (${f(x1)} + ${f(x2)}) · ${f(x3)}`, x, S3('Nejdřív závorka.', `${f(add(x1, x2))} · ${f(x3)}`, `Výsledek: ${f(x)}`), `(${p(x1)}+${p(x2)})*${p(x3)}`); });
S((r) => { const a = rp(r, 3, 8), b = rp(r, 3, 8), x = sub(sub(Fz(1, 1), a), b); if (x.n <= 0) return null;
  const who = r.pick([['Petr', 'Eva', 'čokolády'], ['Jana', 'Tomáš', 'pizzy'], ['Karel', 'Lucie', 'dortu']]);
  return OUT(`${who[0]} snědl ${f(a)} ${who[2]}, ${who[1]} ${f(b)} ${who[2]}. Jaká část ${who[2]} zbyla?`, x, S3(`Snědli ${f(add(a, b))}.`, `1 − ${f(add(a, b))}`, `Zbyla ${f(x)} ${who[2]}.`), `1-${p(a)}-${p(b)}`); }, 'zbytek z celku');
S((r) => { const d = r.pick([3, 4, 5, 6, 8]), a = r.int(1, d - 1), k = r.int(2, 9), c = d * k, ctx = r.pick(['žáků', 'korun', 'metrů']);
  return N(`Z ${c} ${ctx} je ${fr(a, d)}. Kolik to je?`, a * k, 1, S3(`${c} : ${d} = ${k}`, `${k} · ${a} = ${a * k}`, `Odpověď: ${a * k}.`), `${c}*${a}/${d}`); }, 'část z celku');
S((r) => { const x1 = rp(r, 2, 6), x2 = rp(r, 2, 6), x = mul(x1, x2);
  return OUT(`Kolik je ${f(x1)} ze ${f(x2)}?`, x, S3('„Z“ znamená násobit.', `${f(x1)} · ${f(x2)}`, `Výsledek: ${f(x)}`), `${p(x1)}*${p(x2)}`); }, 'zlomek ze zlomku');
S((r) => { const a = rp(r, 3, 6), b = rp(r, 3, 6), c = 12 * r.int(2, 6), rest = sub(sub(Fz(1, 1), a), b); if (rest.n <= 0) return null; const val = (c * rest.n) / rest.d; if (!Number.isInteger(val)) return null;
  return N(`Z ${c} kg jablek se ${f(a)} prodalo ráno a ${f(b)} odpoledne. Kolik kg zbylo?`, val, 1, S3(`Prodalo se ${f(add(a, b))} celku, zbývá ${f(rest)}.`, `${c} · ${f(rest)}`, `Zbylo ${val} kg.`), `${c}*(1-${p(a)}-${p(b)})`, 'kg'); }, 'zbytek po dvou částech');

// ---------- TĚŽKÉ ----------
T((r) => { const w = r.int(1, 2), x1 = rp(r, 2, 4), x2 = rp(r, 3, 5), x3 = rp(r, 2, 3), a = add(Fz(w, 1), x1), b = add(x2, Fz(1, 1)), c = sub(Fz(1, 1), x3); if (c.n <= 0) return null; const x = div(add(a, x2), c);
  return OUT(`Vypočtěte: (${mixed(w, x1)} + ${f(x2)}) : (1 − ${f(x3)})`, x, S3(`Závorky: ${f(add(a, x2))} a ${f(c)}.`, `${f(add(a, x2))} : ${f(c)}`, `Výsledek: ${f(x)}`), `((${w}+${p(x1)})+${p(x2)})/(1-${p(x3)})`); });
T((r) => { const a = rp(r, 2, 5), b = rp(r, 2, 5), c = rp(r, 3, 6), x = sub(add(a, mul(b, c)), Fz(0, 1)); 
  return OUT(`Vypočtěte: ${f(a)} + ${f(b)} · ${f(c)}`, x, S3('Nejdřív násobení.', `${f(b)} · ${f(c)} = ${f(mul(b, c))}`, `${f(a)} + ${f(mul(b, c))} = ${f(x)}`), `${p(a)}+${p(b)}*${p(c)}`); }, 'pořadí operací');
T((r) => { const a = rp(r, 3, 6), b = rp(r, 3, 6), c = rp(r, 2, 4), d = rp(r, 2, 4); if (a.n / a.d <= b.n / b.d) return null; const x = div(sub(a, b), add(c, d));
  return OUT(`Vypočtěte: (${f(a)} − ${f(b)}) : (${f(c)} + ${f(d)})`, x, S3(`Závorky: ${f(sub(a, b))} a ${f(add(c, d))}.`, `${f(sub(a, b))} : ${f(add(c, d))}`, `Výsledek: ${f(x)}`), `(${p(a)}-${p(b)})/(${p(c)}+${p(d)})`); });
T((r) => { const n0 = r.int(1, 3), m = r.int(1, 3), n1 = r.int(1, 3), k = r.int(1, 2), q = rp(r, 2, 5), in1 = add(Fz(k, 1), q), mid = add(Fz(m, 1), div(Fz(n1, 1), in1)), x = div(Fz(n0, 1), mid);
  return OUT(`Zjednodušte: ${n0} : (${m} + ${n1} : (${k} + ${f(q)}))`, x, S3(`Zevnitř: ${k} + ${f(q)} = ${f(in1)}.`, `${n1} : ${f(in1)} = ${f(div(Fz(n1, 1), in1))}, pak ${m} + ${f(div(Fz(n1, 1), in1))} = ${f(mid)}`, `${n0} : ${f(mid)} = ${f(x)}`), `${n0}/(${m}+${n1}/(${k}+${p(q)}))`); }, 'vnořený zlomek');
T((r) => { const x1 = rp(r, 2, 5), x2 = rp(r, 2, 5), x3 = rp(r, 2, 5), x = mul(div(x1, x2), x3);
  return OUT(`Vypočtěte (zleva doprava): ${f(x1)} : ${f(x2)} · ${f(x3)}`, x, S3('Dělení a násobení počítáš zleva doprava.', `${f(x1)} : ${f(x2)} = ${f(div(x1, x2))}`, `${f(div(x1, x2))} · ${f(x3)} = ${f(x)}`), `${p(x1)}/(${p(x2)})*${p(x3)}`); }, 'chyták: pořadí zleva doprava');
T((r) => { const a = rp(r, 3, 5), c = 60 * r.int(1, 3), v = Fz(c * a.n, a.d); const rest = sub(Fz(1, 1), a), b = rp(r, 2, 4), left = mul(rest, sub(Fz(1, 1), b)), val = (c * left.n) / left.d; if (!Number.isInteger(val) || !Number.isInteger(v.n / v.d)) return null;
  return N(`Cesta měří ${c} km. První den ušli ${f(a)} cesty, druhý den ${f(b)} zbytku. Kolik km zbývá?`, val, 1, S3(`První den: ${f(a)}, zbývá ${f(rest)} cesty.`, `Druhý den ${f(b)} zbytku, zbývá ${f(left)} cesty.`, `${c} · ${f(left)} = ${val} km`), `${c}*(1-${p(a)})*(1-${p(b)})`, 'km'); }, 'část ze zbytku');
T((r) => { const t = r.pick([[3, 8, 3, 4], [1, 4, 5, 8], [2, 5, 4, 5], [1, 3, 2, 3], [1, 6, 1, 2], [1, 8, 5, 8], [1, 5, 3, 5], [1, 10, 3, 5], [3, 10, 4, 5], [1, 4, 3, 4], [2, 9, 2, 3], [1, 12, 5, 12]]), a = Fz(t[0], t[1]), b = Fz(t[2], t[3]), diff = sub(b, a), k = r.int(2, 9), add_ = (diff.n * 24 * k) / diff.d; if (!Number.isInteger(add_) || add_ <= 0) return null;
  const whole = (add_ * diff.d) / diff.n;
  return N(`Nádrž je z ${f(a)} plná. Po přilití ${add_} l je z ${f(b)} plná. Kolik litrů se do nádrže vejde celkem?`, whole, 1, S3(`Přilitím ${add_} l přibyla ${f(diff)} nádrže.`, `Celá nádrž: ${add_} : ${f(diff)}`, `Vejde se ${whole} l.`), `${add_}/(${p(b)}-${p(a)})`, 'l'); }, 'dopočet celku');
T((r) => { const a = rp(r, 3, 4), b = rp(r, 3, 5), left = mul(sub(Fz(1, 1), a), sub(Fz(1, 1), b)), rest = r.int(2, 9) * 50, whole = (rest * left.d) / left.n; if (!Number.isInteger(whole) || whole > 5000) return null;
  return N(`Karel utratil ${f(a)} svých peněz, pak ${f(b)} zbytku. Zbylo mu ${rest} Kč. Kolik Kč měl na začátku?`, whole, 1, S3(`Po prvním nákupu mu zbývá ${f(sub(Fz(1, 1), a))}, po druhém ${f(left)} původní částky.`, `${rest} Kč je ${f(left)} celku, celek: ${rest} : ${f(left)}`, `Měl ${whole} Kč.`), `${rest}/((1-${p(a)})*(1-${p(b)}))`, 'Kč'); }, 'dopočet od konce');
T((r) => { const a = rp(r, 2, 6), b = rp(r, 2, 6), x = mul(sub(Fz(1, 1), a), sub(Fz(1, 1), b));
  return OUT(`Petr snědl ${f(a)} pizzy a Eva ${f(b)} zbytku. Jaká část celé pizzy zbyla?`, x, S3(`Po Petrovi zbývá ${f(sub(Fz(1, 1), a))} pizzy.`, `Eva snědla ${f(b)} z toho, zbývá ${f(sub(Fz(1, 1), b))} zbytku.`, `${f(sub(Fz(1, 1), a))} · ${f(sub(Fz(1, 1), b))} = ${f(x)}`), `(1-${p(a)})*(1-${p(b)})`); }, 'zbytek ze zbytku');
T((r) => { const w1 = r.int(1, 3), w2 = r.int(1, 2), x1 = rp(r, 2, 4), x2 = rp(r, 2, 4), c = r.int(2, 4), a = Fz(w1 * x1.d + x1.n, x1.d), b = Fz(w2 * x2.d + x2.n, x2.d), x = sub(mul(a, b), Fz(c, 1)); 
  return OUT(`Vypočtěte: ${mixed(w1, x1)} · ${mixed(w2, x2)} − ${c}`, x, S3(`Smíšená čísla na zlomky: ${f(a)} · ${f(b)} = ${f(mul(a, b))}.`, `${f(mul(a, b))} − ${c}`, `Výsledek: ${f(x)}`), `(${w1}+${p(x1)})*(${w2}+${p(x2)})-${c}`); });
T((r) => { const xs = [1, 2, 3, 4, 5].map(() => rp(r, 3, 9)), cnt = xs.filter((x) => x.n * 2 > x.d).length, h = xs.map((x) => `${p(x)}>1/2`).join(')+(');
  return N(`Kolik z těchto zlomků je větších než ${fr(1, 2)}? ${xs.map(f).join(', ')}`, cnt, 1, S3('Zlomek je větší než 1/2, když je čitatel víc než polovina jmenovatele.', xs.map((x) => `${f(x)} ${x.n * 2 > x.d ? '>' : '≤'} ${fr(1, 2)}`).join(', '), `Odpověď: ${cnt}.`), `(${h})`); }, 'porovnání s 1/2');
T((r) => { const n = r.int(3, 7), s0 = r.int(1, 8); let x = Fz(0, 1); const ch2: string[] = [], tm: string[] = []; for (let k = s0; k < s0 + n; k++) { x = add(x, Fz(1, k * (k + 1))); ch2.push(`1/(${k}*${k + 1})`); tm.push(fr(1, k * (k + 1))); }
  return OUT(`Vypočtěte: ${tm.join(' + ')}`, x, S3('Každý zlomek jde rozložit: 1/(k·(k+1)) = 1/k − 1/(k+1). Většina členů se vyruší.', `Zůstane ${fr(1, s0)} − ${fr(1, s0 + n)}`, `Výsledek: ${f(x)}`), ch2.join('+')); }, 'teleskopický součet');
T((r) => { const a = rp(r, 2, 4), b = rp(r, 2, 4), c = rp(r, 2, 4), whole = 12 * r.int(2, 8), x = mul(mul(a, b), c), val = (whole * x.n) / x.d; if (!Number.isInteger(val)) return null;
  return N(`Kolik je ${f(a)} z ${f(b)} z ${f(c)} z čísla ${whole}?`, val, 1, S3(`${f(a)} · ${f(b)} · ${f(c)} = ${f(x)}`, `${whole} · ${f(x)}`, `Výsledek: ${val}.`), `${whole}*${p(a)}*${p(b)}*${p(c)}`); }, 'řetězec „z“');
T((r) => { const w = r.int(1, 2), x1 = rp(r, 2, 4), x2 = rp(r, 2, 5), x3 = rp(r, 2, 5), a = Fz(w * x1.d + x1.n, x1.d), x = sub(div(a, x2), x3); if (x.n <= 0) return null;
  return OUT(`Vypočtěte: ${mixed(w, x1)} : ${f(x2)} − ${f(x3)}`, x, S3(`${f(a)} : ${f(x2)} = ${f(div(a, x2))}`, `${f(div(a, x2))} − ${f(x3)}`, `Výsledek: ${f(x)}`), `(${w}+${p(x1)})/(${p(x2)})-${p(x3)}`); });

export const ZADANI_1_1 = list;
