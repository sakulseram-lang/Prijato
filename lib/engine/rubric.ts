// Bodování konstrukčních úloh (typ `self`). Z textu `ai` ("… 3 b = oba trojúhelníky správně; 2 b = jen jeden; 0 b = jinak.")
// vytáhne, za co je kolik bodů. Žák podle toho po testu sám ohodnotí svoje rýsování.
export type RubricLevel = { pts: number; text: string };

export function parseRubric(ai: string | undefined): RubricLevel[] {
  if (!ai) return [];
  const start = ai.search(/\d+ b = /);
  if (start < 0) return [];
  const levels: RubricLevel[] = [];
  for (const part of ai.slice(start).split(/;\s*(?=\d+ b = )/)) {
    const m = part.match(/^(\d+) b = ([\s\S]*?)\.?\s*$/);
    if (m) levels.push({ pts: +m[1], text: m[2].trim() });
  }
  return levels.sort((a, b) => b.pts - a.pts);
}

export const bodu = (n: number) => (n === 1 ? 'bod' : n >= 2 && n <= 4 ? 'body' : 'bodů');

/** Bodování úlohy: z textu `ai`; úlohy bez něj (generované testy nanečisto) dostanou obecné bodování podle tématu a počtu bodů. */
export function rubricFor(t: { ai?: string; topic: string; pts: number }): RubricLevel[] {
  const r = parseRubric(t.ai);
  if (r.length) return r;
  const what = /Thales|Thalet/i.test(t.topic) ? 'Thaletova kružnice nad přeponou i pravý úhel u vrcholu C' : /trojúhelník/i.test(t.topic) ? 'trojúhelník narýsovaný přesně podle zadání, vidět pomocné čáry (osa, výška)' : 'konstrukce narýsovaná přesně podle zadání, vidět pomocné čáry';
  if (t.pts === 2) return [{ pts: 2, text: `${what}, vrcholy popsané` }, { pts: 1, text: 'drobná nepřesnost, chybí popis nebo pomocná čára' }, { pts: 0, text: 'jinak' }];
  return Array.from({ length: t.pts + 1 }, (_, k) => t.pts - k).map((p) => ({ pts: p, text: p === t.pts ? `${what}, vše popsané` : p === 0 ? 'jinak' : `část konstrukce správně (${p} z ${t.pts})` }));
}
