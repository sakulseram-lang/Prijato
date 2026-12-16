import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M2A: CzLesson[] = [
  // ───────────────────────── 2.1 ─────────────────────────
  {
    id: '2.1', name: 'Slovní druhy',
    steps: [
      step('Deset slovních druhů', 'Deset slovních druhů a jak je poznat', [
        p('Každé slovo ve větě patří do jednoho z <b>deseti slovních druhů</b>. Dělí se na <b>ohebné</b> (mění tvar: skloňují se nebo časují) a <b>neohebné</b> (tvar se nikdy nemění).'),
        box('Ohebné slovní druhy (5)', [
          '<b>podstatná jména</b> (kdo? co?): žena, hrad, radost',
          '<b>přídavná jména</b> (jaký? který? čí?): nový, jarní, otcův',
          '<b>zájmena</b> (zastupují jiná slova): já, ten, který, někdo',
          '<b>číslovky</b> (kolik? kolikátý?): pět, druhý, několik',
          '<b>slovesa</b> (co dělá? co se děje?): čte, spí, bude psát',
        ]),
        box('Neohebné slovní druhy (5)', [
          '<b>příslovce</b> (kde? kdy? jak?): tady, dnes, rychle',
          '<b>předložky</b> (stojí před jménem a spojují se s ním): v, na, bez, během',
          '<b>spojky</b> (spojují slova a věty): a, ale, že, protože, když',
          '<b>částice</b> (vyjadřují postoj mluvčího): asi, snad, jen, ne, prý, ať',
          '<b>citoslovce</b> (zvuky a pocity): au, haf, bum, ach',
        ]),
        mem(L('1. Slovo, které se <b>skloňuje</b> (mění pády), je podstatné jméno, přídavné jméno, zájmeno nebo číslovka.', '2. Slovo, které se <b>časuje</b>, je sloveso.', '3. Slovo, které se <b>nemění</b>, je příslovce, předložka, spojka, částice nebo citoslovce.')),
        p('<b>Rychlý postup:</b> 1) Zkus slovo ohnout. 2) Zeptej se, na jakou otázku odpovídá. 3) Podívej se, jak se chová ve větě (stojí před jménem? spojuje věty?).'),
      ], [
        ex('slovní druh', 'Jaký slovní druh je slovo „dolů“ ve větě „Pes seběhl dolů“? (příslovce / předložka)', [['Mění se slovo?', 'Ne, je neohebné.'], ['Ptáme se: kam seběhl?', 'Odpověď na kam? je <b>příslovce</b>.']], 'příslovce'),
        ex('slovní druh', 'Jaký slovní druh je slovo „během“ ve větě „Zavolám během večera“?', [['Stojí před jménem?', 'Ano, před slovem „večera“.'], ['Spojuje se s ním?', 'Ano, <b>předložka</b>.']], 'předložka'),
      ]),
      step('Slovo se dvěma tvářemi', 'Stejné slovo, jiný slovní druh', [
        p('Některá slova se píšou stejně, ale mají podle <b>věty</b> jiný slovní druh. To je jedna z nejoblíbenějších úloh Cermatu.'),
        box('Slova, na kterých se chybuje', [
          '<b>se</b> = zájmeno (<i>Myje se</i>) × předložka (<i>Jdu se sestrou</i>, tedy s + sestrou) × součást slovesa (<i>bojí se</i>)',
          '<b>jí</b> = sloveso od jíst (<i>Jí polévku</i>) × zájmeno ona (<i>Dám jí knihu</i>)',
          '<b>myslí</b> = sloveso (<i>Myslí na tebe</i>) × podstatné jméno <b>mysl</b>, 7. pád (<i>Myslí mu proběhla vzpomínka</i>)',
          '<b>kolem</b> = předložka (<i>kolem domu</i>) × příslovce (<i>jít kolem</i>)',
          '<b>že</b> = spojka (<i>Vím, že přijdeš</i>)',
          '<b>jak</b>, <b>kde</b>, <b>kdy</b> = příslovce (otázka) i spojka (uvozuje vedlejší větu)',
          '<b>to</b> = zájmeno (<i>To je pravda</i>) × částice',
        ]),
        mem(L('1. Podívej se na <b>větu</b>, ne jen na slovo.', '2. Zkus nahradit slovo jiným slovem stejného druhu. Za <b>jí</b> zkus dosadit <b>snídá</b>: <i>Babička <b>snídá</b> polévku</i> dává smysl → je to sloveso. Za <b>jí</b> v <i>Dám jí knihu</i> dosadíš <b>jemu</b> → je to zájmeno.', '3. Zkus slovo ohnout. Když jde <b>myslí</b> změnit na <b>myslím</b>, je to sloveso. Když jde změnit na <b>mysl, mysli, myslí, myslích</b>, je to podstatné jméno.')),
      ], [
        ex('slovní druh', 'Jaký slovní druh je slovo „se“ ve větě „Šli jsme se sestrou na procházku“?', [['Stojí „se“ před jménem a dá se nahradit „s“?', 'Ano: <i>se sestrou</i> = <i>s sestrou</i>. „Se“ je jen tvar předložky s, který se lépe vyslovuje.'], ['Je to předložka.', '<b>předložka</b>']], 'předložka'),
        ex('slovní druh', 'Jaký slovní druh je slovo „jí“ ve větě „Babička jí polévku“?', [['Co babička dělá?', 'Jí = požívá jídlo, ptáme se: co dělá?'], ['Odpověď na „co dělá“ je sloveso.', '<b>sloveso</b> (jíst)']], 'sloveso'),
      ]),
      step('Neohebná slova', 'Předložky, spojky, částice a citoslovce podrobně', [
        p('U neohebných slov se v testech Cermatu často požaduje: <b>vypiš tři dvouslabičná neohebná slova</b>. Proto musíš (1) poznat neohebná slova a (2) umět spočítat slabiky.'),
        box('Předložky (stojí před jménem)', [
          '<b>jednoslabičné:</b> v, ve, na, do, z, ze, k, ke, od, po, za, nad, pod, před, při, přes, pro, bez, o, u, s, se',
          '<b>dvouslabičné:</b> mezi, vedle, proti, podle, kromě, během, díky, kolem, místo, kvůli, vůči',
          '<b>tříslabičné:</b> uprostřed, navzdory, pomocí, okolo',
          'Pozor: <b>skrz</b> má jen jednu slabiku (r je slabikotvorné).',
        ]),
        box('Spojky (spojují slova a věty)', [
          '<b>jednoslabičné:</b> a, i, že, či, když, než, jak, ať',
          '<b>dvouslabičné:</b> ale, nebo, aby, jestli, kdyby, ani, avšak',
          '<b>tříslabičné:</b> protože, jelikož, přestože, ačkoli, jestliže',
        ]),
        box('Částice a citoslovce', ['<b>částice:</b> asi, snad, jen, ne, ať, kéž, prý, také, ani, právě, zrovna', '<b>citoslovce:</b> au, ouvej, bum, haf, mňau, ach, fuj, hurá']),
        sub('Jak počítat slabiky'),
        p('Slabik je tolik, kolik je ve slově <b>samohlásek</b> (a, e, i, o, u, y a jejich dlouhé tvary). <b>Dvojhlásky ou, au, eu</b> se počítají jako <b>jedna slabika</b>. A pozor na <b>slabikotvorné r a l</b>: ve slovech <i>vlk, krk, prst, skrz</i> tvoří slabiku i bez samohlásky.'),
        box('Příklady', ['<b>jednoslabičné:</b> před, přes, bez, dnes, už, vlk, skrz', '<b>dvouslabičné:</b> mezi (me-zi), vedle (ved-le), kolem, během, kromě, pouze (pou-ze), venku', '<b>tříslabičné:</b> uprostřed (u-pro-střed), pomocí, protože, dokonce, nahoře']),
      ], [
        ex('slabiky', 'Vypiš z věty <i>„Přes řeku vede most a hned za ním stojí hrad.“</i> všechny jednoslabičné předložky.', [['Najdi předložky: přes řeku, za ním.', ''], ['Spočítej slabiky.', '<b>přes</b> (1), <b>za</b> (1)']], 'přes, za'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: slovní druhy', [
        traps('Pozor, tady se často chybuje', [
          ['se', 'Je to <b>předložka</b>, když ho jde nahradit „s“: <i>jdu se sestrou</i> (s sestrou). Jinak je to zájmeno nebo část slovesa: <i>myje se, bojí se</i>.'],
          ['jí', 'Sloveso: <i>Pes jí maso.</i> Zájmeno: <i>Dám jí knihu.</i>'],
          ['myslí', 'Sloveso: <i>on myslí na tebe</i>. Podstatné jméno <b>mysl</b> v 7. pádě: <i>Myslí mu proběhla vzpomínka.</i> (čím? myslí)'],
          ['apartmá, kupé', 'Jsou to podstatná jména, i když se nemění.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Jaký slovní druh je slovo „se“ ve větě „Šli jsme se sestrou ke kamarádovi“?', ['předložka', 'zájmeno', 'sloveso', 'částice'], 'předložka', L('Zkus nahradit slovo „se“ slovem „s“: s sestrou.', 'Jde to, je to <b>předložka</b>.'), 'S'),
      mc('Jaký slovní druh je slovo „jí“ ve větě „Sestra jí polévku“?', ['sloveso', 'zájmeno', 'předložka'], 'sloveso', L('Říká, co sestra dělá: jí = požívá jídlo.', 'Je to <b>sloveso</b> (jíst).'), 'S'),
      mc('Jaký slovní druh je slovo „jí“ ve větě „Dám jí knihu“?', ['zájmeno', 'sloveso', 'částice'], 'zájmeno', L('Zastupuje osobu: dám komu? jí = ženě.', 'Je to zájmeno <b>ona</b> ve 3. pádě.'), 'L'),
      mc('Které z následujících slov je podstatné jméno?', ['myslí (Myslí mu proběhla vzpomínka.)', 'myslí (Myslí na tebe.)', 'myslí (Ona myslí rychle.)'], 'myslí (Myslí mu proběhla vzpomínka.)', L('V první větě je to 7. pád od <b>mysl</b>.', 'V ostatních větách je to sloveso.'), 'T'),
      mc('Kolik jednoslabičných předložek je ve větě „Za domem u lesa se skrývá pes“?', ['dvě', 'tři', 'jedna', 'žádná'], 'dvě', L('Předložky jsou <b>za</b> a <b>u</b>.', '„se“ je zájmeno (zvratné). Obě předložky jsou jednoslabičné.'), 'S'),
      mc('Které z následujících slov je neohebné a zároveň dvouslabičné?', ['vedle', 'okno', 'byl', 'jsou'], 'vedle', L('Vedle (ved-le) je předložka, tedy neohebné slovo.', 'Ostatní slova se ohýbají.'), 'S'),
      mc('Jaký slovní druh je slovo „jedničku“ ve větě „Z diktátu dostal jedničku“?', ['podstatné jméno', 'číslovka', 'zájmeno', 'příslovce'], 'podstatné jméno', L('Jednička je věc (známka): ta jednička, bez jedničky.', 'Je to podstatné jméno, ne číslovka.'), 'T'),
      mc('Která slova jsou neohebná?', ['dnes, vedle, ale', 'dnes, dům, ale', 'vedle, zeď, ale', 'dnes, běžet, ale'], 'dnes, vedle, ale', L('Příslovce dnes, předložka vedle, spojka ale.', 'Ostatní skupiny obsahují ohebné slovo.'), 'L'),
    ],
    cards: [
      card('Jaký slovní druh je <b>dnes</b>? (Dnes prší.)', 'příslovce', 'Neohebné, odpovídá na otázku kdy?'),
      card('Jaký slovní druh je <b>během</b>? (Zavolám během večera.)', 'předložka', 'Stojí před jménem (během čeho?) a bez něj nedává smysl.'),
      card('Jaký slovní druh je <b>se</b>? (Šel se sestrou.)', 'předložka', 'Dá se nahradit „s“ a stojí před jménem.'),
      card('Jaký slovní druh je <b>se</b>? (Myje se.)', 'zájmeno (zvratné)', 'Myje koho? sebe. Odkazuje k podmětu.'),
      card('Jaký slovní druh je <b>jí</b>? (Babička jí polévku.)', 'sloveso (jíst)', 'Dosaď „snídá“: Babička snídá polévku. Dává to smysl.'),
      card('Jaký slovní druh je <b>jí</b>? (Dám jí knihu.)', 'zájmeno (ona, 3. pád)', 'Dosaď „jemu“: Dám jemu knihu.'),
      card('Jaký slovní druh je <b>myslí</b>? (Myslí mu proběhla vzpomínka.)', 'podstatné jméno (mysl, 7. pád)', 'Čím proběhla? myslí. Sloveso by bylo „on myslí“.'),
      card('Jaký slovní druh je <b>kolem</b>? (Šel kolem domu. × Šel kolem.)', 'předložka × příslovce', 'S jménem (kolem domu) předložka, samo (šel kolem) příslovce.'),
      card('Jaký slovní druh je <b>že</b>? (Vím, že přijdeš.)', 'spojka', 'Spojuje dvě věty.'),
      card('Jaký slovní druh je <b>snad</b>? (Snad přijde.)', 'částice', 'Vyjadřuje postoj mluvčího (nejistotu).'),
      card('Jaký slovní druh je <b>bum</b>? (Bum! Spadlo to.)', 'citoslovce', 'Napodobuje zvuk.'),
      card('Jaký slovní druh je <b>jedničku</b>? (Dostal jedničku.)', 'podstatné jméno', 'Ta jednička (známka). Číslovka by byla „jeden“.'),
      card('Kolik slabik má: <b>skrz, vedle, uprostřed</b>?', '1, 2, 3', 'skrz má slabikotvorné r. ved-le. u-pro-střed.'),
      card('Které slovní druhy jsou neohebné?', 'příslovce, předložky, spojky, částice, citoslovce', 'Nemění tvar. Ostatních pět (podstatná a přídavná jména, zájmena, číslovky, slovesa) se ohýbá.'),
    ],
  },

  // ───────────────────────── 2.2 ─────────────────────────
  {
    id: '2.2', name: 'Podstatná jména: pád, číslo, rod, vzor',
    steps: [
      step('Pády', 'Pád poznáš podle otázky a předložky', [
        p('Podstatná jména mají <b>7 pádů</b>. Pád poznáš podle <b>otázky</b>, kterou položíš na slovo v celé větě, a podle <b>předložky</b>, která před ním stojí.'),
        box('Pády a otázky', [
          '<b>1. pád</b> (nominativ): kdo? co? — <i>sestra, dům</i>',
          '<b>2. pád</b> (genitiv): koho? čeho? — <i>bez sestry, u domu</i>',
          '<b>3. pád</b> (dativ): komu? čemu? — <i>k sestře, k domu</i>',
          '<b>4. pád</b> (akuzativ): koho? co? — <i>vidím sestru, vidím dům</i>',
          '<b>5. pád</b> (vokativ): oslovení — <i>sestro! kluku!</i>',
          '<b>6. pád</b> (lokál): o kom? o čem? — <i>o sestře, o domě</i>',
          '<b>7. pád</b> (instrumentál): s kým? s čím? — <i>se sestrou, s domem</i>',
        ]),
        box('Předložky podle pádů', [
          '<b>2. pád:</b> bez, do, od, z, u, vedle, kolem, během, podle, kromě, místo',
          '<b>3. pád:</b> k, díky, kvůli, proti, vůči, navzdory, oproti',
          '<b>4. pád:</b> na (kam?), za (kam?), pro, přes, skrz, o (o co?)',
          '<b>6. pád:</b> o (o čem?), na (kde?), v, při, po',
          '<b>7. pád:</b> s, před, za (kde?), nad, pod, mezi',
        ]),
        mem(L('1. Nejdřív najdi slovo, které se k podstatnému jménu vztahuje (sloveso nebo předložka).', '2. Polož otázku: <b>kdo? co? koho? čeho? komu? čemu? …</b>', '3. Pozor: <b>1. a 4. pád</b> (a 5. pád) mají v množném čísle stejný tvar: ženy, města, stromy. Rozhodni podle smyslu věty.')),
        trap('<b>Na</b> má dva pády: <b>na stole</b> (kde? 6. pád) × <b>na stůl</b> (kam? 4. pád). Podobně <b>v</b>: <b>v domě</b> (6. pád) × <b>do domu</b> (2. pád). Ptej se vždycky <b>kam? / kde?</b>.'),
      ], [
        ex('pád', 'Urči pád slov: <i>Jdu s ženou ke sestře o víkendu.</i>', [['Zeptej se: s kým?', '<b>ženou</b> = 7. pád (s kým?)'], ['Zeptej se: ke komu?', '<b>sestře</b> = 3. pád (k + komu?)'], ['Zeptej se: o čem? / kdy?', '<b>víkendu</b> = 6. pád (o + čem?)']], 'ženou 7., sestře 3., víkendu 6.'),
        ex('pád', 'Vypiš z věty <i>„Dcera večer vařila polévku z čerstvé zeleniny.“</i> podstatné jméno ve 4. pádě.', [['Najdi všechna podstatná jména: dcera, večer, polévku, zeleniny.', ''], ['Které je ve 4. pádě (koho? co? vařila)?', '<b>polévku</b>']], 'polévku'),
      ]),
      step('Číslo a rod', 'Číslo a rod podstatných jmen', [
        p('<b>Číslo</b> je jednotné (jeden) nebo množné (víc). <b>Rod</b> je mužský, ženský a střední. Rod poznáš tak, že přidáš slovo <b>ten / ta / to</b>.'),
        box('Poznání rodu', ['<b>ten</b> dům, ten pes, ten muž → mužský rod', '<b>ta</b> kniha, ta růže, ta píseň, ta kost → ženský rod', '<b>to</b> město, to moře, to kuře, to stavení → střední rod']),
        box('Mužský rod: životný × neživotný', ['<b>životný</b> (osoby a zvířata): ten pán, ten pes, ten muž, ten kluk', '<b>neživotný</b> (věci, rostliny): ten hrad, ten strom, ten stroj, ten stůl']),
        mem(L('1. Rod poznáš dosazením <b>ten / ta / to</b>.', '2. U mužského rodu rozlišuj <b>životný</b> a <b>neživotný</b>: životný mají osoby a zvířata.', '3. Čísla jsou jednotné a množné. Některá slova mají jen množné číslo (dveře, kalhoty).')),
      ], [
        ex('rod', 'Urči rod: <i>stroj, kost, moře, hrdina, popleta.</i>', [['Dosaď ten/ta/to.', L('ten stroj → <b>mužský rod neživotný</b>', 'ta kost → <b>ženský rod</b>', 'to moře → <b>střední rod</b>', 'ten hrdina → <b>mužský rod životný</b>', 'ten / ta popleta → <b>mužský i ženský rod</b> (podle toho, o koho jde)')]], 'stroj m. neživ., kost ž., moře stř., hrdina m. živ., popleta m. i ž.'),
      ]),
      step('Vzory', 'Vzory podstatných jmen', [
        p('<b>Vzor</b> říká, jak se slovo skloňuje. Vzor určíš podle <b>rodu</b> a podle <b>koncovky v 1. pádě</b>. Nauč se těchto 14 vzorů:'),
        box('Mužský rod životný', ['<b>pán</b> (tvrdé): pán, kluk, soused, hoch, bratr', '<b>muž</b> (měkké): muž, učitel, zloděj, zvonař, příznivec', '<b>předseda</b> (-a): předseda, hrdina, kolega, turista, sluha', '<b>soudce</b> (-e): soudce, správce, průvodce, zachránce']),
        box('Mužský rod neživotný', ['<b>hrad</b> (tvrdé): hrad, strom, stůl, dům', '<b>stroj</b> (měkké): stroj, nůž, pokoj, počítač']),
        box('Ženský rod', ['<b>žena</b> (-a): žena, kniha, voda, hora', '<b>růže</b> (-e, -ě): růže, židle, ulice, země', '<b>píseň</b> (měkká souhláska): píseň, koupel, nádrž, stráň, hůl', '<b>kost</b> (souhláska, 2. pád -i): kost, noc, věc, ves, mysl']),
        box('Střední rod', ['<b>město</b> (-o): město, okno, slovo, jablko', '<b>moře</b> (-e): moře, pole, srdce', '<b>kuře</b> (-ě, množné -ata): kuře, děvče, zvíře', '<b>stavení</b> (-í): stavení, nádraží, náměstí']),
        mem(L('1. Nejdřív rod, pak koncovka 1. pádu.', '2. U <b>píseň × kost</b> pomůže 2. pád jednotného čísla: <b>písně</b> (-e) × <b>kosti</b> (-i).', '3. U <b>kuře × moře</b> pomůže množné číslo: <b>kuřata</b> × <b>moře</b>.')),
      ], [
        ex('vzor', 'Urči vzor slov: <i>zloději, nádrže, koupelí, příznivců</i>.', [['Najdi základní tvar v 1. pádě jednotného čísla.', L('zloději ← zloděj (muž)', 'nádrže ← nádrž (píseň)', 'koupelí ← koupel (píseň)', 'příznivců ← příznivec (muž)')]], 'muž, píseň, píseň, muž'),
      ]),
      step('Tabulka pádů', 'Skloňování vzorů, které se nejvíc zkouší', [
        box('Mužský rod', [
          '<b>pán:</b> pán, pána, pánovi, pána, pane!, o pánovi, s pánem | páni, pánů, pánům, pány, páni!, o pánech, s pány',
          '<b>muž:</b> muž, muže, mužovi, muže, muži!, o mužovi, s mužem | muži, mužů, mužům, muže, muži!, o mužích, s muži',
          '<b>hrad:</b> hrad, hradu, hradu, hrad, hrade!, o hradě, s hradem | hrady, hradů, hradům, hrady, hrady!, o hradech, s hrady',
          '<b>stroj:</b> stroj, stroje, stroji, stroj, stroji!, o stroji, se strojem | stroje, strojů, strojům, stroje, stroje!, o strojích, se stroji',
        ]),
        box('Ženský rod', [
          '<b>žena:</b> žena, ženy, ženě, ženu, ženo!, o ženě, s ženou | ženy, žen, ženám, ženy, ženy!, o ženách, se ženami',
          '<b>růže:</b> růže, růže, růži, růži, růže!, o růži, s růží | růže, růží, růžím, růže, růže!, o růžích, s růžemi',
          '<b>píseň:</b> píseň, písně, písni, píseň, písni!, o písni, s písní | písně, písní, písním, písně, písně!, o písních, s písněmi',
          '<b>kost:</b> kost, kosti, kosti, kost, kosti!, o kosti, s kostí | kosti, kostí, kostem, kosti, kosti!, o kostech, s kostmi',
        ]),
        box('Střední rod', [
          '<b>město:</b> město, města, městu, město, město!, o městě, s městem | města, měst, městům, města, města!, o městech, s městy',
          '<b>moře:</b> moře, moře, moři, moře, moře!, o moři, s mořem | moře, moří, mořím, moře, moře!, o mořích, s moři',
        ]),
      ], []),
      step('Na co si dát pozor', 'Na co si dát pozor: podstatná jména', [
        p('V testech Cermatu se po tobě nežádá jen určit pád. Často máš <b>vypsat tři podstatná jména, která splňují víc podmínek najednou</b> (pád + slabiky + rod + vzor). Postup:'),
        mem(L('1. Najdi <b>všechna</b> podstatná jména v dané části textu.', '2. U každého zapiš: základní tvar, rod, vzor, pád, číslo, počet slabik.', '3. Škrtej, dokud nezůstanou jen ta, která splňují <b>všechno</b>.')),
        traps('Pozor, tady se často chybuje', [
          ['kuře → kuřata', 'Množné číslo je <b>kuřata</b>, ne „kuřeta“.'],
          ['děti, lidé', '<b>Děti</b> je ženský rod, <b>lidé</b> je mužský životný.'],
          ['Vypiš podstatná jména vzoru…', 'Každé slovo nejdřív převeď do 1. pádu: <b>zloději</b> → zloděj → vzor <b>muž</b>. Až potom určuj vzor.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Ve větě „Dcera večer vařila polévku z čerstvé zeleniny“ je slovo „polévku“ ve:', ['4. pádě', '2. pádě', '7. pádě', '1. pádě'], '4. pádě', L('Vařila koho? co? → polévku.', 'Je to <b>4. pád</b>.'), 'L'),
      mc('Ve větě „Jdu s ženou ke sestře o víkendu“ je slovo „sestře“ ve:', ['3. pádě', '6. pádě', '4. pádě', '2. pádě'], '3. pádě', L('Předložka <b>k</b> chce 3. pád.', 'Ke komu? → sestře.'), 'S'),
      mc('Které podstatné jméno se skloňuje podle vzoru muž?', ['zloděj', 'hrad', 'město', 'kost'], 'zloděj', L('Zloděj je mužský rod životný a končí na měkkou souhlásku.', 'Patří ke vzoru <b>muž</b>.'), 'L'),
      mc('Které podstatné jméno se skloňuje podle vzoru píseň?', ['koupel', 'kost', 'růže', 'žena'], 'koupel', L('Končí na měkkou souhlásku, ženský rod, 2. pád je <b>koupele</b>.', 'Vzor <b>píseň</b>.'), 'S'),
      mc('Které podstatné jméno se skloňuje podle vzoru kost?', ['noc', 'píseň', 'koupel', 'ulice'], 'noc', L('2. pád jednotného čísla je <b>noci</b> (končí na -i).', 'Vzor <b>kost</b>.'), 'S'),
      mc('Které slovo je mužského rodu životného?', ['kolega', 'strom', 'stůl', 'hrad'], 'kolega', L('Je to osoba. Končí na -a, ale vzor je <b>předseda</b>.', 'Ostatní jsou mužského rodu neživotného.'), 'L'),
      mc('Ve kterém pádě je „na stůl“ ve větě „Polož knihu na stůl“?', ['4. pád', '6. pád', '2. pád', '7. pád'], '4. pád', L('Kam? na stůl → 4. pád.', 'Na stole (kde?) by byl 6. pád.'), 'L'),
      mc("Podle kterého vzoru se skloňuje slovo <b>úterý</b>?", ["stavení", "moře", "kuře", "hrad"], "stavení", "Úterý, nádraží, stavení – střední rod zakončený na -í.", 'T'),
      mc("Ve které větě je slovo <b>psa</b> ve 2. pádě?", ["Bál se psa.", "Viděl psa.", "Hladil psa.", "Volal psa."], "Bál se psa.", "Tvar psa je stejný ve 2. i 4. pádě. Bát se (koho, čeho?) → 2. pád. Vidět, hladit, volat (koho, co?) → 4. pád.", 'T'),
    ],
    cards: [
      card('Urči pád: Jdu <b>ke sestře</b>.', '3. pád', 'Ke komu? Předložka k chce 3. pád.'),
      card('Urči pád: Vařila <b>polévku</b>.', '4. pád', 'Vařila koho? co? polévku.'),
      card('Urči pád: Leží <b>na stole</b>. × Polož to <b>na stůl</b>.', '6. pád × 4. pád', 'Kde? na stole = 6. pád. Kam? na stůl = 4. pád.'),
      card('Urči pád: <b>Petře</b>, pojď sem!', '5. pád', 'Oslovení.'),
      card('Urči rod: <b>kost, stroj, moře, hrdina</b>', 'ženský, mužský neživotný, střední, mužský životný', 'Dosaď ta kost, ten stroj, to moře, ten hrdina.'),
      card('Urči vzor: <b>zloděj</b>', 'muž', 'Mužský rod životný, končí na měkkou souhlásku.'),
      card('Urči vzor: <b>nádrž</b>', 'píseň', 'Ženský rod, 2. pád: bez nádrže (-e).'),
      card('Urči vzor: <b>noc</b>', 'kost', 'Ženský rod, 2. pád: bez noci (-i).'),
      card('Urči vzor: <b>kolega</b>', 'předseda', 'Mužský rod životný na -a.'),
      card('Urči vzor: <b>správce</b>', 'soudce', 'Mužský rod životný na -e.'),
      card('Urči vzor: <b>zvíře</b>', 'kuře', 'Množné číslo zvířata (-ata).'),
      card('Urči vzor: <b>nádraží</b>', 'stavení', 'Střední rod na -í.'),
      card('Jak rozlišíš vzory píseň a kost?', 'Podle 2. pádu: písně (-e) × kosti (-i)', 'Bez nádrže → píseň. Bez noci → kost.'),
    ],
  },

  // ───────────────────────── 2.3 ─────────────────────────
  {
    id: '2.3', name: 'Druhy podstatných jmen',
    steps: [
      step('Obecná a vlastní', 'Obecná, vlastní, konkrétní a abstraktní', [
        p('Podstatná jména dělíme podle <b>významu</b>. První dělení je na <b>obecná</b> (označují druh: chlapec, město, řeka) a <b>vlastní</b> (označují jedinečnou věc nebo osobu: Karel, Brno, Vltava).'),
        box('Vlastní jména', ['<b>osobní:</b> Jana, Novák, Karel IV.', '<b>zeměpisná:</b> Praha, Vltava, Sněžka, Česko', '<b>názvy institucí a památek:</b> Národní divadlo, Karlův most', '<b>zvířata:</b> Rex, Micka']),
        box('Konkrétní × abstraktní', ['<b>konkrétní</b> (můžeš si je představit, dotknout se): stůl, pes, voda, kámen', '<b>abstraktní</b> (neviditelné, myšlenky a vlastnosti): láska, strach, radost, štěstí, chytrost, ztráta']),
        mem(L('1. <b>Vlastní jméno</b> se píše s velkým písmenem.', '2. <b>Abstraktní</b> jméno si neumíš nakreslit: láska, nenávist, zdraví.', '3. Konkrétní jména se dělí dál: jednotlivá (pes), hromadná (listí), látková (voda).')),
      ], [
        ex('druh jména', 'Urči: <i>Karel, hrad, strach, voda.</i> (vlastní / obecné / konkrétní / abstraktní)', [['Karel je jméno jedné osoby.', '<b>vlastní</b>'], ['Hrad můžeš nakreslit.', '<b>obecné, konkrétní</b>'], ['Strach nenakreslíš.', '<b>abstraktní</b>'], ['Voda je látka.', '<b>látková</b> (konkrétní)']], 'vlastní, konkrétní, abstraktní, látkové'),
      ]),
      step('Hromadná, látková, pomnožná', 'Hromadná, látková a pomnožná jména', [
        p('Další dělení: <b>jednotlivá</b> (pes), <b>hromadná</b> (jednotné číslo, označují skupinu: <i>listí, ptactvo, mládež</i>), <b>látková</b> (označují látku: <i>voda, zlato, písek, sůl</i>) a <b>pomnožná</b> (mají jen množné číslo).'),
        box('Hromadná jména', ['<b>listí</b> (listy), <b>kamení</b> (kameny), <b>dříví</b> (polena), <b>ptactvo</b>, <b>mládež</b>, <b>lidstvo</b>']),
        box('Látková jména', ['<b>voda, mléko, zlato, písek, sůl, cukr, mouka</b>', 'Nejde je spočítat: „dva písky“ je divné.']),
        box('Pomnožná jména (jen množné číslo)', ['<b>kalhoty, nůžky, brýle, hodiny (stroj), dveře, housle, šaty</b>', '<b>Vánoce, Velikonoce, narozeniny, prázdniny, Čechy, Tatry</b>', 'Některá mají význam jen v množném čísle: dveře, kalhoty. Když řekneš „dvoje dveře“, počítáš jako dvojice.']),
      ], [
        ex('pomnožná', 'Který z následujících tvarů je pomnožné jméno: <i>dveře, toxiny, domy, kola</i>?', [['U každého zkus jednotné číslo.', L('dveře → „dveř“ neexistuje', 'toxiny → toxin existuje', 'domy → dům', 'kola → kolo')]], 'dveře'),
      ]),
      step('Nesklonná jména', 'Nesklonná podstatná jména', [
        p('<b>Nesklonná</b> podstatná jména nemění tvar ve všech pádech. Nejčastěji jsou to slova <b>cizího původu</b>: <b>kupé, taxi, apartmá, menu, hobby, tabu, klišé, interview, alibi</b>.'),
        box('Příklady nesklonných jmen', ['to <b>kupé</b>, v <b>kupé</b>, s <b>kupé</b>', 'to <b>taxi</b>, jedu <b>taxi</b>, o <b>taxi</b>', 'v našem <b>apartmá</b>, bez <b>apartmá</b>, o <b>apartmá</b>']),
        mem(L('1. Nesklonné jméno má <b>stejný tvar ve všech pádech</b>.', '2. Poznáš ho tak, že zkusíš změnit pád: <b>apartmá, apartmá, apartmá …</b>', '3. Slova typu <i>nádraží, mínění</i> se mění v jiných pádech (nádraží → nádražím), proto jsou sklonná.')),
      ], [
        ex('nesklonné', 'Které z těchto jmen je nesklonné: <i>taxi, kuře, praxe, nádraží</i>?', [['Zkus měnit pády: o taxi, s taxi.', 'Tvar zůstává stejný.'], ['Ostatní se mění: kuřete, praxi, nádražím.', '']], 'taxi'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: druhy podstatných jmen', [
        traps('Pozor, tady se často chybuje', [
          ['dveře × toxiny', '<b>Dveře</b> mají jen množné číslo (pomnožné). <b>Toxiny</b> ne, existuje i <i>toxin</i>. <b>Děti</b> také ne, existuje <i>dítě</i>.'],
          ['apartmá × praxe', '<b>Apartmá</b> se nemění (<i>v apartmá</i>). <b>Praxe</b> se skloňuje (<i>v praxi</i>).'],
          ['listí × voda', '<b>Listí</b> je hromadné jméno (skupina), <b>voda</b> je látkové.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Které z následujících podstatných jmen je pomnožné?', ['dveře', 'toxiny', 'domy', 'okna'], 'dveře', L('Jednotné číslo „dveř“ neexistuje.', 'Všechna ostatní mají jednotné číslo.'), 'L'),
      mc('Které z následujících podstatných jmen je nesklonné?', ['apartmá', 'praxe', 'mínění', 'bankovka'], 'apartmá', L('Apartmá se ve všech pádech píše stejně.', 'Ostatní se skloňují.'), 'S'),
      mc('Které z následujících podstatných jmen je abstraktní?', ['strach', 'stůl', 'pes', 'voda'], 'strach', L('Strach si nemůžeš nakreslit.', 'Je to abstraktní jméno.'), 'L'),
      mc('Které z následujících podstatných jmen je hromadné?', ['listí', 'list', 'strom', 'voda'], 'listí', L('Označuje skupinu listů.', 'Je v jednotném čísle.'), 'S'),
      mc('Které z následujících podstatných jmen je látkové?', ['písek', 'les', 'dítě', 'mládež'], 'písek', L('Označuje látku.', 'Ostatní jsou jednotlivá nebo hromadná.'), 'S'),
      mc('Které podstatné jméno je nesklonné?', ['kupé', 'nádraží', 'stavení', 'moře'], 'kupé', L('Kupé se nemění: v kupé, s kupé.', 'Ostatní mají koncovky: nádraží → nádražím.'), 'S'),
      mc('Které slovo je pomnožné jméno?', ['kalhoty', 'ruce', 'děti', 'lidé'], 'kalhoty', L('Existují jen v množném čísle.', 'Slova děti, lidé, ruce mají jednotné číslo (dítě, člověk, ruka).'), 'L'),
      mc("Které podstatné jméno je <b>hromadné</b>?", ["mládež", "student", "třída", "dítě"], "mládež", "Mládež označuje skupinu jako celek a nemá množné číslo. Třída má množné číslo (třídy), proto hromadná není.", 'T'),
      mc("Které podstatné jméno je <b>pomnožné</b>?", ["nůžky", "boty", "oči", "rukavice"], "nůžky", "Nůžky nemají jednotné číslo (jedny nůžky). Bota, oko, rukavice jednotné číslo mají.", 'T'),
    ],
    cards: [
      card('Konkrétní, nebo abstraktní? <b>strach, stůl, radost</b>', 'abstraktní, konkrétní, abstraktní', 'Stůl si nakreslíš, strach a radost ne.'),
      card('Jaké je jméno <b>listí</b>?', 'hromadné', 'V jednotném čísle označuje skupinu listů. Podobně kamení, ptactvo, mládež.'),
      card('Jaké je jméno <b>písek</b>?', 'látkové', 'Označuje látku, nedá se spočítat. Podobně voda, mouka, zlato.'),
      card('Které je pomnožné? <b>dveře, toxiny, děti</b>', 'dveře', 'Pomnožné má jen množné číslo. Existuje toxin, dítě, ale ne „dveř“.'),
      card('Doplň další pomnožná jména: <b>kalhoty, nůžky, …</b>', 'brýle, housle, Vánoce, narozeniny, prázdniny', 'Mají jen množné číslo.'),
      card('Je nesklonné? <b>apartmá</b>', 'Ano', 'v apartmá, s apartmá, o apartmá. Tvar se nemění.'),
      card('Je nesklonné? <b>nádraží</b>', 'Ne', 'Mění tvar: s nádražím, na nádražích.'),
      card('Je „praxe“ nesklonné slovo?', 'Ne', 'Mění tvar: v praxi, s praxí. Nesklonné je třeba apartmá (v apartmá, s apartmá).'),
    ],
  },

  // ───────────────────────── 2.4 ─────────────────────────
  {
    id: '2.4', name: 'Přídavná jména a příslovce',
    steps: [
      step('Druhy přídavných jmen', 'Tvrdá, měkká a přivlastňovací přídavná jména', [
        p('Přídavná jména říkají, <b>jaký</b> (nový), <b>který</b> (třetí) nebo <b>čí</b> (otcův) něco je. Dělí se na tři vzory.'),
        box('Tři vzory', [
          '<b>tvrdá (mladý):</b> mladý, mladá, mladé; nový, dobrý, velký',
          '<b>měkká (jarní):</b> jarní, cizí, lesní, poslední, další',
          '<b>přivlastňovací:</b> otcův, matčin, sestřin, Petrův',
        ]),
        mem(L('1. <b>Tvrdá</b> mají v 1. pádě mužského rodu koncovku <b>-ý</b> (mladý).', '2. <b>Měkká</b> mají vždy <b>-í</b> (jarní, cizí).', '3. <b>Přivlastňovací</b> mají koncovky -ův/-in a při skloňování se mění: otcova, otcovo.')),
      ], [
        ex('vzor', 'Urči vzor: <i>poslední, malý, matčin, domácí.</i>', [['Podívej se na koncovku v 1. pádě.', L('poslední → <b>jarní</b> (měkké)', 'malý → <b>mladý</b> (tvrdé)', 'matčin → <b>přivlastňovací</b>', 'domácí → <b>jarní</b> (měkké)')]], 'jarní, mladý, přivlastňovací, jarní'),
      ]),
      step('Zpodstatnělá a krátké tvary', 'Zpodstatnělá přídavná jména a krátké tvary', [
        p('<b>Zpodstatnělé přídavné jméno</b> vypadá a skloňuje se jako přídavné jméno, ale ve větě má <b>funkci podstatného jména</b> (nemá žádné podstatné jméno, ke kterému by se vztahovalo).'),
        box('Zpodstatnělá přídavná jména', ['<b>nemocný</b> (Nemocný odpočívá.), <b>vedoucí</b> (Vedoucí zavolal.), <b>dotyčný</b>, <b>přítomný</b>, <b>cestující</b>, <b>zaměstnaný</b>', '<b>mladí</b>, <b>staří</b>, <b>moudří</b>, <b>chudí</b> (Chudí potřebují pomoc.)']),
        box('Krátké tvary přídavných jmen', ['<b>starý → stár</b> (Je stár.), <b>rád</b>, <b>hoden</b>, <b>povinen</b>, <b>vinen</b>, <b>schopen</b>, <b>ochoten</b>, <b>zdráv</b>, <b>spokojen</b>, <b>nemocen</b>', 'Krátký tvar se používá jen v 1. pádě jednotného i množného čísla.']),
      ], [
        ex('zpodstatnělé', 'Ve větě <i>„Nemocný potřebuje klid.“</i> je slovo „nemocný“:', [['Má věta další podstatné jméno?', 'Ne.'], ['Slovo skloňuji jako přídavné jméno.', '<b>zpodstatnělé přídavné jméno</b>']], 'zpodstatnělé přídavné jméno'),
      ]),
      step('Stupňování', 'Stupňování přídavných jmen a příslovcí', [
        p('Přídavná jména a příslovce mají tři stupně: <b>1. (základní)</b>, <b>2. (vyšší)</b> a <b>3. (nejvyšší)</b>.'),
        box('Pravidelné stupňování', ['<b>silný → silnější → nejsilnější</b>', '<b>syrový → syrovější → nejsyrovější</b>', '<b>známý → známější → nejznámější</b>', '<b>rychle → rychleji → nejrychleji</b>']),
        box('Nepravidelné stupňování', ['<b>dobrý → lepší → nejlepší</b> (dobře → lépe → nejlépe)', '<b>špatný → horší → nejhorší</b> (špatně → hůře → nejhůře)', '<b>velký → větší → největší</b>, <b>malý → menší → nejmenší</b>', '<b>dlouhý → delší</b> (dlouho → déle), <b>vysoký → vyšší</b> (vysoko → výše), <b>blízký → bližší</b> (blízko → blíže)', '<b>mnoho → více</b>, <b>málo → méně</b>, <b>brzy → dříve</b>']),
        mem(L('1. Vyšší stupeň: <b>-ější / -ší</b>. Nejvyšší stupeň: <b>nej-</b> + vyšší stupeň.', '2. Nepravidelné nauč se zpaměti.', '3. U příslovce stupňujeme <b>-eji / -ěji</b>.')),
      ], [
        ex('stupňování', 'Utvoř 3. stupeň: <i>syrový, dobrý.</i>', [['2. stupeň + nej-.', L('syrový → syrovější → <b>nejsyrovější</b>', 'dobrý → lepší → <b>nejlepší</b>')]], 'nejsyrovější, nejlepší'),
      ]),
      step('Příslovce', 'Příslovce: druhy a tvoření', [
        p('<b>Příslovce</b> je neohebné slovo, které říká <b>kde, kdy, jak, nakolik</b> se něco děje. Většinou se tvoří od přídavných jmen koncovkou <b>-e/-ě</b> nebo <b>-y/-o</b>.'),
        box('Druhy příslovcí', [
          '<b>místa:</b> tady, tam, nahoře, dole, daleko, doma, kolem',
          '<b>času:</b> dnes, včera, zítra, brzy, vždy, nikdy, nyní, nedávno',
          '<b>způsobu:</b> rychle, dobře, tiše, hezky, jízlivě, pěšky',
          '<b>míry:</b> velmi, hodně, málo, trochu, příliš',
          '<b>příčiny a účelu:</b> proto, nadarmo',
        ]),
        box('Tvoření od přídavných jmen', ['nový → <b>nově</b>, dobrý → <b>dobře</b>, rychlý → <b>rychle</b>, pěkný → <b>pěkně</b>, zřejmý → <b>zřejmě</b>', 'koncovka <b>-e/-ě</b>: nově, dobře, jarně; koncovka <b>-y</b> nebo <b>-o</b>: hezky, česky, dlouho, blízko, daleko']),
        trap('<b>Pozor na rozdíl</b> příslovce × přídavné jméno: <i>Mluví pomalu</i> (jak? → příslovce), <i>pomalá řeč</i> (jaká? → přídavné jméno). A taky: <i>je to <b>dobře</b></i> × <i>je to <b>dobré</b></i>.'),
      ], [
        ex('příslovce', 'Utvoř příslovce od přídavného jména: <i>tichý, jízlivý, zřejmý.</i>', [['Přidej -e/-ě nebo -y.', L('tichý → <b>tiše</b> (změkčení ch → š)', 'jízlivý → <b>jízlivě</b>', 'zřejmý → <b>zřejmě</b>')]], 'tiše, jízlivě, zřejmě'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: přídavná jména a příslovce', [
        traps('Pozor, tady se často chybuje', [
          ['poslední, další, jarní', 'Jsou to měkká přídavná jména (vzor <b>jarní</b>) a mají <b>-í</b>.'],
          ['stár, rád, zdráv', 'Krátké tvary mají jen 1. pád: <i>Je rád. Byl zdráv. Je stár.</i> Ve větě stojí vždy se slovesem být.'],
          ['dotyčný, nemocný', 'Zpodstatnělé přídavné jméno stojí místo podstatného: <i>Nemocný spí.</i>'],
          ['otcův × otcovský', '<b>Otcův</b> je přivlastňovací (čí?). <b>Otcovský</b> je obyčejné přídavné jméno (jaký?).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Které z následujících přídavných jmen se skloňuje podle vzoru jarní?', ['poslední', 'nový', 'matčin', 'velký'], 'poslední', L('Končí na <b>-í</b>.', 'Je to měkké přídavné jméno.'), 'S'),
      mc('Které slovo je zpodstatnělé přídavné jméno? „Nemocný potřebuje klid.“', ['nemocný', 'potřebuje', 'klid'], 'nemocný', L('Skloňuje se jako přídavné jméno, ale ve větě je podmětem.', 'Není tu další podstatné jméno, ke kterému by se vztahovalo.'), 'S'),
      mc('Které přídavné jméno je v krátkém tvaru?', ['stár', 'starý', 'staré', 'starého'], 'stár', L('Krátký tvar: Je stár, rád, hoden.', 'Ostatní jsou dlouhé tvary.'), 'S'),
      mc('Který tvar je 3. stupněm přídavného jména „syrový“?', ['nejsyrovější', 'syrovější', 'nejsyrový', 'nejsyrovnější'], 'nejsyrovější', L('syrový → syrovější → nejsyrovější.', 'Přidáme nej- k 2. stupni.'), 'S'),
      mc('Příslovce od přídavného jména „tichý“ je:', ['tiše', 'tichě', 'tichu', 'tichou'], 'tiše', L('Souhláska ch se změkčí na š.', 'tichý → tiše.'), 'L'),
      mc('Které slovo je příslovce? „Mluví pomalu a tiše.“', ['pomalu', 'Mluví', 'a'], 'pomalu', L('Odpovídá na otázku <b>jak</b>.', 'Je neohebné.'), 'L'),
      mc('Které z následujících slov je přivlastňovací přídavné jméno?', ['otcův', 'otcovský', 'otec', 'otcovi'], 'otcův', L('Říká, čí něco je.', 'Končí na <b>-ův</b>.'), 'S'),
      mc("Které přídavné jméno se <b>nedá</b> stupňovat?", ["dřevěný", "hezký", "chytrý", "mladý"], "dřevěný", "Něco nemůže být „dřevěnější“. Přídavná jména z látky (dřevěný, skleněný) se nestupňují.", 'T'),
      mc("Který tvar je 2. stupeň příslovce <b>daleko</b>?", ["dál", "dálěji", "dalečeji", "další"], "dál", "daleko – dál (dále) – nejdál. Další je přídavné jméno.", 'T'),
    ],
    cards: [
      card('Urči vzor: <b>poslední, domácí</b>', 'jarní', 'Měkká přídavná jména končí na -í.'),
      card('Urči vzor: <b>malý, nový</b>', 'mladý', 'Tvrdá přídavná jména končí na -ý.'),
      card('Jaké je přídavné jméno <b>matčin</b>?', 'přivlastňovací', 'Říká, čí něco je. Od mužských jmen -ův, od ženských -in.'),
      card('Je <b>otcovský</b> přivlastňovací přídavné jméno?', 'Ne', 'Otcovský = jaký (tvrdé). Přivlastňovací je otcův (čí?).'),
      card('Co je <b>nemocný</b> ve větě <i>Nemocný potřebuje klid.</i>?', 'zpodstatnělé přídavné jméno', 'Vypadá jako přídavné jméno, ale stojí místo podstatného (je podmětem).'),
      card('Najdi krátký tvar: <b>stár, starý, staré</b>', 'stár', 'Krátké tvary: rád, zdráv, hoden, schopen, povinen.'),
      card('Stupňuj: <b>dobrý, zlý, velký, malý</b>', 'lepší, horší, větší, menší', 'Nepravidelné stupňování. Nejvyšší: nejlepší, nejhorší, největší, nejmenší.'),
      card('Stupňuj: <b>dobře, špatně, mnoho, málo</b>', 'lépe, hůře, více, méně', 'Příslovce. Nejvyšší: nejlépe, nejhůře, nejvíce, nejméně.'),
      card('Utvoř 3. stupeň: <b>syrový, známý</b>', 'nejsyrovější, nejznámější', 'nej- + 2. stupeň (syrovější, známější).'),
      card('Utvoř příslovce: <b>tichý, hezký, zřejmý</b>', 'tiše, hezky, zřejmě', 'Příslovce od přídavných jmen končí na -e/-ě, -y nebo -o.'),
      card('Příslovce, nebo přídavné jméno? <i>Mluví <b>pomalu</b>. × <b>pomalá</b> řeč</i>', 'příslovce × přídavné jméno', 'Jak mluví? → příslovce. Jaká řeč? → přídavné jméno.'),
      card('Urči druh příslovce: <b>včera, nahoře, rychle, velmi</b>', 'času, místa, způsobu, míry', 'Kdy? kde? jak? jak moc?'),
    ],
  },
];
