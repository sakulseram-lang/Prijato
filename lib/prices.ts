// Ceny balíčků na jednom místě (Kč, jednorázově do přijímaček). Bere je úvodní stránka, ceník, nabídky i podmínky.
export const PRICE = { ma: 490, cz: 490, komplet: 790 } as const;
/** 790 → „790“, 1490 → „1 490“ (s pevnou mezerou). */
export const kc = (n: number) => n.toLocaleString('cs-CZ').replace(/\s/g, '\u00a0');
