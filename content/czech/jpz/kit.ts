// Stavebnice celých testů z češtiny (30 úloh, 50 bodů, 60 minut) se stejnou stavbou a bodováním jako Cermat.
// Texty, věty a slova jsou naše; z testů Cermatu se přebírá jen typ úlohy, chyták a bodování.
import type { TestDef, TestTask } from '@/lib/engine/grade';

/** Téma úlohy podle lekce (do statistik a rozboru). */
const TOPIC: Record<string, string> = {
  'c1.1': 'i/y v kořenech', 'c1.2': 'i/y v koncovkách', 'c1.3': 'Shoda přísudku s podmětem', 'c1.4': 'Předpony s-, z-, vz-', 'c1.5': 'Skupiny hlásek', 'c1.6': 'Velká písmena', 'c1.7': 'Oprav chyby v textu',
  'c2.1': 'Slovní druhy', 'c2.2': 'Podstatná jména', 'c2.3': 'Druhy podstatných jmen', 'c2.4': 'Přídavná jména a příslovce', 'c2.5': 'Zájmena a číslovky', 'c2.6': 'Slovesa', 'c2.7': 'Spisovné tvary',
  'c3.1': 'Základní skladební dvojice', 'c3.2': 'Větné členy', 'c3.3': 'Věta a souvětí', 'c3.4': 'Druhy vedlejších vět', 'c3.5': 'Významové poměry', 'c3.6': 'Interpunkce',
  'c4.1': 'Význam slova', 'c4.2': 'Synonyma a antonyma', 'c4.3': 'Vztahy mezi slovy', 'c4.4': 'Citové zabarvení', 'c4.5': 'Frazémy a přísloví', 'c4.6': 'Stavba a tvoření slov',
  'c5.1': 'Verš, sloka, rým', 'c5.2': 'Básnické prostředky', 'c5.3': 'Literární druhy a žánry', 'c5.4': 'Porozumění básni a próze',
  'c6.1': 'Co z textu vyplývá', 'c6.2': 'Fakt a domněnka', 'c6.3': 'Téma a postoj autora', 'c6.4': 'Řazení částí textu', 'c6.5': 'Odkazy v textu', 'c6.6': 'Slohové útvary', 'c6.7': 'Nesouvislé texty',
};
const topic = (les: string) => { const t = TOPIC[les]; if (!t) throw new Error(`Neznámá lekce ${les}`); return t; };
const L = 'ABCDEFGH';

/** Výchozí text v rámečku. */
export const bq = (t: string) => `<blockquote style="margin:0 0 10px;padding:10px 14px;border-left:4px solid #DC2626;background:var(--soft);line-height:1.7">${t}</blockquote>`;
/** Nadpis výchozího textu. */
export const vt = (title: string, t: string) => `<div style="font-weight:800;font-size:14px;letter-spacing:.04em;color:#B91C1C;margin:0 0 4px">${title}</div>${bq(t)}`;
/** Básnický text: verše oddělené „/“ nebo novým řádkem, sloky prázdným řádkem. */
export const verse = (t: string) => t.trim().split(/\n\s*\n/).map((s) => s.trim().split('\n').map((x) => x.trim()).join('<br>')).join('<br><br>');
export const odst = (...ps: string[]) => ps.map((p, i) => `<b>(${i + 1})</b> ${p}`).join('<br>');
export const tbl = (rows: string[][]) => `<table style="border-collapse:collapse;margin:6px 0;font-size:14px">${rows.map((r, i) => `<tr>${r.map((c) => `<${i ? "td" : "th"} style="border:1px solid var(--line,#ccc);padding:3px 8px">${c}</${i ? "td" : "th"}>`).join("")}</tr>`).join("")}</table>`;

type Opt = string;
/** Úloha s výběrem A–D (pořadí možností zůstává, jako v testu). */
export function mc(id: string, les: string, q: string, opts: Opt[], right: string, exp: string, pts = 1): TestTask {
  const c = L.indexOf(right);
  if (c < 0 || c >= opts.length) throw new Error(`${id}: špatná správná odpověď ${right}`);
  return { id, pts, type: 'mc', topic: topic(les), les, q, exp, o: opts, c };
}
/** ANO/NE se 4 podúlohami: 4 správně = 2 body, 3 správně = 1 bod (jako u Cermatu). */
export function yn(id: string, les: string, q: string, items: [string, 'A' | 'N', string][], pts = 2): TestTask[] {
  const tab = items.length === 4 && pts === 2 ? [0, 0, 0, 1, 2] : [...items.map(() => 0), pts];
  return items.map(([s, a, exp], k) => ({ id: `${id}.${k + 1}`, pts: pts / items.length, type: 'yn' as const, topic: topic(les), les, q: `${q}<p style="margin:10px 0 0;font-size:18px"><b>${id}.${k + 1}</b> ${s}</p>`, exp, a, grp: `g${id}`, tab }));
}
/** Otevřená úloha: napiš slovo / tvar. `acc` = přijatelné odpovědi. */
export function txt(id: string, les: string, q: string, acc: string[], exp: string, pts = 1, cap = false): TestTask {
  return { id, pts, type: 'txt', topic: topic(les), les, q, exp, acc, cz: true, cap, disp: acc[0] };
}
/** Otevřená úloha na víc položek (slova nebo čísla oddělená čárkou). Každá chybějící nebo navíc = −1 bod. */
export function multi(id: string, les: string, q: string, acc: string[], n: number, exp: string, pts = n): TestTask {
  return { id, pts, type: 'txt', topic: topic(les), les, q: `${q}<p class="small muted" style="margin:8px 0 0">Odpovědi odděl čárkou.</p>`, exp, acc, cz: true, multi: n, disp: acc.slice(0, n).join(', ') };
}
/** Základní skladební dvojice: u každé věty podmět a přísudek, bod jen za obojí správně. */
export function zsd(id: string, q: string, items: [string, string[], string[], string][]): TestTask[] {
  return items.flatMap(([s, pod, pri, exp], k) => {
    const n = `${id}.${k + 1}`, head = `${q}<p style="margin:10px 0 0;font-size:18px"><b>${n}</b> ${s}</p>`, grp = `g${n}`, tab = [0, 0, 1];
    return [
      { id: `${n}a`, pts: 0.5, type: 'txt' as const, topic: topic('c3.1'), les: 'c3.1', q: `${head}<p style="margin:8px 0 0">Napiš <b>podmět</b>.</p>`, exp, acc: pod, cz: true, disp: pod[0], grp, tab },
      { id: `${n}b`, pts: 0.5, type: 'txt' as const, topic: topic('c3.1'), les: 'c3.1', q: `${head}<p style="margin:8px 0 0">Napiš <b>přísudek</b> (celý, i se zvratným se nebo pomocným slovesem).</p>`, exp, acc: pri, cz: true, disp: pri[0], grp, tab },
    ];
  });
}
/** Přiřazování: každé tvrzení (např. 6.1) je zvlášť úloha s nabídkou A–E. */
export function match(id: string, les: string, q: string, items: [string, string, string][], opts: Opt[], ptsEach = 1): TestTask[] {
  return items.map(([s, right, exp], k) => {
    const c = L.indexOf(right);
    if (c < 0 || c >= opts.length) throw new Error(`${id}.${k + 1}: špatná odpověď ${right}`);
    return { id: `${id}.${k + 1}`, pts: ptsEach, type: 'mc' as const, topic: topic(les), les, q: `${q}<p style="margin:12px 0 0;font-size:18px"><b>${id}.${k + 1}</b> ${s}</p>`, exp, o: opts, c };
  });
}
/** Seřazení částí textu: odpověď jsou písmena v pořadí (např. CAFDBE). Body jen za úplně správné pořadí. */
export function ord(id: string, q: string, parts: string[], answer: string, exp: string, pts = 3): TestTask {
  const list = parts.map((p, k) => `<p style="margin:8px 0 0"><b>${L[k]})</b> ${p}</p>`).join('');
  return { id, pts, type: 'txt', topic: topic('c6.4'), les: 'c6.4', q: `${q}${list}<p class="small muted" style="margin:10px 0 0">Napiš písmena v pořadí, např. ${L.slice(0, parts.length).split('').reverse().join('')}. Body jen za úplně správné pořadí.</p>`, exp, acc: [answer], cz: true, ord: true, disp: answer };
}

/** Celý test nanečisto z češtiny. Kontroluje součet 50 bodů. */
export function test(key: string, num: string | null, full: string, note: string, parts: (TestTask | TestTask[])[]): TestDef {
  const tasks = parts.flat();
  const sum = Math.round(tasks.reduce((a, t) => a + t.pts, 0) * 100) / 100;
  if (sum !== 50) throw new Error(`${key}: součet bodů je ${sum}, má být 50`);
  if (new Set(tasks.map((t) => t.id)).size !== tasks.length) throw new Error(`${key}: id úloh se opakují`);
  return { key, num, name: full, full, col: '#DC2626', min: 60, note, fixed: true, tasks };
}
