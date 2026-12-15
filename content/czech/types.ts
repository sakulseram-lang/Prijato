export type CzQ = { q: string; o: string[]; c: number; why: string };
export type CzStep = { title: string; heading: string; html: string; examples: { typ: string; q: string; z: string; s: [string, string][]; r: string }[] };
export type CzCard = [string, string, string]; // otázka, odpověď, vysvětlení (HTML z našeho obsahu)
export type CzLesson = { id: string; name: string; steps: CzStep[]; bank: CzQ[]; cards: CzCard[] };

// pomocné funkce na HTML výkladu (obsah je náš, ne od uživatele)
export const p = (t: string) => `<p style="margin:0;font-size:17px;line-height:1.55">${t}</p>`;
export const box = (title: string, lines: string[]) => `<div class="fig2"><div style="display:flex;flex-direction:column;gap:6px"><b>${title}</b>${lines.map((l) => `<div class="math" style="font-size:19px">${l}</div>`).join('')}</div></div>`;
export const trap = (t: string) => `<div class="fig2" style="border-left:4px solid #DC2626;padding-left:12px"><b style="color:#DC2626">Pozor, chyták</b><div style="margin-top:4px">${t}</div></div>`;
export const mem = (t: string) => `<div class="fig2" style="border-left:4px solid #16A34A;padding-left:12px"><b style="color:#16A34A">Zapamatuj si</b><div style="margin-top:4px">${t}</div></div>`;
export const iy: string[] = ['i', 'y'];

/** Blok „chytáky z Cermatu“: každý chyták je dvojice [co se píše / ptá, jak to je]. */
export const traps = (title: string, items: [string, string][]) => `<div class="fig2" style="border-left:4px solid #DC2626;padding-left:12px"><b style="color:#DC2626">${title}</b><div style="margin-top:6px;display:flex;flex-direction:column;gap:6px">${items.map(([a, b]) => `<div><b>${a}</b><br>${b}</div>`).join('')}</div></div>`;
/** Nadpis menší části uvnitř kroku. */
export const sub = (t: string) => `<p style="margin:6px 0 0;font-size:18px"><b>${t}</b></p>`;
