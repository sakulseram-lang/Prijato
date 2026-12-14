export type CzQ = { q: string; o: string[]; c: number; why: string };
export type CzStep = { title: string; heading: string; html: string; examples: { typ: string; q: string; z: string; s: [string, string][]; r: string }[] };
export type CzLesson = { id: string; name: string; steps: CzStep[]; bank: CzQ[] };

// pomocné funkce na HTML výkladu (obsah je náš, ne od uživatele)
export const p = (t: string) => `<p style="margin:0;font-size:17px;line-height:1.55">${t}</p>`;
export const box = (title: string, lines: string[]) => `<div class="fig2"><div style="display:flex;flex-direction:column;gap:6px"><b>${title}</b>${lines.map((l) => `<div class="math" style="font-size:19px">${l}</div>`).join('')}</div></div>`;
export const trap = (t: string) => `<div class="fig2" style="border-left:4px solid #DC2626;padding-left:12px"><b style="color:#DC2626">Pozor, chyták</b><div style="margin-top:4px">${t}</div></div>`;
export const mem = (t: string) => `<div class="fig2" style="border-left:4px solid #16A34A;padding-left:12px"><b style="color:#16A34A">Zapamatuj si</b><div style="margin-top:4px">${t}</div></div>`;
export const iy: string[] = ['i', 'y'];
