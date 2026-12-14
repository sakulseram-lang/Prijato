import { box, mem, p, trap, type CzLesson } from './types';
import { ex, L, mc, step } from './build';

export const MODUL2: CzLesson[] = [
  // ───────────────────────── 2.1 ─────────────────────────
  {
    id: '2.1', name: 'Slovní druhy',
    steps: [
      step('Deset slovních druhů', 'Deset slovních druhů', [
        p('Slova se dělí na <b>ohebná</b> (mění tvar) a <b>neohebná</b> (tvar se nemění).'),
        box('Slovní druhy', ['<b>ohebná:</b> podstatná jména, přídavná jména, zájmena, číslovky, slovesa', '<b>neohebná:</b> příslovce, předložky, spojky, citoslovce, částice']),
      ], [ex('slovní druh', 'Jaký slovní druh je slovo „dolů“? (příslovce / předložka)', [['Mění se slovo?', 'Ne, je neohebné.'], ['Ptáme se: kam?', 'Říká, kam něco jde → <b>příslovce</b>.']], 'příslovce')]),
      step('Homonyma', 'Stejné slovo, jiný slovní druh', [
        p('Stejně znějící slovo může být jiný slovní druh. Rozhoduje <b>věta</b>.'),
        mem(L('1. <b>se</b>: Myje se (zájmeno). Jdu se mnou (předložka).', '2. <b>jí</b>: Jí oběd (sloveso jíst). Dám jí knihu (zájmeno ona).', '3. <b>myslí</b>: Myslí na tebe (sloveso).')),
        trap('Slovo <b>že</b> je vždy spojka (Věděl jsem, že přijdeš). Slovo <b>co</b> bývá zájmeno (Co chceš?).'),
      ], [ex('slovní druh', 'Jaký slovní druh je slovo „myslí“ ve větě „Myslí na tebe“? (sloveso / předložka)', [['Co slovo říká?', 'Co někdo dělá.'], ['Co dělá, je sloveso.', '<b>sloveso</b>']], 'sloveso')]),
    ],
    bank: [
      mc('Jaký slovní druh je slovo „dolů“?', ['příslovce', 'předložka', 'spojka'], 'příslovce', L('Slovo se nemění a říká, kam.', 'Je to <b>příslovce</b>.')),
      mc('Jaký slovní druh je slovo „během“ ve větě „Zavolám během večera“?', ['předložka', 'příslovce', 'sloveso'], 'předložka', L('Slovo stojí před podstatným jménem „večera“.', 'Je to <b>předložka</b>.')),
      mc('Jaký slovní druh je slovo „myslí“ ve větě „Myslí na tebe“?', ['sloveso', 'předložka', 'zájmeno'], 'sloveso', L('Říká, co někdo dělá.', 'Je to <b>sloveso</b>.')),
      mc('Jaký slovní druh je slovo „se“ ve spojení „se mnou“?', ['předložka', 'zájmeno', 'spojka'], 'předložka', L('Stojí před zájmenem „mnou“.', 'Je to <b>předložka</b> (s).')),
      mc('Jaký slovní druh je slovo „že“ ve větě „Věděl jsem, že přijdeš“?', ['spojka', 'zájmeno', 'částice'], 'spojka', L('Spojuje dvě věty.', 'Je to <b>spojka</b>.')),
      mc('Jaký slovní druh je slovo „jí“ ve větě „Jí oběd“?', ['sloveso', 'zájmeno', 'předložka'], 'sloveso', L('Říká, co dělá: jí = jíst.', 'Je to <b>sloveso</b>.')),
    ],
  },
  // ───────────────────────── 2.2 ─────────────────────────
  {
    id: '2.2', name: 'Podstatná jména: pád, číslo, rod, vzor',
    steps: [
      step('Pád a číslo', 'Pád a číslo', [
        p('Pád poznáš podle <b>otázky</b>.'),
        box('Pády', ['1. pád: kdo, co?', '2. pád: koho, čeho?', '3. pád: komu, čemu?', '4. pád: koho, co?', '6. pád: o kom, o čem?', '7. pád: s kým, s čím?']),
        mem(L('1. Pády jsou 1. až 7.', '2. Čísla jsou jednotné a množné.')),
      ], [ex('pád', 'Ve větě „Jdu s ženou“ je slovo „ženou“ v pádě: (7. / 4.)', [['Zeptej se: s kým?', 'S ženou → 7. pád.']], '7. pád')]),
      step('Rod a vzor', 'Rod a vzor', [
        p('Vzor určíš podle <b>rodu</b> a podle <b>koncovky v 1. pádě</b>.'),
        box('Vzory', ['<b>mužský:</b> pán, muž (osoby), hrad, stroj (věci)', '<b>ženský:</b> žena, růže, píseň, kost', '<b>střední:</b> město, moře, kuře, stavení']),
        trap('Množné číslo od <b>kuře</b> je <b>kuřata</b>, ne kuřeta.'),
      ], [ex('vzor', 'Slovo „píseň“ patří ke vzoru: (píseň / stavení)', [['Jaký má rod?', 'Ženský.'], ['Končí na souhlásku, jako píseň.', '<b>píseň</b>']], 'píseň')]),
      step('4., 6. a 7. pád', '4., 6. a 7. pád', [
        mem(L('1. 4. pád: vidím <b>ženu</b>.', '2. 6. pád: o <b>písni</b> (po předložce o).', '3. 7. pád: s <b>ženou</b>.')),
      ], [ex('tvar slova', 'Mluvím o ____. (píseň)', [['Po předložce „o“ je 6. pád.', 'O kom, o čem? O písni.']], 'písni')]),
    ],
    bank: [
      mc('Vidím ____.', ['ženu', 'žena', 'ženou'], 'ženu', L('Ptáme se: koho vidím? To je 4. pád.', 'Správně: <b>ženu</b>.')),
      mc('Bydlím blízko ____.', ['hradu', 'hrad', 'hradem'], 'hradu', L('Ptáme se: blízko čeho? To je 2. pád.', 'Správně: <b>hradu</b>.')),
      mc('Mluvili jsme o ____.', ['písni', 'píseň', 'písní'], 'písni', L('Po předložce o je 6. pád.', 'Správně: <b>o písni</b>.')),
      mc('S ____ mluvím.', ['ženou', 'ženu', 'žena'], 'ženou', L('Ptáme se: s kým? To je 7. pád.', 'Správně: <b>s ženou</b>.')),
      mc('Slovo „píseň“ je rodu:', ['ženského', 'mužského', 'středního'], 'ženského', L('Vzor píseň je ženský rod.', 'Správně: <b>ženského</b>.')),
      mc('Množné číslo od slova „kuře“ je:', ['kuřata', 'kuřeta', 'kuřat'], 'kuřata', L('Střední rod, vzor kuře.', 'V 1. pádě množného čísla je <b>kuřata</b>.')),
    ],
  },
  // ───────────────────────── 2.3 ─────────────────────────
  {
    id: '2.3', name: 'Druhy podstatných jmen',
    steps: [
      step('Podle významu', 'Pomnožná, hromadná, látková', [
        mem(L('1. <b>Pomnožná</b> se používají jen v množném čísle: dveře, nůžky, brýle.', '2. <b>Hromadná</b> označují skupinu: listí, mládež.', '3. <b>Látková</b> označují látku: mléko, cukr.')),
      ], [ex('druh jména', 'Slovo „dveře“ je podstatné jméno: (pomnožné / hromadné)', [['Říkáme „jedny dveře“ i „dveře“?', 'Používá se jen v množném čísle → <b>pomnožné</b>.']], 'pomnožné')]),
      step('Zpodstatnělá, nesklonná, činitelská', 'Zpodstatnělá, nesklonná a činitelská', [
        mem(L('1. <b>Zpodstatnělá přídavná jména</b>: vedoucí, nemocný (jako osoba).', '2. <b>Nesklonná</b> se nemění: apartmá, kupé, taxi.', '3. <b>Činitelská</b> označují toho, kdo něco dělá: učitel, pisatel.')),
        trap('<b>vedoucí</b> je původně přídavné jméno, ale v „vedoucí řekl“ (= šéf) je zpodstatnělé.'),
      ], [ex('druh jména', 'Slovo „učitel“ je jméno: (činitelské / hromadné)', [['Označuje toho, kdo něco dělá?', 'Ano, učí → <b>činitelské</b>.']], 'činitelské')]),
    ],
    bank: [
      mc('Slovo „dveře“ je podstatné jméno:', ['pomnožné', 'hromadné', 'látkové'], 'pomnožné', L('Používá se jen v množném čísle.', 'Je to <b>pomnožné</b> jméno.')),
      mc('Slovo „listí“ je podstatné jméno:', ['hromadné', 'pomnožné', 'látkové'], 'hromadné', L('Označuje celou skupinu listů.', 'Je to <b>hromadné</b> jméno.')),
      mc('Slovo „mléko“ je podstatné jméno:', ['látkové', 'hromadné', 'činitelské'], 'látkové', L('Označuje látku.', 'Je to <b>látkové</b> jméno.')),
      mc('Slovo „vedoucí“ (= šéf) je:', ['zpodstatnělé přídavné jméno', 'nesklonné jméno', 'pomnožné jméno'], 'zpodstatnělé přídavné jméno', L('Původně je to přídavné jméno.', 'Používá se jako podstatné: <b>zpodstatnělé</b>.')),
      mc('Slovo „kupé“ je podstatné jméno:', ['nesklonné', 'pomnožné', 'činitelské'], 'nesklonné', L('Tvar se při skloňování nemění.', 'Je to <b>nesklonné</b> jméno.')),
      mc('Slovo „učitel“ je podstatné jméno:', ['činitelské', 'hromadné', 'látkové'], 'činitelské', L('Označuje toho, kdo něco dělá (učí).', 'Je to <b>činitelské</b> jméno.')),
    ],
  },
  // ───────────────────────── 2.4 ─────────────────────────
  {
    id: '2.4', name: 'Přídavná jména a příslovce',
    steps: [
      step('Stupňování', 'Stupňování přídavných jmen', [
        mem(L('1. rychlý → rychl<b>ejší</b> → <b>nej</b>rychlejší', '2. dobrý → <b>lepší</b> → <b>nej</b>lepší')),
      ], [ex('2. stupeň', 'Doplň 2. stupeň: rychlý → ____', [['2. stupeň se tvoří příponou -ejší.', 'rychlejší']], 'rychlejší')]),
      step('Příslovce', 'Příslovce', [
        p('Příslovce od přídavného jména tvoříme většinou koncovkou <b>-e/-ě, -o, -y</b>: hezký → hezky.'),
        mem(L('1. Příslovce říká: jak, kde, kdy.', '2. <b>Stavové příslovce</b> říká, v jakém stavu něco je: je zima, je teplo.')),
      ], [ex('tvoření', 'Příslovce k „hezký“ je ____.', [['Změníme koncovku -ý na -y.', 'hezky']], 'hezky')]),
      step('Předložkové vazby', 'Kvůli, díky, vzhledem k', [
        mem(L('1. <b>kvůli</b> + 3. pád: kvůli tobě.', '2. <b>díky</b> + 3. pád: díky tobě.', '3. <b>vzhledem k</b> + 3. pád: vzhledem k dešti.')),
        trap('Po „díky“ a „kvůli“ je <b>3. pád</b>, ne 4. Neříkáme „díky tebe“.'),
      ], [ex('pád', 'Kvůli ____ jsem přišel pozdě. (ty / tobě)', [['Po „kvůli“ je 3. pád.', 'komu? tobě']], 'tobě')]),
    ],
    bank: [
      mc('2. stupeň od slova „rychlý“:', ['rychlejší', 'nejrychlejší', 'rychle'], 'rychlejší', L('2. stupeň má příponu <b>-ější</b>.', 'Správně: rychlejší.')),
      mc('2. stupeň od slova „dobrý“:', ['lepší', 'dobřejší', 'nejlepší'], 'lepší', L('Je to nepravidelné stupňování.', 'dobrý → <b>lepší</b> → nejlepší.')),
      mc('Příslovce k slovu „hezký“ je:', ['hezky', 'hezkí', 'hezká'], 'hezky', L('Koncovku -ý změníme na <b>-y</b>.', 'Správně: hezky.')),
      mc('Kvůli ____ jsem přišel pozdě.', ['tobě', 'tebe', 'tebou'], 'tobě', L('Po „kvůli“ je 3. pád.', 'Správně: <b>kvůli tobě</b>.')),
      mc('Díky ____ jsme to zvládli.', ['tobě', 'tebe', 'tebou'], 'tobě', L('Po „díky“ je 3. pád.', 'Správně: <b>díky tobě</b>.')),
      mc('Vzhledem k ____ jsme zůstali doma.', ['dešti', 'déšť', 'deště'], 'dešti', L('Po „vzhledem k“ je 3. pád.', 'Správně: <b>vzhledem k dešti</b>.')),
    ],
  },
  // ───────────────────────── 2.5 ─────────────────────────
  {
    id: '2.5', name: 'Zájmena a číslovky',
    steps: [
      step('Druhy zájmen', 'Druhy zájmen', [
        mem(L('1. <b>osobní</b>: já, ty, on', '2. <b>přivlastňovací</b>: můj, tvůj', '3. <b>ukazovací</b>: ten, tento', '4. <b>tázací</b>: kdo, co', '5. <b>vztažná</b>: jenž, který', '6. <b>zvratná</b>: se, si')),
      ], [ex('druh zájmena', 'Ve větě „Kdo přišel?“ je slovo „kdo“ zájmeno: (tázací / vztažné)', [['Je to otázka?', 'Ano → <b>tázací</b>.']], 'tázací')]),
      step('Vztažná zájmena a svůj', 'Vztažná zájmena a zájmeno svůj', [
        mem(L('1. dům, <b>jehož</b> okna jsou zavřená (2. pád)', '2. lidé, mezi <b>nimiž</b> jsem stál (7. pád)', '3. <b>svůj</b> odkazuje na podmět věty: Petr viděl svůj kufr.')),
        trap('„Petr viděl <b>jeho</b> kufr“ znamená kufr někoho jiného. Kufr Petra je <b>svůj</b>.'),
      ], [ex('výběr tvaru', 'Petr viděl ____ kufr. (svůj / jeho)', [['Komu kufr patří?', 'Petrovi, tedy podmětu věty → <b>svůj</b>.']], 'svůj')]),
      step('Oba, dva, druhy číslovek', 'Oba, dva a druhy číslovek', [
        mem(L('1. <b>oba</b> (mužský rod), <b>obě</b> (ženský a střední rod).', '2. Druhy číslovek: základní (dva), řadová (druhý), násobná (dvakrát).')),
      ], [ex('výběr tvaru', 'Přišli ____ bratři. (oba / obě)', [['Bratři jsou mužský rod.', '<b>oba</b>']], 'oba')]),
    ],
    bank: [
      mc('Dům, ____ okna jsou zavřená.', ['jehož', 'jejíž', 'jejichž', 'nichž'], 'jehož', L('Dům je mužský rod: „jehož okna“.', 'Je to vztažné zájmeno ve 2. pádě.')),
      mc('Petr viděl ____ kufr.', ['svůj', 'jeho', 'jejich'], 'svůj', L('Kufr patří Petrovi, podmětu věty.', 'Správně: <b>svůj</b>.')),
      mc('Lidé, mezi ____ jsem stál.', ['nimiž', 'nimi', 'jimž'], 'nimiž', L('Je to vztažné zájmeno (spojuje dvě věty).', 'Správně: <b>mezi nimiž</b>.')),
      mc('____ bratři přišli.', ['Oba', 'Obě'], 'Oba', L('Bratři jsou mužský rod.', 'Správně: <b>oba</b>.')),
      mc('Viděl jsem ____ kluky.', ['dva', 'dvě'], 'dva', L('Kluci jsou mužský rod.', 'Správně: <b>dva kluky</b>.')),
      mc('Řadová číslovka k „dva“ je:', ['druhý', 'dvojí', 'dvakrát'], 'druhý', L('Řadová číslovka říká pořadí.', 'Správně: <b>druhý</b>.')),
    ],
  },
  // ───────────────────────── 2.6 ─────────────────────────
  {
    id: '2.6', name: 'Slovesa',
    steps: [
      step('Osoba, čas, způsob', 'Osoba, čas a způsob', [
        mem(L('1. Čas: minulý, přítomný, budoucí.', '2. Způsob: <b>oznamovací</b> (píšu), <b>rozkazovací</b> (piš!), <b>podmiňovací</b> (psal bych).')),
      ], [ex('způsob', 'Ve větě „Přišly by včas“ je způsob: (podmiňovací / oznamovací)', [['Je tam „by“?', 'Ano → <b>podmiňovací</b>.']], 'podmiňovací')]),
      step('Rod a vid', 'Rod a vid', [
        mem(L('1. Rod: <b>činný</b> (kluk psal), <b>trpný</b> (dopis byl napsán).', '2. Vid: <b>nedokonavý</b> (psát), <b>dokonavý</b> (napsat).')),
        trap('Dokonavé sloveso říká, že děj je hotový: napsat. Nedokonavé: děj probíhá nebo se opakuje: psát.'),
      ], [ex('vid', 'Sloveso „koupit“ je: (dokonavé / nedokonavé)', [['Je děj hotový?', 'Ano → <b>dokonavé</b>.']], 'dokonavé')]),
      step('Přechodníky a rozkaz', 'Přechodníky a rozkazovací způsob', [
        mem(L('1. Přechodník přítomný od <b>sedět</b>: <b>sedě</b>.', '2. Rozkazovací způsob od <b>brát</b>: <b>ber!</b>', '3. Přechodník přítomný od <b>ztrácet</b>: <b>ztrácejíc</b>.')),
      ], [ex('tvar slovesa', 'Přechodník přítomný od „sedět“ je: (sedě / seděl)', [['Přechodník končí na -e/-íc.', '<b>sedě</b>']], 'sedě')]),
    ],
    bank: [
      mc('Rozkazovací způsob od „brát“:', ['ber', 'beř', 'brej'], 'ber', L('Rozkaz pro jednoho: ber!', 'Správně: <b>ber</b>.')),
      mc('Přechodník přítomný od „sedět“:', ['sedě', 'seděl', 'sedící'], 'sedě', L('Přechodník přítomný (mužský rod) končí na <b>-e</b>.', 'Správně: <b>sedě</b>.')),
      mc('Sloveso „koupit“ je vidu:', ['dokonavého', 'nedokonavého'], 'dokonavého', L('Děj je hotový.', 'Je to <b>dokonavé</b> sloveso.')),
      mc('Budu ____ každý den.', ['psát', 'napsat'], 'psát', L('Děj se opakuje.', 'Použijeme nedokonavé sloveso: <b>psát</b>.')),
      mc('„Přišly by“: způsob je', ['podmiňovací', 'rozkazovací', 'oznamovací'], 'podmiňovací', L('Je tam „by“.', 'Je to <b>podmiňovací</b> způsob.')),
      mc('„Dopis byl napsán“: rod je', ['trpný', 'činný'], 'trpný', L('Podmět děj prožívá, nic nedělá.', 'Je to <b>trpný</b> rod.')),
    ],
  },
  // ───────────────────────── 2.7 ─────────────────────────
  {
    id: '2.7', name: 'Spisovné tvary',
    steps: [
      step('Nespisovné tvary', 'Nespisovné tvary', [
        mem(L('1. lidma → <b>lidmi</b>', '2. svýma → <b>svými</b>', '3. každýho → <b>každého</b>', '4. dneska → <b>dnes</b>', '5. bejt → <b>být</b>', '6. vode → <b>vodě</b>')),
        trap('Nespisovné tvary často zkracují koncovku. Ve spisovném tvaru píšeme koncovku celou.'),
      ], [ex('oprava', 'Oprav na spisovný tvar: <i>s těma kamarádama</i>', [['Najdi nespisovné koncovky.', '-ma → -mi, -ama → -y'], ['Napiš spisovně.', 's těmi kamarády']], 's těmi kamarády')]),
      step('Příčestí', 'Příčestí -ný/-ený a -ící', [
        mem(L('1. Od slovesa, které někdo udělal: <b>upečený</b> dort (upéct).', '2. Od slovesa, které děj právě dělá: <b>spěchající</b> muž (spěchat).')),
      ], [ex('tvoření', 'Doplň: Muž, který spěchá, je ____ muž.', [['Přítomný děj → -ící.', 'spěchající']], 'spěchající')]),
    ],
    bank: [
      mc('Spisovně místo „lidma“:', ['lidmi', 'lidi', 'lidem'], 'lidmi', L('Nespisovná koncovka -ma.', 'Správně: <b>s lidmi</b>.')),
      mc('Spisovně místo „každýho“:', ['každého', 'každej', 'každému'], 'každého', L('Nespisovné -ýho.', 'Správně: <b>každého</b>.')),
      mc('Spisovně místo „du domů“:', ['jdu', 'dů', 'půjdu'], 'jdu', L('Nespisovný tvar slovesa jít.', 'Správně: <b>jdu domů</b>.')),
      mc('Spisovně místo „ve vode“:', ['ve vodě', 've vodu', 've vodou'], 've vodě', L('6. pád od voda má koncovku -ě.', 'Správně: <b>ve vodě</b>.')),
      mc('Spisovně místo „bejt“:', ['být', 'byt', 'bít'], 'být', L('Nespisovné bejt.', 'Správně: <b>být</b>.')),
      mc('Spisovně místo „dneska“:', ['dnes', 'dneska', 'dneskaj'], 'dnes', L('Nespisovné dneska.', 'Správně: <b>dnes</b>.')),
    ],
  },
];
