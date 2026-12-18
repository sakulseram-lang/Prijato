// Údaje o provozovateli a slibech na jednom místě. Prázdný řetězec = hodnota zatím chybí a věta s ní se na webu nezobrazí.
export const SITE = {
  email: 'info@prijato.eu',
  ico: '', // IČO zatím není
  provozovatel: '', // jméno provozovatele (osoba nebo firma) zatím chybí
  zakladatel: '', // jméno zakladatele zatím chybí: řádek se zakladatelem v úvodu se nezobrazí
  zakladatelFoto: '', // cesta ke kulaté fotce zakladatele (např. /img/zakladatel.jpg); prázdné = zatím prázdné kolečko
  vraceniDni: 7, // vrácení peněz: do 7 dnů od zaplacení (stejné číslo bere webhook plateb, viz lib/billing.ts)
  douceniKc: '400–600', // cena hodiny doučování pro srovnání
} as const;

/** Pevná mezera za jednopísmennými předložkami a spojkami (k, s, v, z, o, u, a, i), aby nezůstaly na konci řádku,
 *  a mezi číslem a jednotkou („20 %“, „92 bodů“, „790 Kč“). */
export const nb = (s: string) => s
  .replace(/(?<=^|[\s(„])([ksvzouaiKSVZOUAI])\s+/g, '$1\u00a0')
  .replace(/(\d)\s+(?=%|Kč|b\.|bod|minut|min\b|dn|úloh|test)/g, '$1\u00a0');
