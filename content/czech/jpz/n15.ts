// Test nanečisto z češtiny 15. Stejná stavba jako test 3, nové texty a úlohy.
import { match, mc, multi, ord, tbl, test, txt, verse, vt, yn, zsd } from './kit';

const RUCE = vt('Výchozí text k úlohám 1–3', `${verse(`Dědovy ruce jsou drsné
jak kůra starého dubu,
opravily židli i plot
a zasadily mi jabloň.

Dědovy ruce jsou pomalé,
už se jim třesou prsty,
ale když mě pohladí,
jsou nejjemnější na světě.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const ROZHLEDNA = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Rozhledna na Lysé hoře byla postavena v roce 1905 ze dřeva. V roce 1990 ji kvůli špatnému stavu zbourali a o deset let později postavili novou z oceli. Je vysoká 30 metrů a vede na ni 152 schodů.<br><b>(2)</b> Za dobré viditelnosti je z ní vidět až na Sněžku. Údajně jsou odtud vidět i Alpy, to se ale zatím nikomu nepodařilo vyfotit.<br><b>(3)</b> ${tbl([['Období', 'Otevřeno', 'Vstupné dospělí', 'Vstupné děti'], ['duben–červen', '9–17 h', '60 Kč', '30 Kč'], ['červenec–srpen', '9–19 h', '60 Kč', '30 Kč'], ['září–říjen', '10–16 h', '60 Kč', '30 Kč'], ['listopad–březen', 'zavřeno', '–', '–']])}<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const DIVADLO = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br><b>(1)</b> Ema měla ve školním divadle hrát princeznu. Text uměla nazpaměť, doma ho přehrála snad stokrát. <u>Před představením stála Ema za oponou.</u> Když uviděla plný sál, nemohla ze sebe vydat ani hlásku.<br><b>(2)</b> Opona se roztáhla. Ema vyšla na jeviště a v hlavě měla prázdno. Tomáš, který hrál prince, si toho všiml. <u>Potichu jí napověděl první větu.</u> Ema se nadechla, a pak už to šlo samo.<br><b>(3)</b> Na konci diváci dlouho tleskali. Za oponou ji Tomáš poplácal po rameni: „To bylo dobrý, Emo!“ Ema se usmála. Příště už se tolik bát nebude.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const FRAZ = '<br><b>TEXT 2</b><br><b>Mít knedlík v krku</b> – nemoci promluvit ze strachu nebo dojetí.<br><b>Spadnout z višně</b> – být zmatený, nevědět, o co jde.<br><b>Hodit flintu do žita</b> – vzdát něco.';

const CAJ = vt('Výchozí text k úlohám 25–28', 'Podle legendy objevil čaj čínský císař asi před pěti tisíci lety. Odpočíval pod stromem, když mu do misky s horkou vodou spadlo několik lístků. Voda se zbarvila, a když <b>ji</b> císař ochutnal, byl nadšený. Do Evropy se čaj dostal až v 17. století díky nizozemským obchodníkům. Velkou oblibu si získal v Británii, kde se z odpoledního čaje stal celý obřad. Dnes je čaj po vodě nejpitějším nápojem na světě. Pije se černý, zelený i bílý a všechny pocházejí ze stejné rostliny.');

export const CJN15 = test('cjn15', '15', 'Test nanečisto z češtiny 15', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c5.4', `${RUCE}Které tvrzení odpovídá výchozímu textu?`,
    ['Dědeček mluvčímu zasadil jabloň.', 'Dědovy ruce jsou rychlé a hbité.', 'Dědeček neumí nic opravit.', 'Dědovy ruce jsou jemné, jen když pracuje.'], 'A',
    '„zasadily mi jabloň“. Ruce jsou pomalé, jemné jsou, když mluvčího hladí.'),
  mc('2', 'c5.1', `${RUCE}Které tvrzení o výchozím textu je pravdivé?`,
    ['Báseň má dvě sloky po čtyřech verších a verše se nerýmují.', 'Báseň má čtyři sloky po dvou verších.', 'Báseň má dvě sloky a rýmuje se každý druhý verš.', 'Báseň má jednu sloku o osmi verších.'], 'A',
    'Dvě sloky, každá 4 verše. Konce (drsné – dubu – plot – jabloň…) se nerýmují.'),
  mc('3', 'c4.1', `${RUCE}Co znamená slovo <i>drsné</i> ve výchozím textu?`,
    ['hladké', 'hrubé, nerovné', 'čisté', 'zlé'], 'B',
    'Drsné ruce = hrubé na dotek, jako kůra.'),
  mc('4', 'c1.4', 'Ve které možnosti jsou všechna slova zapsána pravopisně správně?',
    ['sjezd, zbořit, vzlétnout', 'zjezd, sbořit, vzlétnout', 'sjezd, sbořit, vzlétnout', 'zjezd, zbořit, slétnout'], 'A',
    '<b>sjezd</b> (sjet dolů / sjet se), <b>zbořit</b> (něco se změní), <b>vzlétnout</b> (nahoru).'),
  txt('5.1', 'c4.6', 'Utvoř od slova <b>les</b> přídavné jméno (1. pád jednotného čísla, rod mužský).', ['lesní'], 'les → <b>lesní</b>.'),
  txt('5.2', 'c4.6', 'Napiš <b>kořen</b> slova <b>vyhledávač</b>.', ['hled'], 'vy-<b>hled</b>-áv-ač.'),
  match('6', 'c2.6', 'Přiřaď k tvrzením (6.1–6.3) odpovídající trojici sloves (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Všechna slovesa jsou zvratná.', 'A', 'smát se, učit se, bát se – mají se.'],
    ['Všechna slovesa jsou v 1. osobě čísla jednotného.', 'B', 'já píšu, jdu, budu číst.'],
    ['Všechna slovesa jsou dokonavá (děj je ukončený).', 'C', 'napsat, přinést, vyhrát.'],
  ], ['smát se, učit se, bát se', 'píšu, jdu, budu číst', 'napsat, přinést, vyhrát', 'psát, nosit, hrát', 'píšeme, jdeme, čteme']),
  yn('7', 'c6.1', `${ROZHLEDNA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Původní rozhledna byla dřevěná.', 'A', 'Postavena ze dřeva.'],
    ['Nová rozhledna stojí od roku 1990.', 'N', 'O deset let později, tedy 2000.'],
    ['V srpnu je rozhledna otevřena déle než v září.', 'A', '9–19 h oproti 10–16 h.'],
    ['Že jsou z rozhledny vidět Alpy, potvrzuje fotografie.', 'N', 'Nikomu se to nepodařilo vyfotit.'],
  ]),
  mc('8', 'c2.1', `${ROZHLEDNA}Které slovo z druhé části textu je <b>příslovce</b>?`,
    ['viditelnosti', 'údajně', 'nikomu', 'Sněžku'], 'B',
    '<b>Údajně</b> – příslovce. Nikomu je zájmeno.'),
  mc('9', 'c6.7', `${ROZHLEDNA}Rodina (dva dospělí a dvě děti) přijde k rozhledně v červenci. Které tvrzení je pravdivé?`,
    ['Zaplatí 180 Kč a mohou tam být do 19 hodin.', 'Zaplatí 180 Kč a mohou tam být do 17 hodin.', 'Zaplatí 240 Kč a mohou tam být do 19 hodin.', 'Zaplatí 120 Kč a mohou tam být do 19 hodin.'], 'A',
    '2 × 60 + 2 × 30 = <b>180 Kč</b>; v červenci otevřeno do <b>19 h</b>.'),
  mc('10', 'c6.3', `${ROZHLEDNA}Co je hlavním cílem textu?`,
    ['podat informace o rozhledně a její návštěvě', 'vyprávět příběh o výstupu na Sněžku', 'přesvědčit čtenáře, aby nejezdil do Alp', 'popsat, jak se staví ocelové stavby'], 'A',
    'Historie, výhled, otevírací doba a vstupné.'),
  txt('11.1', 'c2.5', `${ROZHLEDNA}Napiš číslovku z věty <i>vede na ni 152 schodů</i> slovy.`, ['sto padesát dva', 'stopadesát dva'], '<b>sto padesát dva</b> schodů.'),
  txt('11.2', 'c2.2', `${ROZHLEDNA}Napiš slovo <i>Sněžka</i> v 7. pádě čísla jednotného.`, ['Sněžkou', 'sněžkou'], 'S kým, čím? <b>Sněžkou</b>.'),
  yn('12', 'c3.6', 'Rozhodni o každém souvětí, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Neměl čas, a proto nepřišel.', 'A', 'Před <b>a proto</b> čárka.'],
    ['Zítra půjdeme do kina nebo do divadla.', 'A', 'Věta jednoduchá, <b>nebo</b> spojuje členy – bez čárky.'],
    ['Pes kterého máme od jara, je hodný.', 'N', 'Chybí čárka: Pes<b>,</b> kterého…'],
    ['Když jsem vešel, všichni ztichli, a otočili se.', 'N', 'Před <b>a</b> (ztichli a otočili se) čárka nepatří.'],
  ]),
  zsd('13', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['Na konci školního roku odjíždí naše třída na výlet do Jeseníků.', ['třída'], ['odjíždí'], 'Kdo odjíždí? <b>třída</b>.'],
    ['Kvůli silnému větru byly odpoledne zrušeny všechny lety.', ['lety'], ['byly zrušeny'], 'Co bylo zrušeno? <b>lety</b>. Přísudek <b>byly zrušeny</b>.'],
  ]),
  ord('14', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Rozhodli jsme se proto uspořádat jarmark, na kterém budeme prodávat vlastní výrobky.',
    'Za utržené peníze jsme koupili dvě sedačky a beanbag. Teď si o přestávkách máme kde odpočinout.',
    'Naše třída chtěla zařídit odpočinkový koutek, ale škola na to neměla peníze.',
    'Každý přinesl, co uměl: perníčky, náramky, svíčky nebo malované hrnky.',
    'Jarmark se konal v pátek ve vestibulu a přišli rodiče i žáci z ostatních tříd.',
    'Za dvě hodiny jsme prodali skoro všechno a vydělali přes čtyři tisíce korun.',
  ], 'CADEFB', 'Nebyly peníze (C) → jarmark (A) → výrobky (D) → v pátek (E) → vydělali (F) → koupili (B).'),
  mc('15', 'c3.6', 'Ve kterém souvětí je chyba v interpunkci?',
    ['Nevím, kde bydlí.', 'Pokud budeš chtít, ozvi se.', 'Ten dům, ve kterém bydlíme, je starý.', 'Šli jsme domů protože začalo pršet.'], 'D',
    '…domů<b>,</b> protože začalo pršet.'),
  mc('16', 'c6.6', `${vt('Výchozí text k úloze 16', 'Moje kamarádka Lucie je ochotná a spolehlivá. Když něco slíbí, vždycky to splní. Ve škole jí jde hlavně matematika a ráda ji vysvětluje ostatním. Někdy je trochu netrpělivá, ale nikdy se dlouho nezlobí. Umí se smát i sama sobě.')}Který slohový útvar výchozí text představuje?`,
    ['charakteristika', 'popis předmětu', 'zpráva', 'oznámení'], 'A',
    'Text popisuje vlastnosti a povahu člověka → <b>charakteristika</b>.'),
  multi('17', 'c1.7', `${vt('Výchozí text k úloze 17', 'V sobotu jsme s bratrem pomáhali dědovi na zahradě. Nejdřív jsme hrabaly listí, pak jsme sbíraly jablka. Děda nám vyprávěl, jak jako malý kluk chytal ryby v potoce. Najednou začalo pršet, a tak jsme se schovali do kůlni. Odpoledne jsme z jablek upekly štrůdl. Byl výborný.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['hrabali', 'sbírali', 'kůlny', 'upekli'], 4,
    '<b>hrabali, sbírali, upekli</b> (s bratrem → -li), do <b>kůlny</b>.'),
  yn('18', 'c6.1', `${DIVADLO()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Ema svůj text uměla nazpaměť.', 'A', 'Přímo v textu.'],
    ['Ema hrála ve školním divadle prince.', 'N', 'Hrála princeznu, prince hrál Tomáš.'],
    ['Tomáš Emě na jevišti pomohl.', 'A', 'Napověděl jí první větu.'],
    ['Divákům se představení nelíbilo.', 'N', 'Dlouho tleskali.'],
  ]),
  txt('19.1', 'c3.2', `${DIVADLO()}Z prvního podtrženého úseku vypiš <b>příslovečné určení místa</b>.`, ['za oponou'], 'Stála (kde?) <b>za oponou</b>.'),
  txt('19.2', 'c3.2', `${DIVADLO()}Z druhého podtrženého úseku vypiš <b>předmět ve 4. pádě</b> (jen podstatné jméno).`, ['větu'], 'Napověděl (koho, co?) <b>větu</b>.'),
  mc('20', 'c4.5', `${DIVADLO(FRAZ)}Které spojení z TEXTU 2 nejlépe vystihuje Emu před představením?`,
    ['mít knedlík v krku', 'spadnout z višně', 'hodit flintu do žita', 'žádné z nich'], 'A',
    'Nemohla ze sebe vydat ani hlásku → <b>knedlík v krku</b>.'),
  mc('21', 'c4.1', `${DIVADLO()}Co znamená slovo <i>napověděl</i> v TEXTU 1?`,
    ['zakázal', 'potichu řekl, co má říct', 'vynadal', 'zazpíval'], 'B',
    'Napovědět = pošeptat, co má druhý říct.'),
  mc('22', 'c6.5', `${DIVADLO()}Ke komu odkazuje slovo <i>jí</i> ve druhé části TEXTU 1?`,
    ['k Emě', 'k princezně z pohádky', 'k paní učitelce', 'k divačce v sále'], 'A',
    'Tomáš napověděl <b>Emě</b>.'),
  mc('23', 'c2.7', `${DIVADLO()}Které slovo z přímé řeči ve třetí části TEXTU 1 <b>není spisovné</b>?`,
    ['to', 'bylo', 'dobrý', 'Emo'], 'C',
    'Spisovně: To bylo <b>dobré</b>.'),
  multi('24', 'c4.6', `${vt('Výchozí text k úloze 24', 'vysoký · vydra · vyjít · vykat · vyprat · výška · vyrůst')}Vypiš tři slova, ve kterých je <b>vy-</b> předponou.`, ['vyjít', 'vyprat', 'vyrůst'], 3,
    '<b>vy-jít, vy-prat, vy-růst</b>. Vysoký, vydra, výška a vykat předponu nemají.'),
  yn('25', 'c6.1', `${CAJ}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Podle legendy objevil čaj čínský císař.', 'A', 'Přímo v textu.'],
    ['Císař hodil lístky do vody schválně.', 'N', 'Lístky do misky spadly.'],
    ['Do Evropy přivezli čaj britští obchodníci.', 'N', 'Nizozemští obchodníci.'],
    ['Zelený i černý čaj pocházejí ze stejné rostliny.', 'A', 'Poslední věta.'],
  ]),
  mc('26', 'c3.4', `${CAJ}Jaká je vedlejší věta v souvětí <i>Odpočíval pod stromem, když mu do misky s horkou vodou spadlo několik lístků</i>?`,
    ['příslovečná časová', 'příslovečná místní', 'přívlastková', 'předmětná'], 'A',
    'Kdy? <b>když mu spadlo…</b> → časová.'),
  mc('27', 'c2.6', `${CAJ}Které tvrzení o slovese <i>spadlo</i> z textu je pravdivé?`,
    ['Je ve 3. osobě čísla jednotného, v čase minulém.', 'Je ve 3. osobě čísla množného, v čase minulém.', 'Je v 1. osobě čísla jednotného, v čase přítomném.', 'Je ve 3. osobě čísla jednotného, v čase budoucím.'], 'A',
    'Ono (několik lístků) <b>spadlo</b> – 3. os. j. č., minulý čas.'),
  mc('28', 'c6.5', `${CAJ}K čemu v textu odkazuje tučně vyznačené zájmeno <i>ji</i>?`,
    ['k misce', 'k vodě', 'ke Číně', 'k legendě'], 'B',
    'Voda se zbarvila, a když <b>ji</b> (vodu) císař ochutnal…'),
  mc('29', 'c1.4', 'Ve které větě je pravopisná chyba?',
    ['Kočka seskočila ze stolu.', 'Ráno se zvedla mlha.', 'Pták vzlétl k nebi.', 'Petr se zhrbil a zpomalil.'], 'D',
    'Správně <b>shrbil</b> se (dolů → s-).'),
  match('30', 'c2.2', 'Přiřaď ke slovům (30.1–30.4) vzor, podle kterého se skloňují (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['postel', 'C', 'postel – <b>píseň</b>.'],
    ['radost', 'D', 'radost – <b>kost</b>.'],
    ['nádraží', 'F', 'nádraží – <b>stavení</b>.'],
    ['zvíře', 'E', 'zvíře – <b>kuře</b>.'],
  ], ['hrad', 'stroj', 'píseň', 'kost', 'kuře', 'stavení']),
]);
