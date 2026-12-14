// Logika kartiček na opakování (styl „flashcards“): jedno kolo = projít všechny kartičky a označit je.
export type RawCard = [string, string, string]; // otázka, odpověď, vysvětlení (HTML z vlastního obsahu)
export type Item = { key: string; lesson: string; q: string; a: string; why: string };
export type Round = { items: Item[]; i: number; known: string[]; learning: string[] };

const lessonNo = (id: string) => id.split('.').map(Number);
export const sortLessons = (ids: string[]) =>
  [...ids].sort((x, y) => { const a = lessonNo(x), b = lessonNo(y); return a[0] - b[0] || a[1] - b[1]; });

/** Z dat KARTY udělá ploché pole; `lesson` vybere jednu lekci, jinak se vezmou všechny. */
export function buildItems(all: Record<string, RawCard[]>, lesson?: string): Item[] {
  const ids = lesson ? (all[lesson] ? [lesson] : []) : sortLessons(Object.keys(all));
  return ids.flatMap((id) => all[id].map(([q, a, why], n) => ({ key: `${id}#${n}`, lesson: id, q, a, why })));
}

/** Fisher–Yates; `rng` jde dosadit kvůli testům. */
export function shuffle<T>(arr: readonly T[], rng: () => number = Math.random): T[] {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

export const startRound = (items: Item[]): Round => ({ items, i: 0, known: [], learning: [] });
export const isDone = (r: Round) => r.i >= r.items.length;
export const current = (r: Round): Item | undefined => r.items[r.i];

/** Označí aktuální kartičku a posune se dál. Po dokončení kola nedělá nic. */
export function mark(r: Round, knew: boolean): Round {
  const it = current(r);
  if (!it) return r;
  return { ...r, i: r.i + 1, known: knew ? [...r.known, it.key] : r.known, learning: knew ? r.learning : [...r.learning, it.key] };
}

/** Krok zpět: vrátí předchozí kartičku a zruší její označení. */
export function back(r: Round): Round {
  if (r.i === 0) return r;
  const key = r.items[r.i - 1].key;
  return { ...r, i: r.i - 1, known: r.known.filter((k) => k !== key), learning: r.learning.filter((k) => k !== key) };
}

/** Kartičky, které v kole nešly („Nevěděl jsem“), pro další kolo. */
export const toRepeat = (r: Round): Item[] => r.items.filter((it) => r.learning.includes(it.key));
