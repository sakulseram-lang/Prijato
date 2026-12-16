// Modulové testy z češtiny (14–15 bodů, typy úloh a chytáky podle Cermatu). Úlohy a věty jsou naše, ne z testů Cermatu.
import type { TestDef } from '@/lib/engine/grade';
import { tMc, tTxt, tYn } from './build';
import { CZ_TESTS_456 } from './tests456';

const YN = { A: 'ANO', N: 'NE' } as const;
const note = (n: number) => `Test z modulu, ${n} bodů. Výběr, ANO/NE a doplnění. Doporučení: pod polovinou bodů si zopakuj lekce, ve kterých jsi chyboval.`;
const stmt = (t: string) => `<b>Tvrzení:</b> ${t}`;

/* ───────── Modul 1 · Pravopis (15 b) ───────── */
const TXT1 = '<blockquote style="margin:0 0 8px;padding:10px 14px;border-left:4px solid #DC2626;background:var(--soft)"><b>(1)</b> Po dešti byli cesty rozmočené. <b>(2)</b> Na louce se pásli koně, kozi a ovce. <b>(3)</b> Sprostředkoval nám výhodnou koupi. <b>(4)</b> Babička dala mě malý dárek.</blockquote>';
const cj1: TestDef = {
  key: 'cj1', num: '1', name: 'Pravopis', full: 'Test z modulu Pravopis', col: '#DC2626', min: 20, note: note(15), fixed: false,
  tasks: [
    tTxt({ id: 'A1', les: 'c1.3', topic: 'Shoda přísudku', q: `${TXT1}V každé z vět <b>(1)–(4)</b> je jedna pravopisná chyba. Ve větě <b>(1)</b> napiš správně slovo, které je chybně.`, exp: 'Cesty jsou ženského rodu, píšeme <b>byly</b>.' }, ['byly']),
    tTxt({ id: 'A2', les: 'c1.2', topic: 'Koncovky y/i', q: `${TXT1}Ve větě <b>(2)</b> napiš správně slovo, které je chybně.`, exp: 'Koza je ženský rod, v množném čísle <b>kozy</b>.' }, ['kozy']),
    tTxt({ id: 'A3', les: 'c1.4', topic: 'Předpony s-, z-', q: `${TXT1}Ve větě <b>(3)</b> napiš správně slovo, které je chybně.`, exp: 'Správně <b>zprostředkoval</b> (z-).' }, ['zprostředkoval']),
    tTxt({ id: 'A4', les: 'c1.5', topic: 'Mě, mně', q: `${TXT1}Ve větě <b>(4)</b> napiš správně slovo, které je chybně.`, exp: 'Dala komu? <b>mně</b> (3. pád).' }, ['mně']),
    tMc({ id: 'B1', les: 'c1.4', topic: 'Předpony s-, z-', q: 'Která věta <b>není</b> zapsána pravopisně správně?', exp: 'Správně <b>zpoplatnili</b> (z-).' },
      ['Zpestřili jsme večer hudbou.', 'Sjednali jsme schůzku na zítra.', 'Spoplatnili parkoviště u nádraží.', 'Sbírali jsme houby v lese.'], 'Spoplatnili parkoviště u nádraží.'),
    tMc({ id: 'B2', les: 'c1.5', topic: 'Dvojí n', q: 'Která věta <b>není</b> zapsána pravopisně správně?', exp: 'Správně <b>skleněný</b>.' },
      ['Na stole stála kamenná váza.', 'V obchodě koupil sklenný pohár.', 'Bydleli jsme v dřevěné chatě.', 'Cesta vedla přes vápenný lom.'], 'V obchodě koupil sklenný pohár.'),
    tMc({ id: 'B3', les: 'c1.5', topic: 'Mě, mně', q: 'Která věta <b>není</b> zapsána pravopisně správně?', exp: 'Věřit komu? <b>mně</b> (3. pád).' },
      ['Dej mi na chvíli svůj sešit.', 'Zeptala se mě na cestu.', 'Babička věřila mě i bratrovi.', 'Mluvil o mně hezky.'], 'Babička věřila mě i bratrovi.'),
    tMc({ id: 'B4', les: 'c1.6', topic: 'Velká písmena', q: 'Která věta <b>není</b> zapsána pravopisně správně?', exp: 'Správně <b>Černému moři</b> (velké je jen první slovo).' },
      ['Žijí na Slovensku.', 'Letos pojedeme k Černému Moři.', 'Řeka Vltava teče Prahou.', 'V létě jsme byli v Krkonoších.'], 'Letos pojedeme k Černému Moři.'),
    tYn({ id: 'C1', les: 'c1.7', topic: 'Pravopis souvětí', q: stmt('Souvětí <i>Když zpozoroval, že se blíží bouře, sbalil stan a spěchal domů.</i> je zapsáno pravopisně správně.'), exp: 'Ano, v souvětí není chyba.' }, 'A'),
    tYn({ id: 'C2', les: 'c1.5', topic: 'Pravopis souvětí', q: stmt('Souvětí <i>Vyšel na vrchol, kde se rozhlídl po okolí.</i> je zapsáno pravopisně správně.'), exp: 'Ne, správně <b>rozhlédl</b>.' }, 'N'),
    tYn({ id: 'C3', les: 'c1.3', topic: 'Pravopis souvětí', q: stmt('Souvětí <i>Sestry se vrátily z výletu a vyprávěly nám o vysokých horách.</i> je zapsáno pravopisně správně.'), exp: 'Ano, shoda je správná (sestry vrátily, vyprávěly).' }, 'A'),
    tYn({ id: 'C4', les: 'c1.3', topic: 'Pravopis souvětí', q: stmt('Souvětí <i>Četli jsme novou knihu, ale některé stránky byli poškozené.</i> je zapsáno pravopisně správně.'), exp: 'Ne, stránky jsou ženského rodu, správně <b>byly</b>.' }, 'N'),
    tMc({ id: 'D1', les: 'c1.1', topic: 'Vyjmenovaná slova', q: 'Doplň i/y: Potok byl b_strý a studený.', exp: 'Bystrý, píšeme <b>y</b> (vyjmenované slovo <i>bystrý</i>, na rozdíl od bistro).' }, ['y', 'i'], 'y'),
    tMc({ id: 'D2', les: 'c1.5', topic: 'Mě, mně', q: 'Doplň: Kamarád pomohl ____ s úkolem.', exp: 'Pomohl komu? <b>mně</b> (3. pád).' }, ['mně', 'mě'], 'mně'),
    tMc({ id: 'D3', les: 'c1.1', topic: 'Předpony vy-, vý-', q: 'Doplň: Večer jsme se vrátili z v_letu.', exp: 'Výlet: předpona vý- (od vy- + let), píšeme <b>ý</b>.' }, ['ý', 'y'], 'ý'),
    tTxt({ id: 'E1', les: 'c1.3', topic: 'Shoda přísudku', q: 'Doplň sloveso <b>v závorce</b> v minulém čase: Několik žáků (přijít) pozdě.', exp: 'Po slově <b>několik</b> stojí přísudek ve středním rodu: <b>přišlo</b>.' }, ['přišlo']),
    tTxt({ id: 'E2', les: 'c1.3', topic: 'Shoda přísudku', q: 'Doplň sloveso <b>v závorce</b> v minulém čase: Zapomnětlivost a roztržitost (způsobit) potíže.', exp: 'Podmětem jsou dvě slova ženského rodu v množném čísle: <b>způsobily</b>.' }, ['způsobily']),
  ],
};

/* ───────── Modul 2 · Tvarosloví (14 b) ───────── */
const S2 = '<i>„Anna dala sestře knihu o hradech a potom odešla s bratrem.“</i>';
const cj2: TestDef = {
  key: 'cj2', num: '2', name: 'Tvarosloví', full: 'Test z modulu Tvarosloví', col: '#DC2626', min: 20, note: note(14), fixed: false,
  tasks: [
    tMc({ id: 'A1', les: 'c2.1', topic: 'Slovní druhy', q: 'Jaký slovní druh je slovo „se“ ve větě „Šli jsme se sestrou do města“?', exp: 'Nahradíš ho „s“ (s sestrou), je to <b>předložka</b>.' }, ['předložka', 'zájmeno', 'sloveso', 'částice'], 'předložka'),
    tMc({ id: 'A2', les: 'c2.1', topic: 'Slovní druhy', q: 'Jaký slovní druh je slovo „jí“ ve větě „Dám jí knihu“?', exp: 'Dám komu? Je to <b>zájmeno</b> ona ve 3. pádě.' }, ['zájmeno', 'sloveso', 'předložka', 'příslovce'], 'zájmeno'),
    tTxt({ id: 'B1', les: 'c2.2', topic: 'Pády', q: `Ze věty ${S2} vypiš podstatné jméno ve <b>3. pádě</b>.`, exp: 'Dala komu? <b>sestře</b>.' }, ['sestře']),
    tTxt({ id: 'B2', les: 'c2.2', topic: 'Pády', q: `Ze věty ${S2} vypiš podstatné jméno ve <b>4. pádě</b>.`, exp: 'Dala co? <b>knihu</b>.' }, ['knihu']),
    tTxt({ id: 'B3', les: 'c2.2', topic: 'Pády', q: `Ze věty ${S2} vypiš podstatné jméno ve <b>6. pádě</b>.`, exp: 'O čem? <b>hradech</b>.' }, ['hradech']),
    tTxt({ id: 'B4', les: 'c2.2', topic: 'Pády', q: `Ze věty ${S2} vypiš podstatné jméno v <b>7. pádě</b>.`, exp: 'S kým? <b>bratrem</b>.' }, ['bratrem']),
    tTxt({ id: 'C1', les: 'c2.5', topic: 'Číslovky', q: 'Napiš náležitý spisovný tvar slova v závorce: Mluvil jsem s (oba) bratry.', exp: '7. pád: <b>oběma</b>.' }, ['oběma']),
    tTxt({ id: 'C2', les: 'c2.7', topic: 'Spisovné tvary', q: 'Napiš náležitý spisovný tvar slova v závorce: Zúčastnili jsme se kurzu (zaměřený) na pravopis.', exp: '2. pád mužského rodu: <b>zaměřeného</b>.' }, ['zaměřeného']),
    tMc({ id: 'D1', les: 'c2.2', topic: 'Vzory', q: 'Které podstatné jméno se skloňuje podle vzoru <b>píseň</b>?', exp: 'Koupel, 2. pád koupele. Ostatní mají jiný vzor.' }, ['koupel', 'žena', 'hrad', 'kuře'], 'koupel'),
    tMc({ id: 'D2', les: 'c2.3', topic: 'Pomnožná jména', q: 'Které podstatné jméno je pomnožné?', exp: 'Jednotné číslo „dveř“ neexistuje.' }, ['dveře', 'toxiny', 'stoly', 'okna'], 'dveře'),
    tMc({ id: 'D3', les: 'c2.4', topic: 'Stupňování', q: 'Který tvar je 3. stupněm přídavného jména „dobrý“?', exp: 'dobrý – lepší – <b>nejlepší</b>.' }, ['nejlepší', 'nejdobřejší', 'lepší', 'nejlépe'], 'nejlepší'),
    tMc({ id: 'D4', les: 'c2.6', topic: 'Vid slovesa', q: 'Které sloveso je dokonavé?', exp: 'Dokonavé: co udělat? <b>koupit</b>.' }, ['koupit', 'kupovat', 'nakupovat', 'kupuji'], 'koupit'),
    tYn({ id: 'E1', les: 'c2.3', topic: 'Nesklonná jména', q: stmt('Slovo „kupé“ je nesklonné podstatné jméno.'), exp: 'Ano, tvar se nemění.' }, 'A'),
    tYn({ id: 'E2', les: 'c2.2', topic: 'Vzory', q: stmt('Množné číslo od slova „kuře“ je „kuřeta“.'), exp: 'Ne, správně <b>kuřata</b>.' }, 'N'),
    tYn({ id: 'E3', les: 'c2.4', topic: 'Krátké tvary', q: stmt('Tvar „stár“ je krátký tvar přídavného jména.'), exp: 'Ano, krátký tvar od <i>starý</i>.' }, 'A'),
    tYn({ id: 'E4', les: 'c2.3', topic: 'Pomnožná jména', q: stmt('Slovo „dveře“ má jednotné číslo „dveř“.'), exp: 'Ne, je pomnožné.' }, 'N'),
  ],
};

/* ───────── Modul 3 · Skladba (14 b) ───────── */
const cj3: TestDef = {
  key: 'cj3', num: '3', name: 'Skladba', full: 'Test z modulu Skladba', col: '#DC2626', min: 20, note: note(14), fixed: false,
  tasks: [
    tTxt({ id: 'A1', les: 'c3.1', topic: 'Skladební dvojice', q: 'Ze věty <i>„Večer přijel z Prahy strýc.“</i> vypiš základní skladební dvojici (podmět a přísudek).', exp: 'Podmět <b>strýc</b>, přísudek <b>přijel</b>.' }, ['strýc přijel', 'přijel strýc']),
    tTxt({ id: 'A2', les: 'c3.1', topic: 'Skladební dvojice', q: 'Ze věty <i>„Dolů se kutálela červená koule.“</i> vypiš základní skladební dvojici (podmět a přísudek).', exp: 'Podmět <b>koule</b>, přísudek <b>se kutálela</b>.' }, ['koule se kutálela', 'se kutálela koule']),
    tTxt({ id: 'A3', les: 'c3.1', topic: 'Podmět', q: 'Ve větě <i>„Zapomnětlivost a roztržitost způsobily potíže.“</i> vypiš podmět.', exp: 'Podmět je několikanásobný: <b>zapomnětlivost a roztržitost</b>.' }, ['zapomnětlivost a roztržitost']),
    tMc({ id: 'B1', les: 'c3.4', topic: 'Vedlejší věty', q: 'Jaký druh vedlejší věty je: <i>Přišel jsem, abych ti pomohl.</i>', exp: 'Proč? Aby pomohl: <b>účelová</b>.' }, ['účelová', 'příčinná', 'časová', 'podmínková'], 'účelová'),
    tMc({ id: 'B2', les: 'c3.4', topic: 'Vedlejší věty', q: 'Jaký druh vedlejší věty je: <i>Zůstali jsme doma, protože pršelo.</i>', exp: 'Proč? Protože pršelo: <b>příčinná</b>.' }, ['příčinná', 'účelová', 'časová', 'přípustková'], 'příčinná'),
    tMc({ id: 'B3', les: 'c3.4', topic: 'Vedlejší věty', q: 'Jaký druh vedlejší věty je: <i>Ačkoli pršelo, šli jsme ven.</i>', exp: 'Přes jakou překážku? <b>přípustková</b>.' }, ['přípustková', 'příčinná', 'časová', 'podmínková'], 'přípustková'),
    tMc({ id: 'C1', les: 'c3.5', topic: 'Významové poměry', q: 'Jaký je významový poměr mezi větami: <i>Chtěl jít ven, ale pršelo.</i>', exp: 'Ale značí rozpor: <b>odporovací</b>.' }, ['odporovací', 'slučovací', 'vylučovací', 'stupňovací'], 'odporovací'),
    tMc({ id: 'C2', les: 'c3.5', topic: 'Významové poměry', q: 'Jaký je významový poměr mezi větami: <i>Přišel pozdě, a proto zmeškal začátek.</i>', exp: 'A proto = důsledek: <b>důsledkový</b>.' }, ['důsledkový', 'slučovací', 'příčinný', 'odporovací'], 'důsledkový'),
    tMc({ id: 'D1', les: 'c3.6', topic: 'Interpunkce', q: 'Ve kterém větném celku <b>není</b> správně zapsána interpunkce?', exp: 'Vložená věta má mít dvě čárky: <i>Muž, který stál u dveří, odešel.</i>' },
      ['Vím, že přijdeš, ale nevím, kdy.', 'Muž, který stál u dveří odešel.', 'Přišel pozdě, a proto zmeškal začátek.', 'Slunce svítilo a ptáci zpívali.'], 'Muž, který stál u dveří odešel.'),
    tMc({ id: 'D2', les: 'c3.6', topic: 'Interpunkce', q: 'Ve kterém větném celku <b>není</b> správně zapsána interpunkce?', exp: 'Za úvodním příslovečným určením čárka není.' },
      ['Po ukončení studia, nastoupil do firmy.', 'Petře, pojď sem!', 'Je vyšší, než jsem čekal.', 'Koupil chléb, mléko, máslo a sýr.'], 'Po ukončení studia, nastoupil do firmy.'),
    tMc({ id: 'F', les: 'c3.3', topic: 'Souvětí', q: 'Kolik vět má souvětí: <i>Když zazvonilo, žáci vyšli ven a šli domů.</i>', exp: 'Přísudky: zazvonilo, vyšli, šli, tedy <b>tři</b> věty.' }, ['tři', 'dvě', 'čtyři', 'jedna'], 'tři'),
    tYn({ id: 'E1', les: 'c3.3', topic: 'Věta jednoduchá', q: stmt('Věta <i>Chci jít domů.</i> je věta jednoduchá.'), exp: 'Ano, „chci jít“ je jeden složený přísudek.' }, 'A'),
    tYn({ id: 'E2', les: 'c3.3', topic: 'Souvětí', q: stmt('Souvětí <i>Řekl, že přijde, ale nepřišel.</i> má dvě věty.'), exp: 'Ne, má <b>tři</b> věty (řekl, přijde, nepřišel).' }, 'N'),
    tYn({ id: 'E3', les: 'c3.3', topic: 'Věta jednoduchá', q: stmt('Věta <i>Anna a Petr přišli.</i> je souvětí.'), exp: 'Ne, je to věta jednoduchá s několikanásobným podmětem.' }, 'N'),
    tYn({ id: 'E4', les: 'c3.2', topic: 'Příslovečné určení', q: stmt('Ve větě <i>Zítra odjedeme na hory.</i> je slovo „zítra“ příslovečné určení času.'), exp: 'Ano, zítra odpovídá na otázku kdy?.' }, 'A'),
    tTxt({ id: 'G', les: 'c3.1', topic: 'Přísudek', q: 'Ve větě <i>„Chci ještě napsat úkol.“</i> vypiš přísudek.', exp: 'Složený přísudek: <b>chci napsat</b>.' }, ['chci napsat', 'chci ještě napsat']),
  ],
};

export const CZ_TESTS: Record<string, TestDef> = { cj1, cj2, cj3, ...CZ_TESTS_456 };
export const CZ_MODULE_TEST: Record<string, string> = { '1': 'cj1', '2': 'cj2', '3': 'cj3', '4': 'cj4', '5': 'cj5', '6': 'cj6' };
