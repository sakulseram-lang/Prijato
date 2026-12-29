// Krátký test na úvod: 5 vlastních úloh bez e-mailu a bez účtu. Odpovědi smí být v prohlížeči, nic placeného tu není.
export type QuickTask = {
  sub: 'ma' | 'cz'; tema: string; q: string; opts: string[];
  /** index správné možnosti */ ok: number;
  /** vysvětlení krok za krokem */ why: string[];
};
export const QUICK: QuickTask[] = [
  { sub: 'ma', tema: 'Zlomky', q: 'Vypočítejte: 5/6 − 1/2 · 1/3', opts: ['1/9', '2/3', '4/9', '1/2'], ok: 1,
    why: ['Násobení má přednost: 1/2 · 1/3 = 1/6.', 'Teprve pak odečítáme: 5/6 − 1/6 = 4/6.', 'Zkrátíme dvěma: 4/6 = 2/3.'] },
  { sub: 'cz', tema: 'Shoda přísudku s podmětem', q: 'Ve které větě je pravopisná chyba?', opts: ['Psi štěkali celou noc.', 'Holky se tomu vtipu smály.', 'Auta stály před školou.', 'Stromy se ohýbaly ve větru.'], ok: 2,
    why: ['Podmět je „auta“, to je střední rod.', 'Ve středním rodě množného čísla se píše -a.', 'Správně: Auta stála před školou.'] },
  { sub: 'ma', tema: 'Procenta', q: 'Mikina stojí po slevě 20 % celkem 960 Kč. Kolik stála před slevou?', opts: ['1 152 Kč', '980 Kč', '1 160 Kč', '1 200 Kč'], ok: 3,
    why: ['960 Kč je 80 % původní ceny, ne 100 %.', '1 % je 960 : 80 = 12 Kč.', '100 % je 12 · 100 = 1 200 Kč.'] },
  { sub: 'cz', tema: 'Slovní druhy', q: 'Ve které větě je slovo „kolem“ předložka?', opts: ['Auto jen projelo kolem.', 'Procházeli jsme se kolem řeky.', 'Nikdo kolem nebyl.', 'Bouchl se kolem do nohy.'], ok: 1,
    why: ['Předložka stojí před jménem a pojí se s pádem: kolem (koho, čeho) řeky.', '„Projelo kolem“ a „nikdo kolem“ jsou příslovce, za nimi žádné jméno není.', '„Bouchl se kolem“ je podstatné jméno kolo v 7. pádě.'] },
  { sub: 'ma', tema: 'Trojčlenka', q: 'Tři stejně rychlí malíři vymalují školu za 8 hodin. Za jak dlouho ji vymalují čtyři?', opts: ['za 6 hodin', 'za 10 hodin a 40 minut', 'za 7 hodin', 'za 4 hodiny'], ok: 0,
    why: ['Víc malířů znamená méně hodin, je to nepřímá úměra.', 'Celá práce zabere 3 · 8 = 24 hodin jednoho malíře.', 'Čtyři malíři: 24 : 4 = 6 hodin.'] },
];
