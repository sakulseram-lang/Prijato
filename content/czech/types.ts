export type CzQ = { q: string; o: string[]; c: number; why: string; lvl?: 'L' | 'S' | 'T' }; // lvl: úroveň (lehká, střední, těžká); bez ní se úloha bere jako univerzální
export type CzStep = { title: string; heading: string; html: string; examples: { typ: string; q: string; z: string; s: [string, string][]; r: string }[] };
export type CzCard = [string, string, string]; // otázka, odpověď, vysvětlení (HTML z našeho obsahu)
export type CzLesson = { id: string; name: string; steps: CzStep[]; bank: CzQ[]; cards: CzCard[] };

// pomocné funkce na HTML výkladu (obsah je náš, ne od uživatele)
export const p = (t: string) => `<p style="margin:0;font-size:18px;line-height:1.75;color:var(--ink,#1F2340)">${t}</p>`;
const ROW = 'padding:10px 0;border-top:1px solid var(--line,#E6E8F0);font-size:17px;line-height:1.7';
/** Přehledná karta: nadpis a pod ním řádky oddělené čárou. */
export const box = (title: string, lines: string[]) => `<div style="background:#fff;border:1px solid var(--line,#E6E8F0);border-radius:18px;padding:14px 20px 8px;box-shadow:0 1px 0 rgba(20,20,60,.04)"><div style="font-weight:800;font-size:16px;letter-spacing:.02em;color:#6D4AFF;padding-bottom:8px">${title}</div>${lines.map((l) => `<div style="${ROW}">${l}</div>`).join('')}</div>`;
const callout = (bg: string, bd: string, col: string, icon: string, title: string, body: string) => `<div style="background:${bg};border:1px solid ${bd};border-radius:18px;padding:16px 20px"><div style="font-weight:800;font-size:16px;color:${col};padding-bottom:8px">${icon} ${title}</div><div style="font-size:17px;line-height:1.7">${body}</div></div>`;
export const trap = (t: string) => callout('#FEF2F2', '#FECACA', '#B91C1C', '⚠️', 'Pozor, chyták', t);
export const mem = (t: string) => callout('#F0FDF4', '#BBF7D0', '#15803D', '💡', 'Zapamatuj si', t.split('<br>').map((x) => `<div style="padding:4px 0">${x}</div>`).join(''));
export const iy: string[] = ['i', 'y'];

/** Blok „chytáky z Cermatu“: každý chyták je dvojice [co se píše / ptá, jak to je]. */
export const traps = (title: string, items: [string, string][]) => `<div style="background:#FEF2F2;border:1px solid #FECACA;border-radius:18px;padding:16px 20px"><div style="font-weight:800;font-size:16px;color:#B91C1C;padding-bottom:10px">⚠️ ${title}</div><div style="display:flex;flex-direction:column;gap:10px">${items.map(([a, b]) => `<div style="background:#fff;border-radius:12px;padding:12px 14px"><div style="font-weight:800;font-size:17px;color:#B91C1C">${a}</div><div style="margin-top:4px;font-size:17px;line-height:1.7">${b}</div></div>`).join('')}</div></div>`;
/** Nadpis menší části uvnitř kroku. */
export const sub = (t: string) => `<p style="margin:8px 0 0;font-size:21px;font-weight:800">${t}</p>`;
