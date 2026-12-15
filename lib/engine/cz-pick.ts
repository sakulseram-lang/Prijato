// Výběr jedné úlohy z banku češtiny pro denní procvičování. Čistá funkce, běží na serveru (banka se do prohlížeče neposílá).
export type CzQ = { q: string; o: string[]; c: number; why: string };
export type CzTask = { q: string; o: string[]; c: number; why: string; key: string };

export const czHash = (t: string) => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };

/** Úloha z banku: nedávno ukázané (`seen`) se vynechají, možnosti se zamíchají. Prázdný bank = undefined. */
export function pickCz(bank: readonly CzQ[], id: string, seen: ReadonlySet<string>, rnd: () => number = Math.random): CzTask | undefined {
  if (!bank.length) return undefined;
  const fresh = bank.filter((b) => !seen.has(`${id}:${czHash(b.q)}`));
  const pool = fresh.length ? fresh : bank;
  const b = pool[Math.floor(rnd() * pool.length)];
  const o = [...b.o];
  for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return { q: b.q, o, c: o.indexOf(b.o[b.c]), why: b.why, key: `${id}:${czHash(b.q)}` };
}
