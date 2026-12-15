/** Zdarma je každá lekce X.1 (a vstupní test). Ostatní vyžadují balíček. */
export const isFreeLesson = (id: string) => /\.1$/.test(id);

/**
 * Výchozí stav zámků, když není nastavená proměnná PAYWALL.
 * DOČASNĚ ZAPNUTO, ať jde zamčenou verzi prohlédnout v náhledu na Vercelu. Po prohlídce vrátit na false.
 * Proměnná PAYWALL má vždy přednost: PAYWALL=1 zapne, PAYWALL=0 vypne.
 */
export const PAYWALL_DEFAULT = true;
export const paywallOn = (env: Record<string, string | undefined> = process.env) =>
  env.PAYWALL === '1' ? true : env.PAYWALL === '0' ? false : PAYWALL_DEFAULT;
