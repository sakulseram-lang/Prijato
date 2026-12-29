/** Zdarma je každá lekce X.1 (a vstupní test). Ostatní vyžadují balíček. */
export const isFreeLesson = (id: string) => /\.1$/.test(id);
/** Úplně otevřená je první lekce matiky i češtiny (1.1): bez e-mailu, ať si ji návštěvník vyzkouší hned. */
export const isOpenLesson = (id: string) => id === '1.1';

/**
 * Výchozí stav zámků, když není nastavená proměnná PAYWALL.
 * DOČASNĚ ZAPNUTO, ať jde zamčenou verzi prohlédnout v náhledu na Vercelu. Po prohlídce vrátit na false.
 * Proměnná PAYWALL má vždy přednost: PAYWALL=1 zapne, PAYWALL=0 vypne.
 */
export const PAYWALL_DEFAULT = true;
export const paywallOn = (env: Record<string, string | undefined> = process.env) =>
  env.PAYWALL === '1' ? true : env.PAYWALL === '0' ? false : PAYWALL_DEFAULT;

/** Jaký balíček test vyžaduje: null = zdarma (vstupní test z matiky i z češtiny), 'ma' matematika, 'cz' čeština (klíče cj*). Souhrnný test chce oba. */
export type Need = null | 'ma' | 'cz' | 'both';
export const testNeed = (key: string): Need => (key === 'vstup' || key === 'cjvstup' ? null : key.startsWith('cj') ? 'cz' : 'ma');
/** Má uživatel s těmito balíčky nárok na to, co `need` vyžaduje? */
export const meets = (need: Need, has: { ma: boolean; cz: boolean }) => need === null || (need === 'both' ? has.ma && has.cz : has[need]);
