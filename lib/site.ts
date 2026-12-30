// Údaje o provozovateli a slibech na jednom místě. Prázdný řetězec = hodnota zatím chybí a věta s ní se na webu nezobrazí.
export const SITE = {
  email: 'info@prijato.eu',
  ico: '30419492',
  telefon: '+420 732 729 709', // GoPay ho na webu vyžaduje; prázdný = nezobrazí se
  prodej: false, // true = platby zapnuté; platí jen s vyplněným IČO (viz PRODEJ níž)
  provozovatel: 'Lukáš Mareš',
  sidlo: 'Kaplická 847/59, 140 00 Praha', // sídlo podnikání
  zakladatel: 'Lukáš Mareš',
  zakladatelFoto: '', // cesta ke kulaté fotce zakladatele (např. /img/zakladatel.jpg); prázdné = iniciály
  vraceniDni: 30, // vrácení peněz: do 30 dnů od zaplacení (stejné číslo bere webhook plateb, viz lib/billing.ts)
  douceniKc: '400–600', // cena hodiny doučování pro srovnání
} as const;

/** Prodává se, jen když je prodej zapnutý a je vyplněné IČO. Jinak se místo platby nabízí „dejte mi vědět o spuštění“. */
export const PRODEJ: boolean = (SITE.prodej as boolean) && (SITE.ico as string) !== '';
/** Provozovatel jednou větou do podmínek a zásad. */
export const PROVOZOVATEL = [SITE.provozovatel, SITE.ico && `IČO ${SITE.ico}`, SITE.sidlo].filter(Boolean).join(', ');

/** Pevná mezera za jednopísmennými předložkami a spojkami (k, s, v, z, o, u, a, i), aby nezůstaly na konci řádku,
 *  a mezi číslem a jednotkou („20 %“, „92 bodů“, „790 Kč“). */
export const nb = (s: string) => s
  .replace(/(?<=^|[\s(„])([ksvzouaiKSVZOUAI])\s+/g, '$1\u00a0')
  .replace(/(\d)\s+(?=%|Kč|b\.|bod|minut|min\b|dn|úloh|test)/g, '$1\u00a0');
