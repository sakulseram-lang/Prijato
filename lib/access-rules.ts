/** Zdarma je každá lekce X.1 (a vstupní test). Ostatní vyžadují balíček. */
export const isFreeLesson = (id: string) => /\.1$/.test(id);
/** Zámky se zapínají proměnnou PAYWALL=1 (až budou hotové platby). Bez ní je vše otevřené. */
export const paywallOn = (env: Record<string, string | undefined> = process.env) => env.PAYWALL === '1';
