// Lekce 1.2 Desetinná čísla: 12 lehkých + 14 středních + 14 těžkých šablon. Všechny odpovědi se počítají v celých číslech.
import { dnum as dc, fr } from '../../generators/helpers';
import type { Level, Out, Rng, Zadani } from '../types';

const nz = (v: number) => (v % 10 === 0 ? v + 1 : v); // bez nuly na konci, ať je zadání „pěkné“
const ch = (v: number, s: number) => (v / 10 ** s).toFixed(s); // desetinný zápis pro kontrolu v Pythonu
const z = (uroven: Level, i: number, typ: Zadani['typ'], gen: (r: Rng) => Out | null, kontext?: string): Zadani => ({ id: `1.2-${uroven}-${String(i).padStart(2, '0')}`, lekce: '1.2', uroven, typ, kontext, gen });
const T = (a: string, b: string, c: string) => [a, b, c];

const SOUCET = [
  { u: 'km', f: (a: string, b: string) => `V sobotu ušla Eva ${a} km a v neděli ${b} km. Kolik km ušla celkem?` },
  { u: 'l', f: (a: string, b: string) => `V jedné nádobě je ${a} l vody a ve druhé ${b} l. Kolik l vody je celkem?` },
  { u: 'kg', f: (a: string, b: string) => `Na váhu položili ${a} kg jablek a ${b} kg hrušek. Kolik kg ovoce je na váze?` },
];
const ROZDIL = [
  { u: 'km', f: (a: string, b: string) => `Cesta měří ${a} km. Už jsme ušli ${b} km. Kolik km ještě zbývá?` },
  { u: 'l', f: (a: string, b: string) => `V sudu bylo ${a} l vody, ${b} l se spotřebovalo. Kolik l zbylo?` },
  { u: 'kg', f: (a: string, b: string) => `Pytel vážil ${a} kg. Po vyndání cukru vážil ${b} kg. Kolik kg cukru vyndali?` },
];
const pl = (k: number, dva: string, pet: string) => `${k} ${k < 5 ? dva : pet}`; // 2–4 stejné díly, 5+ stejných dílů
const DELENI = [
  { u: 'kg', f: (x: string, k: number) => `Pytel mouky o hmotnosti ${x} kg rozdělili na ${pl(k, 'stejné díly', 'stejných dílů')}. Kolik kg váží jeden díl?` },
  { u: 'l', f: (x: string, k: number) => `Z ${x} l džusu naplnili ${pl(k, 'stejné džbány', 'stejných džbánů')}. Kolik l je v jednom džbánu?` },
  { u: 'm', f: (x: string, k: number) => `Provaz dlouhý ${x} m rozstříhali na ${pl(k, 'stejně dlouhé kusy', 'stejně dlouhých kusů')}. Jak dlouhý je jeden kus?` },
];
const CENA_ZA_JEDNOTKU = [
  { u: 'Kč', f: (p: number, w: string) => `Jablka stojí ${p} Kč za 1 kg. Kolik Kč zaplatíš za ${w} kg jablek?` },
  { u: 'Kč', f: (p: number, w: string) => `Látka stojí ${p} Kč za 1 m. Kolik Kč zaplatíš za ${w} m látky?` },
  { u: 'Kč', f: (p: number, w: string) => `Litr nafty stojí ${p} Kč. Kolik Kč zaplatíš za ${w} l nafty?` },
];
const NAKUP = [
  { a: 'pečivo', b: 'mléko', c: 'jogurt' }, { a: 'sešit', b: 'pero', c: 'gumu' }, { a: 'zmrzlinu', b: 'limonádu', c: 'oplatek' },
];
const SKLENICE = [
  { u: 'l', f: (x: string, b: string) => `Z ${x} l limonády plníme sklenice o objemu ${b} l. Kolik sklenic naplníme?` },
  { u: 'kg', f: (x: string, b: string) => `Z ${x} kg ořechů dělají balíčky po ${b} kg. Kolik balíčků vyrobí?` },
  { u: 'm', f: (x: string, b: string) => `Z provazu dlouhého ${x} m stříhají kusy po ${b} m. Kolik kusů nastříhají?` },
];
const LAHVE = [
  { f: (x: string, b: string) => `Kolik celých lahví o objemu ${b} l naplníš z ${x} l vody?` },
  { f: (x: string, b: string) => `Kolik celých sáčků po ${b} kg naplníš z ${x} kg rýže?` },
  { f: (x: string, b: string) => `Kolik celých kusů dlouhých ${b} m uřízneš z lana dlouhého ${x} m?` },
];
const SPOTREBA = [
  { u: 'l', f: (c: string, x: number) => `Auto spotřebuje ${c} l benzínu na 100 km. Kolik litrů spotřebuje na ${x} km?` },
  { u: 'l', f: (c: string, x: number) => `Na 100 m² zdi je potřeba ${c} l barvy. Kolik litrů barvy je potřeba na ${x} m²?` },
  { u: 'l', f: (c: string, x: number) => `Zahradní postřikovač spotřebuje ${c} l vody na 100 m² trávníku. Kolik litrů spotřebuje na ${x} m²?` },
];
const LATKA = [
  { m: 'm', a: 'látky', b: 'stuhy' }, { m: 'kg', a: 'sýra', b: 'šunky' }, { m: 'm', a: 'kabelu', b: 'lišty' },
];

// ---------- LEHKÉ (12): jeden krok ----------
const L: Zadani[] = [
  z('L', 1, 'num', (r) => { const a = nz(r.int(11, 99)), b = nz(r.int(11, 99)), s = a + b;
    return { q: `Vypočtěte: ${dc(a, 1)} + ${dc(b, 1)}`, n: s, d: 10, sol: T('Čárku piš pod čárku.', 'Sečti desetiny, pak celá čísla.', `${dc(a, 1)} + ${dc(b, 1)} = ${dc(s, 1)}`), chk: `${ch(a, 1)}+${ch(b, 1)}` }; }),
  z('L', 2, 'num', (r) => { const a = nz(r.int(30, 99)), b = nz(r.int(11, a - 1)), s = a - b;
    return { q: `Vypočtěte: ${dc(a, 1)} − ${dc(b, 1)}`, n: s, d: 10, sol: T('Čárku piš pod čárku.', 'Odečti desetiny, pak celá čísla.', `${dc(a, 1)} − ${dc(b, 1)} = ${dc(s, 1)}`), chk: `${ch(a, 1)}-${ch(b, 1)}` }; }),
  z('L', 3, 'num', (r) => { const c = r.pick(SOUCET), a = nz(r.int(11, 79)), b = nz(r.int(11, 79)), s = a + b;
    return { q: c.f(dc(a, 1), dc(b, 1)), n: s, d: 10, u: c.u, sol: T('Počítáme dohromady, tedy sčítáme.', `${dc(a, 1)} + ${dc(b, 1)} = ${dc(s, 1)}`, `Odpověď: ${dc(s, 1)} ${c.u}.`), chk: `${ch(a, 1)}+${ch(b, 1)}` }; }, 'sčítání: km, l, kg'),
  z('L', 4, 'num', (r) => { const c = r.pick(ROZDIL), a = nz(r.int(40, 99)), b = nz(r.int(11, a - 10)), s = a - b;
    return { q: c.f(dc(a, 1), dc(b, 1)), n: s, d: 10, u: c.u, sol: T('Hledáme, kolik zbývá, tedy odčítáme.', `${dc(a, 1)} − ${dc(b, 1)} = ${dc(s, 1)}`, `Odpověď: ${dc(s, 1)} ${c.u}.`), chk: `${ch(a, 1)}-${ch(b, 1)}` }; }, 'odčítání: km, l, kg'),
  z('L', 5, 'num', (r) => { const a = nz(r.int(12, 59)), k = r.int(2, 9), p = a * k;
    return { q: `Vypočtěte: ${dc(a, 1)} · ${k}`, n: p, d: 10, sol: T(`Počítej bez čárky: ${a} · ${k} = ${p}.`, 'Číslo má jedno desetinné místo, výsledek taky.', `${dc(a, 1)} · ${k} = ${dc(p, 1)}`), chk: `${ch(a, 1)}*${k}` }; }),
  z('L', 6, 'num', (r) => { const a = nz(r.int(12, 59)), k = r.int(2, 9), p = a * k;
    return { q: `Vypočtěte: ${k} · ${dc(a, 1)}`, n: p, d: 10, sol: T(`Počítej bez čárky: ${k} · ${a} = ${p}.`, 'Činitel má jedno desetinné místo, výsledek taky.', `${k} · ${dc(a, 1)} = ${dc(p, 1)}`), chk: `${k}*${ch(a, 1)}` }; }),
  z('L', 7, 'num', (r) => { const k = r.int(2, 9), res = nz(r.int(11, 99)), x = res * k;
    return { q: `Vypočtěte: ${dc(x, 1)} : ${k}`, n: res, d: 10, sol: T(`Dělej bez čárky: ${x} : ${k} = ${res}.`, 'Do výsledku dej čárku na stejné místo jako v zadání.', `${dc(x, 1)} : ${k} = ${dc(res, 1)}`), chk: `${ch(x, 1)}/${k}` }; }),
  z('L', 8, 'num', (r) => { const c = r.pick(DELENI), k = r.int(2, 9), res = nz(r.int(11, 79)), x = res * k;
    return { q: c.f(dc(x, 1), k), n: res, d: 10, u: c.u, sol: T('Dělíme na stejné díly, tedy dělíme.', `${dc(x, 1)} : ${k} = ${dc(res, 1)}`, `Odpověď: ${dc(res, 1)} ${c.u}.`), chk: `${ch(x, 1)}/${k}` }; }, 'dělení: kg, l, m'),
  z('L', 9, 'num', (r) => { const v = nz(r.int(101, 999)), m = r.pick([10, 100]);
    return { q: `Vypočtěte: ${dc(v, 2)} · ${m}`, n: v * m, d: 100, sol: T(`Násobíš číslem ${m}, čárka se posune doprava o ${m === 10 ? 'jedno' : 'dvě'} místo.`, `${dc(v, 2)} → ${dc(v * m, 2)}`, `${dc(v, 2)} · ${m} = ${dc(v * m, 2)}`), chk: `${ch(v, 2)}*${m}` }; }),
  z('L', 10, 'num', (r) => { const v = nz(r.int(11, 999)), m = r.pick([10, 100]);
    return { q: `Vypočtěte: ${dc(v, 1)} : ${m}`, n: v, d: 10 * m, sol: T(`Dělíš číslem ${m}, čárka se posune doleva o ${m === 10 ? 'jedno' : 'dvě'} místo.`, 'Když chybí číslice, doplň nulu.', `${dc(v, 1)} : ${m} = ${dc(v, 1 + (m === 10 ? 1 : 2))}`), chk: `${ch(v, 1)}/${m}` }; }),
  z('L', 11, 'frac', (r) => { const v = r.pick([10, 20, 30, 40, 50, 60, 70, 80, 90, 25, 75, 5]), w = r.int(0, 3), x = w * 100 + v, g = gcd(x, 100);
    return { q: `Převeďte na zlomek v základním tvaru: ${dc(x, 2)}`, n: x, d: 100, sol: T(`${dc(x, 2)} = ${x}/100 (setiny).`, 'Zlomek zkrať největším společným dělitelem.', `Základní tvar: ${fr(x / g, 100 / g)}`), chk: `${ch(x, 2)}` }; }),
  z('L', 12, 'num', (r) => { const d = r.pick([2, 4, 5, 10, 20, 25]), n = r.int(1, d - 1);
    return { q: `Převeďte na desetinné číslo: ${fr(n, d)}`, n: n * (100 / d), d: 100, sol: T(`Rozšiř zlomek na jmenovatele 100: ${n}/${d} = ${n * (100 / d)}/100.`, 'Setiny zapiš jako desetinné číslo.', `${fr(n, d)} = ${dc(n * (100 / d), 2)}`), chk: `${n}/${d}` }; }),
];

function gcd(a: number, b: number): number { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }

// ---------- STŘEDNÍ (14): 2–3 kroky, záporná čísla, různý počet desetinných míst ----------
const S: Zadani[] = [
  z('S', 1, 'num', (r) => { const a = nz(r.int(11, 99)), b = nz(r.int(101, 999)), c = nz(r.int(101, 999)), s = a * 100 + b * 10 + c;
    return { q: `Vypočtěte: ${dc(a, 1)} + ${dc(b, 2)} + ${dc(c, 3)}`, n: s, d: 1000, sol: T('Doplň nuly, ať mají všechna čísla tři desetinná místa.', `${dc(a * 100, 3)} + ${dc(b * 10, 3)} + ${dc(c, 3)}`, `Součet: ${dc(s, 3)}`), chk: `${ch(a, 1)}+${ch(b, 2)}+${ch(c, 3)}` }; }),
  z('S', 2, 'num', (r) => { const a = r.int(5, 30), b = nz(r.int(101, a * 100 - 101)), s = a * 100 - b;
    return { q: `Vypočtěte: ${a} − ${dc(b, 2)}`, n: s, d: 100, sol: T(`Celé číslo napiš jako ${a},00 a odčítej pod sebou.`, `${a},00 − ${dc(b, 2)}`, `Rozdíl: ${dc(s, 2)}`), chk: `${a}-${ch(b, 2)}` }; }),
  z('S', 3, 'num', (r) => { const a = nz(r.int(11, 59)), b = nz(r.int(101, 999)), c = nz(r.int(11, 59)), s = -a * 10 + b - c * 10; if (s === 0) return null;
    return { q: `Vypočtěte: −${dc(a, 1)} + ${dc(b, 2)} − ${dc(c, 1)}`, n: s, d: 100, sol: T('Počítej zleva. Nejdřív −' + dc(a, 1) + ' + ' + dc(b, 2) + '.', `${dc(-a * 10 + b, 2)} − ${dc(c, 1)}`, `Výsledek: ${dc(s, 2)}`), chk: `(-${ch(a, 1)})+${ch(b, 2)}-${ch(c, 1)}` }; }),
  z('S', 4, 'num', (r) => { const a = nz(r.int(12, 59)), b = nz(r.int(11, 99)), p = a * b;
    return { q: `Vypočtěte: ${dc(a, 1)} · ${dc(b, 2)}`, n: p, d: 1000, sol: T(`Bez čárek: ${a} · ${b} = ${p}.`, 'Spočítej desetinná místa: 1 + 2 = 3.', `${dc(a, 1)} · ${dc(b, 2)} = ${dc(p, 3)}`), chk: `${ch(a, 1)}*${ch(b, 2)}` }; }),
  z('S', 5, 'num', (r) => { const a = r.int(2, 9), b = r.int(2, 9), p = a * b;
    return { q: `Vypočtěte: ${dc(a, 2)} · ${dc(b, 1)}`, n: p, d: 1000, sol: T(`Bez čárek: ${a} · ${b} = ${p}.`, 'Desetinná místa: 2 + 1 = 3, tedy tři místa za čárkou.', `${dc(a, 2)} · ${dc(b, 1)} = ${dc(p, 3)}`), chk: `${ch(a, 2)}*${ch(b, 1)}` }; }),
  z('S', 6, 'num', (r) => { const dv = r.int(2, 9), k = nz(r.int(11, 99)), x = k * dv;
    return { q: `Vypočtěte: ${dc(x, 2)} : ${dc(dv, 2)}`, n: k, d: 1, sol: T('Posuň čárku u obou čísel o dvě místa doprava.', `${x} : ${dv}`, `${dc(x, 2)} : ${dc(dv, 2)} = ${k}`), chk: `${ch(x, 2)}/${ch(dv, 2)}` }; }),
  z('S', 7, 'num', (r) => { const dv = r.int(2, 9), k = r.int(2, 40), x = k * dv;
    return { q: `Vypočtěte: ${dc(x, 1)} : ${dc(dv, 1)}`, n: k, d: 1, sol: T('Posuň čárku u obou čísel o jedno místo doprava.', `${x} : ${dv}`, `${dc(x, 1)} : ${dc(dv, 1)} = ${k}`), chk: `${ch(x, 1)}/${ch(dv, 1)}` }; }),
  z('S', 8, 'num', (r) => { const c = r.pick(CENA_ZA_JEDNOTKU), p = r.int(12, 98), w = nz(r.int(12, 49)), s = p * w;
    return { q: c.f(p, dc(w, 1)), n: s, d: 10, u: c.u, sol: T('Cena celkem = cena za jednotku · množství.', `${p} · ${dc(w, 1)} = ${dc(s, 1)}`, `Odpověď: ${dc(s, 1)} Kč.`), chk: `${p}*${ch(w, 1)}` }; }, 'cena za 1 kg, m, l'),
  z('S', 9, 'num', (r) => { const c = r.pick(NAKUP), a = r.int(800, 3200), b = r.int(800, 3200), d = r.int(800, 3200), s = a + b + d, pay = s <= 10000 ? 100 : 200, back = pay * 100 - s;
    return { q: `Za ${c.a} jsi zaplatil ${dc(a, 2)} Kč, za ${c.b} ${dc(b, 2)} Kč a za ${c.c} ${dc(d, 2)} Kč. Dal jsi ${pay} Kč. Kolik Kč ti vrátí?`, n: back, d: 100, u: 'Kč', sol: T(`Nákup stál: ${dc(a, 2)} + ${dc(b, 2)} + ${dc(d, 2)} = ${dc(s, 2)} Kč.`, `${pay},00 − ${dc(s, 2)}`, `Vrátí ti ${dc(back, 2)} Kč.`), chk: `${pay}-(${ch(a, 2)}+${ch(b, 2)}+${ch(d, 2)})` }; }, 'nákup a vrácení peněz'),
  z('S', 10, 'frac', (r) => { const w = r.int(0, 1), v = r.int(11, 99); if (v % 10 === 0) return null; const x = w * 100 + v, g = gcd(x, 100);
    return { q: `Převeďte na zlomek v základním tvaru: ${dc(x, 2)}`, n: x, d: 100, sol: T(`${dc(x, 2)} = ${x}/100.`, `Zkrať číslem ${g}.`, `Základní tvar: ${fr(x / g, 100 / g)}`), chk: `${ch(x, 2)}` }; }),
  z('S', 11, 'num', (r) => { const d = r.pick([8, 20, 25, 40, 50]); let n = r.int(1, d - 1); if (gcd(n, d) !== 1) return null;
    return { q: `Převeďte na desetinné číslo: ${fr(n, d)}`, n: n * (1000 / d), d: 1000, sol: T(`Rozšiř na jmenovatele 1 000: ${n}/${d} = ${n * (1000 / d)}/1 000.`, 'Tisíciny zapiš jako desetinné číslo.', `${fr(n, d)} = ${dc(n * (1000 / d), 3)}`), chk: `${n}/${d}` }; }),
  z('S', 12, 'num', (r) => { const b = r.int(11, 29), c = r.int(2, 4), a = nz(r.int(b * c + 1, b * c + 60));
    return { q: `Vypočtěte: ${dc(a, 1)} − ${dc(b, 1)} · ${c}`, n: a - b * c, d: 10, sol: T('Nejdřív násobení: ' + dc(b, 1) + ' · ' + c + ' = ' + dc(b * c, 1) + '.', `${dc(a, 1)} − ${dc(b * c, 1)}`, `Výsledek: ${dc(a - b * c, 1)}`), chk: `${ch(a, 1)}-${ch(b, 1)}*${c}` }; }),
  z('S', 13, 'num', (r) => { const b = r.pick([2, 4, 5, 10, 20, 25]), a = r.int(1, b - 1), c = r.int(1, 9), s = a * (100 / b) + c * 10;
    return { q: `Vypočtěte: ${fr(a, b)} + ${dc(c, 1)}`, n: s, d: 100, sol: T(`Zlomek převeď na desetinné číslo: ${fr(a, b)} = ${dc(a * (100 / b), 2)}.`, `${dc(a * (100 / b), 2)} + ${dc(c, 1)}`, `Součet: ${dc(s, 2)}`), chk: `${a}/${b}+${ch(c, 1)}` }; }),
  z('S', 14, 'num', (r) => { const c = r.pick(SKLENICE), dv = nz(r.int(15, 45)), k = r.int(6, 60), x = k * dv;
    return { q: c.f(dc(x, 2), dc(dv, 2)), n: k, d: 1, sol: T('Zjišťujeme, kolikrát se menší číslo vejde do většího.', `${dc(x, 2)} : ${dc(dv, 2)} = ${x} : ${dv} = ${k}`, `Odpověď: ${k}.`), chk: `${ch(x, 2)}/${ch(dv, 2)}` }; }, 'kolikrát se vejde'),
];

// ---------- TĚŽKÉ (14): víc kroků, chyták ----------
const H: Zadani[] = [
  z('T', 1, 'num', (r) => {
    if (r.int(0, 1)) { const dv = r.pick([2, 5]), a = nz(r.int(11, 99)), k = (a * 10) / dv;
      return { q: `Kolikrát je ${dc(dv, 2)} menší než ${dc(a, 1)}?`, n: k, d: 1, sol: T('Ptáme se, kolikrát se menší číslo vejde do většího, tedy dělíme.', `${dc(a, 1)} : ${dc(dv, 2)} = ${a * 10} : ${dv}`, `Vyjde ${k}.`), chk: `${ch(a, 1)}/${ch(dv, 2)}` }; }
    const dv = r.pick([2, 4, 5]), a = r.int(2, 9), k = (a * 100) / dv;
    return { q: `Kolikrát je ${dc(dv, 3)} menší než ${dc(a, 1)}?`, n: k, d: 1, sol: T('Ptáme se, kolikrát se menší číslo vejde do většího, tedy dělíme.', `${dc(a, 1)} : ${dc(dv, 3)} = ${a * 100} : ${dv}`, `Vyjde ${k}.`), chk: `${ch(a, 1)}/${ch(dv, 3)}` }; }),
  z('T', 2, 'num', (r) => { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), p = a * b * c;
    return { q: `Vypočtěte: ${dc(a, 1)} · ${dc(b, 1)} · ${dc(c, 1)}`, n: p, d: 1000, sol: T(`Bez čárek: ${a} · ${b} · ${c} = ${p}.`, 'Tři činitelé s jedním desetinným místem dají tři místa za čárkou.', `Výsledek: ${dc(p, 3)}. Pozor, nuly za čárkou zůstávají.`), chk: `${ch(a, 1)}*${ch(b, 1)}*${ch(c, 1)}` }; }),
  z('T', 3, 'num', (r) => { const a = r.int(31, 99), b = nz(r.int(101, 299)), c = r.int(2, 9); if (a * 10 <= b) return null; const p = (a * 10 - b) * c;
    return { q: `Vypočtěte: (${dc(a, 1)} − ${dc(b, 2)}) · ${dc(c, 1)}`, n: p, d: 1000, sol: T(`Nejdřív závorka: ${dc(a, 1)} − ${dc(b, 2)} = ${dc(a * 10 - b, 2)}.`, `${dc(a * 10 - b, 2)} · ${dc(c, 1)}`, `Výsledek: ${dc(p, 3)}`), chk: `(${ch(a, 1)}-${ch(b, 2)})*${ch(c, 1)}` }; }),
  z('T', 4, 'num', (r) => { const a = nz(r.int(12, 49)), b = nz(r.int(12, 29)), k = r.int(2, 9), dv = nz(r.int(11, 29)), cc = k * dv, res = a * b - k * 100; if (res <= 0) return null;
    return { q: `Vypočtěte: ${dc(a, 1)} · ${dc(b, 1)} − ${dc(cc, 2)} : ${dc(dv, 2)}`, n: res, d: 100, sol: T(`Nejdřív násobení a dělení: ${dc(a * b, 2)} a ${k}.`, `${dc(a * b, 2)} − ${k}`, `Výsledek: ${dc(res, 2)}`), chk: `${ch(a, 1)}*${ch(b, 1)}-${ch(cc, 2)}/${ch(dv, 2)}` }; }),
  z('T', 5, 'num', (r) => { const a = nz(r.int(11, 99)), b = nz(r.int(11, 99)), c = r.pick([2, 5]), S = a + b, k = (S * 10) / c;
    return { q: `Vypočtěte: (${dc(a, 1)} + ${dc(b, 1)}) : ${dc(c, 2)}`, n: k, d: 1, sol: T(`Závorka: ${dc(a, 1)} + ${dc(b, 1)} = ${dc(S, 1)}.`, `${dc(S, 1)} : ${dc(c, 2)} = ${S * 10} : ${c}`, `Výsledek: ${k}`), chk: `(${ch(a, 1)}+${ch(b, 1)})/${ch(c, 2)}` }; }),
  z('T', 6, 'num', (r) => { const a = nz(r.int(101, 499)), b = nz(r.int(31, 99)); if (b * 10 <= a) return null; const s = a - b * 10;
    return { q: `Vypočtěte: ${dc(a, 2)} − ${dc(b, 1)}`, n: s, d: 100, sol: T('Menší číslo odečítáme od většího, výsledek bude záporný.', `${dc(b, 1)} − ${dc(a, 2)} = ${dc(-s, 2)}, tedy výsledek má znaménko mínus.`, `${dc(a, 2)} − ${dc(b, 1)} = ${dc(s, 2)}`), chk: `${ch(a, 2)}-${ch(b, 1)}` }; }),
  z('T', 7, 'frac', (r) => { const w = r.int(0, 2), v = nz(r.int(11, 999)), x = w * 1000 + v, g = gcd(x, 1000); if (1000 / g < 8) return null;
    return { q: `Převeďte na zlomek v základním tvaru: ${dc(x, 3)}`, n: x, d: 1000, sol: T(`${dc(x, 3)} = ${x}/1 000.`, `Zkrať číslem ${g}.`, `Základní tvar: ${fr(x / g, 1000 / g)}`), chk: `${ch(x, 3)}` }; }),
  z('T', 8, 'num', (r) => { const b = r.pick([8, 20, 25, 40]), a = r.int(1, b - 1), c = r.int(1, 9); if (gcd(a, b) !== 1) return null; const x = a * (1000 / b), s = x - c * 100; if (s <= 0) return null;
    return { q: `O kolik je ${fr(a, b)} větší než ${dc(c, 1)}?`, n: s, d: 1000, sol: T(`Zlomek převeď na desetinné číslo: ${fr(a, b)} = ${dc(x, 3)}.`, `${dc(x, 3)} − ${dc(c, 1)}`, `Rozdíl: ${dc(s, 3)}`), chk: `${a}/${b}-${ch(c, 1)}` }; }),
  z('T', 9, 'num', (r) => { const c = r.pick(LATKA), w1 = nz(r.int(11, 39)), p1 = r.int(80, 199), w2 = nz(r.int(11, 29)), p2 = r.int(10, 40), cost = w1 * p1 + w2 * p2, pay = r.pick([500, 1000]), back = pay * 10 - cost; if (back < 0) return null;
    return { q: `Zákazník koupil ${dc(w1, 1)} ${c.m} ${c.a} po ${p1} Kč za ${c.m} a ${dc(w2, 1)} ${c.m} ${c.b} po ${p2} Kč za ${c.m}. Zaplatil ${pay} Kč. Kolik Kč dostal zpět?`, n: back, d: 10, u: 'Kč', sol: T(`${dc(w1, 1)} · ${p1} = ${dc(w1 * p1, 1)} Kč a ${dc(w2, 1)} · ${p2} = ${dc(w2 * p2, 1)} Kč.`, `Dohromady ${dc(cost, 1)} Kč, vrací se ${pay} − ${dc(cost, 1)}.`, `Dostal zpět ${dc(back, 1)} Kč.`), chk: `${pay}-(${ch(w1, 1)}*${p1}+${ch(w2, 1)}*${p2})` }; }, 'dva nákupy a vrácení'),
  z('T', 10, 'num', (r) => { const c = r.pick(SPOTREBA), a = nz(r.int(41, 99)), x = 25 * r.int(3, 18);
    return { q: c.f(dc(a, 1), x), n: a * x, d: 1000, u: c.u, sol: T(`Na 100 jednotek: ${dc(a, 1)} l, na ${x} jednotek: ${dc(a, 1)} · ${x} : 100.`, `${dc(a, 1)} · ${x} = ${dc(a * x, 1)}, a to děleno 100`, `Odpověď: ${dc(a * x, 3)} l.`), chk: `${ch(a, 1)}*${x}/100` }; }, 'spotřeba na 100 km, m²'),
  z('T', 11, 'num', (r) => { const c = r.pick(LAHVE), x = nz(r.int(41, 99)), b = nz(r.int(15, 45)); if ((x * 10) % b === 0) return null; const k = Math.floor((x * 10) / b);
    return { q: c.f(dc(x, 1), dc(b, 2)), n: k, d: 1, sol: T(`${dc(x, 1)} : ${dc(b, 2)} = ${x * 10} : ${b} = ${((x * 10) / b).toFixed(2).replace('.', ',')}…`, 'Zbytek už nestačí na další celý kus, zaokrouhluješ dolů.', `Odpověď: ${k}.`), chk: `${ch(x, 1)}//${ch(b, 2)}` }; }, 'celé kusy, zaokrouhlení dolů'),
  z('T', 12, 'num', (r) => { const a = r.int(2, 9), x = r.int(2, 9), p = a * x;
    return { q: `Doplňte chybějící číslo: ${dc(a, 1)} · □ = ${dc(p, 3)}`, n: x, d: 100, sol: T('Hledaný činitel = součin : známý činitel.', `Čárku posuň o jedno místo doprava u obou čísel: ${dc(p, 2)} : ${a}`, `Doplníš ${dc(x, 2)}.`), chk: `${ch(p, 3)}/${ch(a, 1)}` }; }),
  z('T', 13, 'num', (r) => { const o = r.pick([{ v: 250, m: 4 }, { v: 500, m: 2 }, { v: 125, m: 8 }, { v: 750, m: 4 }]), k = o.m * r.int(3, Math.floor(96 / o.m));
    return { q: `Vypočtěte zpaměti: ${dc(o.v, 3)} · ${k}`, n: o.v * k, d: 1000, sol: T(`${dc(o.v, 3)} = ${fr(o.v / gcd(o.v, 1000), 1000 / gcd(o.v, 1000))}.`, `${k} · ${fr(o.v / gcd(o.v, 1000), 1000 / gcd(o.v, 1000))}`, `Výsledek: ${dc(o.v * k, 3)}`), chk: `${ch(o.v, 3)}*${k}` }; }),
  z('T', 14, 'num', (r) => { const y = r.int(2, 9), res = nz(r.int(11, 99)), x = y * res;
    return { q: `Vypočtěte: ${dc(x, 3)} : ${dc(y, 1)}`, n: res, d: 100, sol: T('Posuň čárku o jedno místo doprava u obou čísel.', `${dc(x, 2)} : ${y}`, `Výsledek: ${dc(res, 2)}`), chk: `${ch(x, 3)}/${ch(y, 1)}` }; }),
];

export const ZADANI_1_2: Zadani[] = [...L, ...S, ...H];
