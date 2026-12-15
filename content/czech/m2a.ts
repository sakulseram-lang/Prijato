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
          '<b>myslí</b> = sloveso (<i>Myslí na tebe</i>) × podstatné jméno <b>mysl</b>, 7. pád (<i>Myslí mu bloudila</i>)',
          '<b>kolem</b> = předložka (<i>kolem domu</i>) × příslovce (<i>jít kolem</i>)',
          '<b>že</b> = spojka (<i>Vím, že přijdeš</i>)',
          '<b>jak</b>, <b>kde</b>, <b>kdy</b> = příslovce (otázka) i spojka (uvozuje vedlejší větu)',
          '<b>to</b> = zájmeno (<i>To je pravda</i>) × částice',
        ]),
        mem(L('1. Podívej se na <b>větu</b>, ne jen na slovo.', '2. Zkus nahradit slovo jiným slovem stejného druhu. Za <b>jí</b> zkus „oběd“: <i>Jí oběd</i> → je to sloveso (dosadím „jí“ → „snídá“).', '3. Zkus slovo ohnout. Když jde <b>myslí</b> změnit na <b>myslím</b>, je to sloveso. Když jde změnit na <b>mysl, mysli, myslí, myslích</b>, je to podstatné jméno.')),
        trap('<b>Myslí</b> se v testu Cermatu objevilo ve větě, kde nešlo o sloveso: „<i>Myslí mu bloudilo slovo buldozer.</i>“ Bloudilo co? Slovo. Myslí tedy není podmět ani sloveso, je to <b>podstatné jméno ve 7. pádě</b> (čím? myslí). Obdobně <b>mysl</b>, <b>láska</b>, <b>ztráta</b>.'),
      ], [
        ex('slovní druh', 'Jaký slovní druh je slovo „se“ ve větě „Šli jsme se sestrou na procházku“?', [['Dá se nahradit „s“ a stojí před jménem?', 'Ano: <i>s sestrou</i> → „se“ je tu proto, že následují dvě souhlásky.'], ['Je to předložka.', '<b>předložka</b>']], 'předložka'),
        ex('slovní druh', 'Jaký slovní druh je slovo „jí“ ve větě „Babička jí polévku“?', [['Co babička dělá?', 'Jí = požívá jídlo, ptáme se: co dělá?'], ['Odpověď na „co dělá“ je sloveso.', '<b>sloveso</b> (jíst)']], 'sloveso'),
      ]),
      step('Neohebná slova', 'Předložky, spojky, částice a citoslovce podrobně', [
        p('U neohebných slov se v testech Cermatu často požaduje: <b>vypiš tři dvouslabičná neohebná slova</b>. Proto musíš (1) poznat neohebná slova a (2) umět spočítat slabiky.'),
        box('Předložky (stojí před jménem)', [
          '<b>jednoslabičné:</b> v, ve, na, do, z, ze, k, ke, od, po, za, nad, pod, před, při, přes, pro, bez, o, u, s, se',
          '<b>dvouslabičné:</b> mezi, vedle, proti, podle, kromě, během, díky, kolem, místo, kvůli, vůči, skrz',
          '<b>tříslabičné:</b> uprostřed, navzdory, pomocí, okolo',
        ]),
        box('Spojky (spojují slova a věty)', [
          '<b>jednoslabičné:</b> a, i, že, či, když, jak',
          '<b>dvouslabičné:</b> ale, nebo, aby, než, jestli, kdyby, ani',
          '<b>tříslabičné:</b> protože, jelikož, přestože, ačkoli',
        ]),
        box('Částice a citoslovce', ['<b>částice:</b> asi, snad, jen, ne, ať, kéž, prý, také, ani, právě, zrovna', '<b>citoslovce:</b> au, ouvej, bum, haf, mňau, ach, fuj, hurá']),
        sub('Jak počítat slabiky'),
        p('Slabik je tolik, kolik je v slově <b>samohlásek</b> (a, e, i, o, u, y a jejich dlouhé tvary), přičemž <b>dvojhlásky ou, au, eu</b> se počítají jako <b>jedna slabika</b>. Dále počítej <b>slabikotvorné r a l</b> (vlk, krk, smrk, prst): to je jedna slabika bez samohlásky.'),
        box('Příklady', ['<b>jednoslabičné:</b> před, přes, bez, ze, vlk, krk', '<b>dvouslabičné:</b> mezi (me-zi), vedle (ved-le), kolem, během, kromě, dnes, pouze (pou-ze)', '<b>tříslabičné:</b> uprostřed (u-pro-střed), pomocí, protože, dokonce']),
        trap('Slovo <b>ouvej</b> je citoslovce a v testu stálo na místě podmětu: <i>Ozvalo se hlasité ouvej.</i> Je neohebné, <b>dvouslabičné</b> (ou-vej), ale <b>není předložka ani spojka</b>, a přesto je v textu podmětem.'),
      ], [
        ex('slabiky', 'Vypiš z věty <i>„Přes řeku vede most a hned za ním stojí hrad.“</i> všechny jednoslabičné předložky.', [['Najdi předložky: přes řeku, za ním.', ''], ['Spočítej slabiky.', '<b>přes</b> (1), <b>za</b> (1)']], 'přes, za'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: slovní druhy', [
        traps('Pozor, chyták (slovní druhy)', [
          ['se', 'Může být zájmeno (<i>myje se</i>), předložka (<i>jdu se sestrou</i> = s sestrou), nebo součást slovesa (<i>bojí se</i>). Cermat se ptal: <i>kolikrát je „se“ předložkou?</i> Zkus místo „se“ dosadit „s“, a jde-li to, je to předložka.'],
          ['jí', 'Dvě slova: sloveso (<i>Jí oběd</i>) a zájmeno (<i>Dám jí knihu</i>). Zkus: dej <b>jí/ní</b> (zájmeno), <b>jí = jedl by</b> (sloveso).'],
          ['myslí', 'Sloveso (<i>on myslí</i>) i podstatné jméno <b>mysl</b> (<i>myslí mu bloudilo</i>).'],
          ['jednotce, ticho, tu', 'Slovo <b>jednotce</b> není číslovka, je to podstatné jméno (jednotka). <b>Ticho</b> je podstatné jméno, ne příslovce. Cermat to zkouší.'],
          ['ouvej', 'Citoslovce, i když stojí jako podmět.'],
          ['nesklonná slova (apartmá, kupé)', 'Jsou to podstatná jména, i když se nemění. Viz lekce 2.3.'],
          ['dvouslabičné neohebné slovo', 'Najdi všechna neohebná slova a spočítej slabiky. Nezapomeň na předložky, spojky a příslovce.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Jaký slovní druh je slovo „se“ ve větě „Šli jsme se sestrou ke kamarádovi“?', ['předložka', 'zájmeno', 'sloveso', 'částice'], 'předložka', L('Zkus nahradit slovo „se“ slovem „s“: s sestrou.', 'Jde to, je to <b>předložka</b>.')),
      mc('Jaký slovní druh je slovo „jí“ ve větě „Sestra jí polévku“?', ['sloveso', 'zájmeno', 'předložka'], 'sloveso', L('Říká, co sestra dělá: jí = požívá jídlo.', 'Je to <b>sloveso</b> (jíst).')),
      mc('Jaký slovní druh je slovo „jí“ ve větě „Dám jí knihu“?', ['zájmeno', 'sloveso', 'částice'], 'zájmeno', L('Zastupuje osobu: dám komu? jí = ženě.', 'Je to zájmeno <b>ona</b> ve 3. pádě.')),
      mc('Které z následujících slov je podstatné jméno?', ['myslí (Myslí mu bloudilo slovo.)', 'myslí (Myslí na tebe.)', 'myslí (Ona myslí rychle.)'], 'myslí (Myslí mu bloudilo slovo.)', L('V první větě je to 7. pád od <b>mysl</b>.', 'V ostatních větách je to sloveso.')),
      mc('Kolik jednoslabičných předložek je ve větě „Za domem u lesa se skrývá pes“?', ['dvě', 'tři', 'jedna', 'žádná'], 'dvě', L('Předložky jsou <b>za</b> a <b>u</b>.', '„se“ je zájmeno (zvratné). Obě předložky jsou jednoslabičné.')),
      mc('Které z následujících slov je neohebné a zároveň dvouslabičné?', ['vedle', 'okno', 'byl', 'jsou'], 'vedle', L('Vedle (ved-le) je předložka, tedy neohebné slovo.', 'Ostatní slova se ohýbají.')),
      mc('Jaký slovní druh je slovo „jednotce“ ve větě „Při jednotce výkonu nastal problém“?', ['podstatné jméno', 'číslovka', 'zájmeno', 'příslovce'], 'podstatné jméno', L('Slovo je od <b>jednotka</b> a skloňuje se.', 'Je to podstatné jméno (6. pád), ne číslovka.')),
      mc('Která slova jsou neohebná?', ['dnes, vedle, ale', 'dnes, dům, ale', 'vedle, zeď, ale', 'dnes, běžet, ale'], 'dnes, vedle, ale', L('Příslovce dnes, předložka vedle, spojka ale.', 'Ostatní skupiny obsahují ohebné slovo.')),
    ],
    cards: [
      card('Které jsou ohebné slovní druhy?', 'podstatná jména, přídavná jména, zájmena, číslovky, slovesa', 'Mění tvar: skloňují se nebo časují.'),
      card('Které jsou neohebné slovní druhy?', 'příslovce, předložky, spojky, částice, citoslovce', 'Tvar se nikdy nemění.'),
      card('Jak poznáš příslovce?', 'Neohebné, odpovídá na kde? kdy? jak?', 'dnes, tady, rychle, dolů.'),
      card('Jak poznáš předložku?', 'Stojí před jménem a bez něj nemá smysl', 'v, na, bez, během, vedle.'),
      card('Slovo „se“ – kdy je předložka?', 'Když jde nahradit „s“ (se sestrou)', 'Jinak je to zájmeno (myje se) nebo součást slovesa (bojí se).'),
      card('Slovo „jí“: dva slovní druhy', 'sloveso (jí oběd) × zájmeno (dám jí)', 'Sloveso je od jíst, zájmeno od ona.'),
      card('Slovo „myslí“: dva slovní druhy', 'sloveso (myslí na tebe) × podstatné jméno mysl (myslí mu bloudilo)', 'Podle věty.'),
      card('Jak spočítáš slabiky?', 'Počet samohlásek; ou, au, eu = jedna slabika; slabikotvorné r, l také', 'vlk = 1, krk = 1, mezi = 2, uprostřed = 3.'),
      card('Co je citoslovce?', 'Neohebné slovo pro zvuk nebo pocit (au, haf, ouvej)', 'Může stát i jako podmět.'),
      card('Slovo „jednotce“ je číslovka?', 'Ne, podstatné jméno', 'Od jednotka, skloňuje se.'),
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
        trap('<b>Děti</b> je ženský rod množného čísla (ty děti jsou, ne ti). <b>Lidé</b> je mužský životný. <b>Kuře</b> je střední rod. Podstatná jména typu <b>průvodčí, choť</b> (typ A) mají v 1. pádě jednotného čísla stejný tvar pro muže i ženu. Rod poznáš až při skloňování nebo z kontextu: <i>s průvodčím × s průvodčí</i>. U slov typu <b>číšník, vědkyně</b> (typ B) rod poznáš hned z tvaru.'),
      ], [
        ex('rod', 'Urči rod: <i>stroj, kost, moře, hrdina, popleta.</i>', [['Dosaď ten/ta/to.', L('ten stroj → <b>mužský rod neživotný</b>', 'ta kost → <b>ženský rod</b>', 'to moře → <b>střední rod</b>', 'ten hrdina → <b>mužský rod životný</b>', 'ten / ta popleta → <b>mužský i ženský rod</b> (podle toho, o koho jde)')]], 'stroj m. neživ., kost ž., moře stř., hrdina m. živ., popleta m. i ž.'),
      ]),
      step('Vzory', 'Vzory podstatných jmen', [
        p('<b>Vzor</b> říká, jak se slovo skloňuje. Vzor určíš podle <b>rodu</b> a podle <b>koncovky v 1. pádě</b>. Nauč se těchto 14 vzorů:'),
        box('Mužský rod životný', ['<b>pán</b> (tvrdé): pán, kluk, soused, hoch, bratr', '<b>muž</b> (měkké): muž, učitel, zloděj, zvonař, příznivec', '<b>předseda</b> (-a): předseda, hrdina, kolega, turista', '<b>soudce</b> (-e): soudce, správce, sluha']),
        box('Mužský rod neživotný', ['<b>hrad</b> (tvrdé): hrad, strom, stůl, dům', '<b>stroj</b> (měkké): stroj, nůž, pokoj, počítač']),
        box('Ženský rod', ['<b>žena</b> (-a): žena, kniha, voda, hora', '<b>růže</b> (-e, -ě): růže, židle, ulice, země', '<b>píseň</b> (měkká souhláska): píseň, koupel, nádrž, stráň, hůl', '<b>kost</b> (souhláska, 2. pád -i): kost, noc, věc, ves, mysl']),
        box('Střední rod', ['<b>město</b> (-o): město, okno, slovo, jablko', '<b>moře</b> (-e): moře, pole, srdce', '<b>kuře</b> (-ě, množné -ata): kuře, děvče, zvíře', '<b>stavení</b> (-í): stavení, nádraží, náměstí']),
        mem(L('1. Nejdřív rod, pak koncovka 1. pádu.', '2. U <b>píseň × kost</b> pomůže 2. pád jednotného čísla: <b>písně</b> (-e) × <b>kosti</b> (-i).', '3. U <b>kuře × moře</b> pomůže množné číslo: <b>kuřata</b> × <b>moře</b>.')),
        trap('Množné číslo od <b>kuře</b> je <b>kuřata</b>, ne „kuřeta“ (a ne „kuře“ jako u slova moře). A <b>kolega</b> se skloňuje jako <b>předseda</b>, ale 6. pád množného čísla je <b>o kolezích</b>.'),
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
      step('Chytáky z Cermatu', 'Chytáky z testů: podstatná jména', [
        p('V testech Cermatu se po tobě nežádá jen určit pád. Často máš <b>vypsat tři podstatná jména, která splňují víc podmínek najednou</b> (pád + slabiky + rod + vzor). Postup:'),
        mem(L('1. Najdi <b>všechna</b> podstatná jména v dané části textu.', '2. U každého zapiš: základní tvar, rod, vzor, pád, číslo, počet slabik.', '3. Škrtej, dokud nezůstanou jen ta, která splňují <b>všechno</b>. Za špatně napsané slovo se body ztrácejí.')),
        traps('Pozor, chyták (podstatná jména)', [
          ['Vypiš podstatná jména vzoru muž', 'Hledej slova jako <b>zloději, příznivců, zvonaře</b> (základní tvary zloděj, příznivec, zvonař). Podstatná jména na -ec, -ař, -ěj patří k <b>muži</b>.'],
          ['Vypiš podstatná jména vzoru píseň (ve všech pádech)', 'Hledej slova jako <b>nádrž, koupel, stráň</b>. Ve větě mohou stát v jiném pádě (nádrže, koupelí, stráních). Vždycky si je převeď do 1. pádu a podívej se na vzor.'],
          ['Podstatná jména středního rodu tříslabičná v 1. pádě jednotného čísla', 'Hledej 1. pád jednotného čísla, ne všechna střední jména. Např. <b>sluníčko, nádraží, stavení, pozorování</b>. Slabiky počítej v 1. pádě jednotného čísla.'],
          ['Podstatná jména ve 4. pádě: dvouslabičná', 'Zeptej se: <b>koho? co?</b> + sloveso. Např. <i>koupil auto, vidí dům, drží míč</i>. Pozor na 1. a 4. pád množného čísla: <i>Děti čtou knihy</i> (děti = 1. pád, knihy = 4. pád).'],
          ['3., 6., 7. pád', '3. pád: komu? čemu? (k lesu, díky pomoci). 6. pád: vždy s předložkou (o, na, v, po, při). 7. pád: s kým? s čím? (s dobrou chutí).'],
          ['Kuře, kuřata', 'Množné číslo středního rodu <b>kuře</b> je <b>kuřata</b>.'],
          ['Kolega, o kolezích', 'Mužský rod životný, vzor předseda, ale množné číslo: kolegové, o kolezích, kolegům.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Ve větě „Dcera večer vařila polévku z čerstvé zeleniny“ je slovo „polévku“ ve:', ['4. pádě', '2. pádě', '7. pádě', '1. pádě'], '4. pádě', L('Vařila koho? co? → polévku.', 'Je to <b>4. pád</b>.')),
      mc('Ve větě „Jdu s ženou ke sestře o víkendu“ je slovo „sestře“ ve:', ['3. pádě', '6. pádě', '4. pádě', '2. pádě'], '3. pádě', L('Předložka <b>k</b> chce 3. pád.', 'Ke komu? → sestře.')),
      mc('Které podstatné jméno se skloňuje podle vzoru muž?', ['zloděj', 'hrad', 'město', 'kost'], 'zloděj', L('Zloděj je mužský rod životný a končí na měkkou souhlásku.', 'Patří ke vzoru <b>muž</b>.')),
      mc('Které podstatné jméno se skloňuje podle vzoru píseň?', ['koupel', 'kost', 'růže', 'žena'], 'koupel', L('Končí na měkkou souhlásku, ženský rod, 2. pád je <b>koupele</b>.', 'Vzor <b>píseň</b>.')),
      mc('Které podstatné jméno se skloňuje podle vzoru kost?', ['noc', 'píseň', 'koupel', 'ulice'], 'noc', L('2. pád jednotného čísla je <b>noci</b> (končí na -i).', 'Vzor <b>kost</b>.')),
      mc('Množné číslo slova „kuře“ je:', ['kuřata', 'kuřeta', 'kuře', 'kuříčata'], 'kuřata', L('Slovo kuře se skloňuje podle vzoru <b>kuře</b>.', 'Množné číslo: kuřata.')),
      mc('Které slovo je mužského rodu životného?', ['kolega', 'strom', 'stůl', 'hrad'], 'kolega', L('Je to osoba. Končí na -a, ale vzor je <b>předseda</b>.', 'Ostatní jsou mužského rodu neživotného.')),
      mc('Které z následujících podstatných jmen je typu A (rod poznáš až z kontextu)?', ['průvodčí', 'číšník', 'vědkyně', 'hrdina'], 'průvodčí', L('Průvodčí je muž i žena, skloňuje se jako přídavné jméno.', 'Ostatní slova mají rod jasný z tvaru.')),
    ],
    cards: [
      card('Pády a otázky', '1. kdo? co? 2. koho? čeho? 3. komu? čemu? 4. koho? co? 5. oslovení 6. o kom? o čem? 7. s kým? s čím?', 'Pád poznáš podle otázky a předložky.'),
      card('Jak poznáš rod?', 'ten (m.), ta (ž.), to (stř.)', 'Mužský rod: životný (osoby, zvířata) × neživotný.'),
      card('Které pády mají stejný tvar v množném čísle?', '1., 4. a 5. pád (ženy, města)', 'O pádu rozhodne věta a otázka.'),
      card('Vzory mužského rodu životného', 'pán, muž, předseda, soudce', 'kluk, zloděj, hrdina, správce.'),
      card('Vzory mužského rodu neživotného', 'hrad, stroj', 'strom, stůl, dům × nůž, pokoj.'),
      card('Vzory ženského rodu', 'žena, růže, píseň, kost', 'píseň: písně, koupele; kost: kosti, noci.'),
      card('Vzory středního rodu', 'město, moře, kuře, stavení', 'kuře: kuřata.'),
      card('Zloděj, příznivec, zvonař: jaký vzor?', 'muž', 'Mužský rod životný, měkká souhláska.'),
      card('Nádrž, koupel, stráň: jaký vzor?', 'píseň', '2. pád jednotného čísla: nádrže, koupele.'),
      card('Co je podstatné jméno typu A × B?', 'A: průvodčí, choť (rod z kontextu); B: číšník, vědkyně (rod hned z tvaru)', 'U typu A: s průvodčím × s průvodčí.'),
      card('Na stole × na stůl: pády', 'na stole = 6. pád (kde?), na stůl = 4. pád (kam?)', 'Ptej se kam? a kde?.'),
      card('Kuře – množné číslo', 'kuřata', 'Ne „kuřeta“.'),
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
        trap('<b>Toxiny</b> není pomnožné jméno: existuje i jednotné číslo <b>toxin</b>. Naopak <b>dveře</b> jsou pomnožné (neexistuje „dveř“). <b>Silo</b> je jednotné číslo. Pomnožné jméno má <b>pouze</b> množné číslo, ne jen tvar v množném čísle.'),
        trap('<b>Děti</b> nejsou pomnožné (existuje <b>dítě</b>). <b>Lidé</b> nejsou pomnožné (existuje <b>člověk</b>), tvar množného čísla jiný. A <b>hodiny</b> mají význam „stroj na měření času“ (pomnožné) i význam „vyučovací hodiny“ (jednotné číslo: hodina).'),
      ], [
        ex('pomnožná', 'Který z následujících tvarů je pomnožné jméno: <i>dveře, toxiny, domy, kola</i>?', [['U každého zkus jednotné číslo.', L('dveře → „dveř“ neexistuje', 'toxiny → toxin existuje', 'domy → dům', 'kola → kolo')]], 'dveře'),
      ]),
      step('Nesklonná jména', 'Nesklonná podstatná jména', [
        p('<b>Nesklonná</b> podstatná jména nemění tvar ve všech pádech. Nejčastěji jsou to slova <b>cizího původu</b>: <b>kupé, taxi, apartmá, menu, hobby, tabu, klišé, interview, alibi</b>.'),
        box('Příklady nesklonných jmen', ['to <b>kupé</b>, v <b>kupé</b>, s <b>kupé</b>', 'to <b>taxi</b>, jedu <b>taxi</b>, o <b>taxi</b>', 'v našem <b>apartmá</b>, bez <b>apartmá</b>, o <b>apartmá</b>']),
        trap('Cermat dal vedle sebe sklonná a nesklonná jména: <i>praxe</i> (praxi, praxí), <i>mínění</i> (o mínění, s míněním), <i>bankovka</i> (bankovku) se skloňují. Jen <b>apartmá</b> (v apartmá, s apartmá) zůstává stejné.'),
        mem(L('1. Nesklonné jméno má <b>stejný tvar ve všech pádech</b>.', '2. Poznáš ho tak, že zkusíš změnit pád: <b>apartmá, apartmá, apartmá …</b>', '3. Slova typu <i>nádraží, mínění</i> se mění v jiných pádech (nádraží → nádražím), proto jsou sklonná.')),
      ], [
        ex('nesklonné', 'Které z těchto jmen je nesklonné: <i>taxi, kuře, praxe, nádraží</i>?', [['Zkus měnit pády: o taxi, s taxi.', 'Tvar zůstává stejný.'], ['Ostatní se mění: kuřete, praxi, nádražím.', '']], 'taxi'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: druhy podstatných jmen', [
        traps('Pozor, chyták (druhy jmen)', [
          ['Pomnožné × množné číslo', '<b>Dveře</b> jsou pomnožné (neexistuje „dveř“). <b>Toxiny, domy, koně</b> nejsou: mají jednotné číslo.'],
          ['Nesklonné jméno', 'Nejčastěji slova cizího původu: <b>apartmá, kupé, taxi, menu, hobby</b>. Tvar se ve větě nemění.'],
          ['Hromadná × látková', '<b>listí, ptactvo</b> = hromadná (skupina), <b>voda, písek</b> = látková.'],
          ['Zpodstatnělé přídavné jméno', 'Vypadá jako přídavné jméno, ale funguje jako podstatné: <b>nemocný, vedoucí, dotyčný</b>. Viz lekce 2.4.'],
          ['Typ A × typ B', '<b>Průvodčí, choť</b> (typ A): rod z kontextu. <b>Číšník, vědkyně</b> (typ B): rod z tvaru.'],
          ['Vlastní jména', 'Velké písmeno, ale pozor: <b>Země</b> (planeta) × <b>země</b> (obecné).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Které z následujících podstatných jmen je pomnožné?', ['dveře', 'toxiny', 'domy', 'okna'], 'dveře', L('Jednotné číslo „dveř“ neexistuje.', 'Všechna ostatní mají jednotné číslo.')),
      mc('Které z následujících podstatných jmen je nesklonné?', ['apartmá', 'praxe', 'mínění', 'bankovka'], 'apartmá', L('Apartmá se ve všech pádech píše stejně.', 'Ostatní se skloňují.')),
      mc('Které z následujících podstatných jmen je abstraktní?', ['strach', 'stůl', 'pes', 'voda'], 'strach', L('Strach si nemůžeš nakreslit.', 'Je to abstraktní jméno.')),
      mc('Které z následujících podstatných jmen je hromadné?', ['listí', 'list', 'strom', 'voda'], 'listí', L('Označuje skupinu listů.', 'Je v jednotném čísle.')),
      mc('Které z následujících podstatných jmen je látkové?', ['písek', 'les', 'dítě', 'mládež'], 'písek', L('Označuje látku.', 'Ostatní jsou jednotlivá nebo hromadná.')),
      mc('Které slovo je vlastní jméno?', ['Vltava', 'řeka', 'hora', 'náměstí'], 'Vltava', L('Je to jméno jedné konkrétní řeky.', 'Ostatní jsou obecná jména.')),
      mc('Které podstatné jméno je nesklonné?', ['kupé', 'nádraží', 'stavení', 'moře'], 'kupé', L('Kupé se nemění: v kupé, s kupé.', 'Ostatní mají koncovky: nádraží → nádražím.')),
      mc('Které slovo je pomnožné jméno?', ['kalhoty', 'ruce', 'děti', 'lidé'], 'kalhoty', L('Existují jen v množném čísle.', 'Slova děti, lidé, ruce mají jednotné číslo (dítě, člověk, ruka).')),
    ],
    cards: [
      card('Obecná × vlastní jména', 'Obecná označují druh (město), vlastní jednu věc (Brno)', 'Vlastní se píšou velkým písmenem.'),
      card('Konkrétní × abstraktní jména', 'Konkrétní: stůl, pes. Abstraktní: láska, strach, radost', 'Abstraktní si nemůžeš nakreslit.'),
      card('Hromadná podstatná jména', 'listí, kamení, ptactvo, mládež, lidstvo', 'Jednotné číslo, označují skupinu.'),
      card('Látková podstatná jména', 'voda, mléko, zlato, písek, sůl', 'Označují látku.'),
      card('Pomnožná podstatná jména', 'dveře, kalhoty, nůžky, brýle, housle, Vánoce, narozeniny', 'Mají jen množné číslo.'),
      card('Je „toxiny“ pomnožné?', 'Ne, existuje toxin', 'Pomnožné nemá jednotné číslo.'),
      card('Nesklonná podstatná jména', 'apartmá, kupé, taxi, menu, hobby, tabu, klišé, alibi', 'Mají stejný tvar ve všech pádech.'),
      card('Jsou „praxe“ a „mínění“ nesklonná?', 'Ne, skloňují se (praxi, mínění → mínění)', 'Praxe má pády, mínění se skloňuje podle vzoru stavení.'),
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
        trap('Slova jako <b>poslední, další, cizí, domácí, ranní</b> jsou <b>měkká</b>, i když se na první pohled zdají být „obyčejná“. Cermat v testu požadoval: <i>vypiš tři přídavná jména, která se skloňují podle vzoru jarní</i>. Hledej slova s koncovkou <b>-í</b> (a ne -í ve sloves).'),
        trap('V množném čísle se ptej: <b>které</b> je pád? <b>Pomalá ztráta × pomalou ztrátu</b>. Koncovky se mění podle pádu a rodu.'),
      ], [
        ex('vzor', 'Urči vzor: <i>poslední, malý, matčin, domácí.</i>', [['Podívej se na koncovku v 1. pádě.', L('poslední → <b>jarní</b> (měkké)', 'malý → <b>mladý</b> (tvrdé)', 'matčin → <b>přivlastňovací</b>', 'domácí → <b>jarní</b> (měkké)')]], 'jarní, mladý, přivlastňovací, jarní'),
      ]),
      step('Zpodstatnělá a krátké tvary', 'Zpodstatnělá přídavná jména a krátké tvary', [
        p('<b>Zpodstatnělé přídavné jméno</b> vypadá a skloňuje se jako přídavné jméno, ale ve větě má <b>funkci podstatného jména</b> (nemá žádné podstatné jméno, ke kterému by se vztahovalo).'),
        box('Zpodstatnělá přídavná jména', ['<b>nemocný</b> (Nemocný odpočívá.), <b>vedoucí</b> (Vedoucí zavolal.), <b>dotyčný</b>, <b>přítomný</b>, <b>cestující</b>, <b>zaměstnaný</b>', '<b>mladí</b>, <b>staří</b>, <b>moudří</b>, <b>chudí</b> (Chudí potřebují pomoc.)']),
        box('Krátké tvary přídavných jmen', ['<b>starý → stár</b> (Je stár.), <b>rád</b>, <b>hoden</b>, <b>povinen</b>, <b>vinen</b>, <b>schopen</b>, <b>ochoten</b>, <b>zdráv</b>, <b>spokojen</b>, <b>nemocen</b>', 'Krátký tvar se používá jen v 1. pádě jednotného i množného čísla.']),
        trap('Přídavné jméno <b>tichou</b> ve větě <i>„Šel tichou ulicí.“</i> není krátký tvar. Je to dlouhý tvar ženského rodu v 7. pádě. Cermat v testu požadoval, aby žák rozhodl, které z přídavných jmen je v krátkém tvaru (<i>stár, rád, hoden</i>).'),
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
          '<b>způsobu:</b> rychle, dobře, tiše, hezky, jízlivě, dobře',
          '<b>míry:</b> velmi, hodně, málo, trochu, příliš',
          '<b>příčiny a účelu:</b> proto, nadarmo',
        ]),
        box('Tvoření od přídavných jmen', ['nový → <b>nově</b>, dobrý → <b>dobře</b>, rychlý → <b>rychle</b>, pěkný → <b>pěkně</b>, zřejmý → <b>zřejmě</b>', 'koncovka <b>-e/-ě</b>: nově, dobře, jarně; koncovka <b>-y</b> nebo <b>-o</b>: hezky, česky, dlouho, blízko, daleko']),
        trap('<b>Pozor na rozdíl</b> příslovce × přídavné jméno: <i>Mluví pomalu</i> (jak? → příslovce), <i>pomalá řeč</i> (jaká? → přídavné jméno). A taky: <i>je to <b>dobře</b></i> × <i>je to <b>dobré</b></i>.'),
      ], [
        ex('příslovce', 'Utvoř příslovce od přídavného jména: <i>tichý, jízlivý, zřejmý.</i>', [['Přidej -e/-ě nebo -y.', L('tichý → <b>tiše</b> (změkčení ch → š)', 'jízlivý → <b>jízlivě</b>', 'zřejmý → <b>zřejmě</b>')]], 'tiše, jízlivě, zřejmě'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: přídavná jména a příslovce', [
        traps('Pozor, chyták (přídavná jména)', [
          ['Zpodstatnělé přídavné jméno', 'Vypadá jako přídavné jméno, ale stojí místo podstatného: <b>dotyčný</b>, <b>přítomný</b>. Cermat se ptal, kolik zpodstatnělých přídavných jmen je v odstavci. Zkus: <i>Jaké podstatné jméno si k slovu domyslím?</i> Žádné? Pak je zpodstatnělé.'],
          ['Krátké tvary', '<b>stár</b>, <b>rád</b>, <b>hoden</b> jsou krátké tvary. Slovo <b>tichou</b> ne (dlouhý tvar ženského rodu).'],
          ['Vzor jarní', 'Měkká přídavná jména: <b>poslední, další, jarní, cizí, domácí</b>. Hledej koncovku -í.'],
          ['Přivlastňovací × tvrdá', '<b>Otcův, matčin, Petrův</b> jsou přivlastňovací. Slovo <b>otcovský</b> už přivlastňovací není, je to tvrdé přídavné jméno (jako mladý).'],
          ['Přídavná jména v 7. pádě množného čísla', 'Ptej se: <i>s jakými?</i> Např. <b>s vychytralými, s novými, s jarními</b>.'],
          ['Stupňování', '<b>nejsyrovější</b>, <b>nejznámější</b> (ne „nejznámnější“), <b>nejvýznamnější</b>.'],
          ['Příslovce × předložka', '<b>kolem</b> domu (předložka) × <b>jít kolem</b> (příslovce).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Které z následujících přídavných jmen se skloňuje podle vzoru jarní?', ['poslední', 'nový', 'matčin', 'velký'], 'poslední', L('Končí na <b>-í</b>.', 'Je to měkké přídavné jméno.')),
      mc('Které slovo je zpodstatnělé přídavné jméno? „Nemocný potřebuje klid.“', ['nemocný', 'potřebuje', 'klid'], 'nemocný', L('Skloňuje se jako přídavné jméno, ale ve větě je podmětem.', 'Není tu další podstatné jméno, ke kterému by se vztahovalo.')),
      mc('Které přídavné jméno je v krátkém tvaru?', ['stár', 'starý', 'staré', 'starého'], 'stár', L('Krátký tvar: Je stár, rád, hoden.', 'Ostatní jsou dlouhé tvary.')),
      mc('Který tvar je 3. stupněm přídavného jména „syrový“?', ['nejsyrovější', 'syrovější', 'nejsyrový', 'nejsyrovnější'], 'nejsyrovější', L('syrový → syrovější → nejsyrovější.', 'Přidáme nej- k 2. stupni.')),
      mc('Který tvar je 2. stupněm slova „dobrý“?', ['lepší', 'dobřejší', 'nejlepší', 'víc dobrý'], 'lepší', L('Je to nepravidelné stupňování.', 'dobrý → lepší → nejlepší.')),
      mc('Příslovce od přídavného jména „tichý“ je:', ['tiše', 'tichě', 'tichu', 'tichou'], 'tiše', L('Souhláska ch se změkčí na š.', 'tichý → tiše.')),
      mc('Které slovo je příslovce? „Mluví pomalu a tiše.“', ['pomalu', 'Mluví', 'a'], 'pomalu', L('Odpovídá na otázku <b>jak</b>.', 'Je neohebné.')),
      mc('Které z následujících slov je přivlastňovací přídavné jméno?', ['otcův', 'otcovský', 'otec', 'otcovi'], 'otcův', L('Říká, čí něco je.', 'Končí na <b>-ův</b>.')),
    ],
    cards: [
      card('Tři vzory přídavných jmen', 'mladý (tvrdé), jarní (měkké), otcův/matčin (přivlastňovací)', 'Podle koncovky v 1. pádě.'),
      card('Měkká přídavná jména', 'jarní, cizí, poslední, další, domácí', 'Končí vždy na -í.'),
      card('Co je zpodstatnělé přídavné jméno?', 'Přídavné jméno, které funguje jako podstatné', 'nemocný, vedoucí, dotyčný, přítomní.'),
      card('Krátké tvary přídavných jmen', 'stár, rád, hoden, povinen, schopen', 'Jen v 1. pádě.'),
      card('Stupňování: dobrý, špatný, velký, malý', 'lepší, horší, větší, menší', 'Nejvyšší stupeň: nejlepší, nejhorší, největší, nejmenší.'),
      card('Stupňování příslovcí: dobře, špatně, mnoho, málo', 'lépe, hůře, více, méně', 'Nejvyšší: nejlépe, nejhůře, nejvíce, nejméně.'),
      card('Příslovce od tichý, jízlivý, zřejmý', 'tiše, jízlivě, zřejmě', 'Koncovka -e/-ě.'),
      card('Druhy příslovcí', 'místa, času, způsobu, míry, příčiny', 'tam, dnes, rychle, velmi, proto.'),
    ],
  },
];
