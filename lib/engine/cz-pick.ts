// Výběr jedné úlohy z banku češtiny pro denní procvičování. Čistá funkce, běží na serveru (banka se do prohlížeče neposílá).
export type CzLevel = 'L' | 'S' | 'T';
export type CzQ = { q: string; o: string[]; c: number; why: string; lvl?: CzLevel };
export type CzTask = { q: string; o: string[]; c: number; why: string; key: string; lvl?: CzLevel };

/** Pořadí úrovní podle blízkosti k požadované: když na ní nic není, vezme se nejbližší. */
const NEAR: Record<CzLevel, CzLevel[]> = { L: ['L', 'S', 'T'], S: ['S', 'L', 'T'], T: ['T', 'S', 'L'] };

export const czHash = (t: string) => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };

/**
 * Úloha z banku: nedávno ukázané (`seen`) se vynechají, možnosti se zamíchají. Prázdný bank = undefined.
 * `level`: požadovaná úroveň. Nejdřív nová úloha té úrovně, pak nová z nejbližší úrovně, a když už byly všechny, opakuje se. Úlohy bez úrovně se berou jako poslední záloha.
 */
export function pickCz(bank: readonly CzQ[], id: string, seen: ReadonlySet<string>, rnd: () => number = Math.random, level?: CzLevel): CzTask | undefined {
  if (!bank.length) return undefined;
  const fresh = bank.filter((b) => !seen.has(`${id}:${czHash(b.q)}`));
  const byLevel = (list: readonly CzQ[]) => { for (const l of level ? NEAR[level] : []) { const x = list.filter((b) => b.lvl === l); if (x.length) return x; } return list; };
  const pool = byLevel(fresh.length ? fresh : bank);
  const b = pool[Math.floor(rnd() * pool.length)];
  const o = [...b.o];
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return { q: b.q, o, c: o.indexOf(b.o[b.c]), why: b.why, key: `${id}:${czHash(b.q)}`, ...(b.lvl ? { lvl: b.lvl } : {}) };
}
