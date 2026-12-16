// Pomocné funkce na stavbu českých lekcí a testů. Obsah je náš (ne od uživatele), proto smí obsahovat HTML (br, b, i, span).
import type { CzCard, CzQ, CzStep } from './types';
import type { TestTask } from '@/lib/engine/grade';

export const step = (title: string, heading: string, html: string[], examples: CzStep['examples'] = []): CzStep => ({ title, heading, html: `<div style="display:flex;flex-direction:column;gap:20px">${html.join('')}</div>`, examples });
export const ex = (typ: string, q: string, s: [string, string][], r: string): CzStep['examples'][number] => ({ typ, q, z: '', s, r });
/** Kartička: otázka, odpověď, vysvětlení. */
export const card = (q: string, a: string, why = ''): CzCard => [q, a, why];
/** Řádky pod sebou. */
export const L = (...lines: string[]) => lines.join('<br>');

/** Úloha na výběr: `right` musí být mezi `opts`. */
export function mc(q: string, opts: string[], right: string, why: string, lvl?: 'L' | 'S' | 'T'): CzQ {
  const c = opts.indexOf(right);
  if (c < 0) throw new Error(`Správná odpověď „${right}“ není mezi možnostmi: ${q}`);
  return lvl ? { q, o: opts, c, why, lvl } : { q, o: opts, c, why };
}

// ---- úlohy modulových testů ----
type Base = { id: string; les: string; topic: string; q: string; exp: string; pts?: number };
/** Úloha A–D. Pořadí možností se podle id pevně zamíchá, aby správná nebyla pořád na stejném místě (`keep` pořadí ponechá). */
export const tMc = (b: Base, opts: string[], right: string, keep = false): TestTask => {
  if (!opts.includes(right)) throw new Error(`Test ${b.id}: „${right}“ není mezi možnostmi`);
  let seed = 0; for (const ch of b.id + b.topic) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const o = [...opts];
  if (!keep) for (let i = o.length - 1; i > 0; i--) { seed = (seed * 1664525 + 1013904223) >>> 0; const j = seed % (i + 1); [o[i], o[j]] = [o[j], o[i]]; }
  return { id: b.id, pts: b.pts ?? 1, type: 'mc', topic: b.topic, les: b.les, q: b.q, exp: b.exp, o, c: o.indexOf(right) };
};
export const tYn = (b: Base, a: 'A' | 'N'): TestTask => ({ id: b.id, pts: b.pts ?? 0.5, type: 'yn', topic: b.topic, les: b.les, q: b.q, exp: b.exp, a });
export const tTxt = (b: Base, acc: string[], cap = false): TestTask => ({ id: b.id, pts: b.pts ?? 1, type: 'txt', topic: b.topic, les: b.les, q: b.q, exp: b.exp, acc, cz: true, cap, disp: acc[0] });

/** Ukázkový text v rámečku (výchozí text úlohy). */
export const bq = (t: string) => `<blockquote style="margin:0 0 8px;padding:10px 14px;border-left:4px solid #DC2626;background:var(--soft)">${t}</blockquote>`;
/** Jednoduchá tabulka z divů: první řádek je hlavička. */
export const tbl = (rows: string[][]) => `<div style="display:grid;grid-template-columns:repeat(${rows[0].length},auto);gap:0;margin:0 0 8px;border:1px solid var(--line,#E6E8F0);border-radius:10px;overflow:hidden;font-size:16px">${rows.map((r, i) => r.map((c) => `<div style="padding:6px 12px;border-top:${i ? 1 : 0}px solid var(--line,#E6E8F0);${i === 0 ? 'font-weight:800;background:var(--soft)' : ''}">${c}</div>`).join('')).join('')}</div>`;
