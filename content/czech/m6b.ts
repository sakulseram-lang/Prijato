import { box, mem, p, sub, trap, type CzLesson } from './types';
import { bq, card, ex, L, mc, step, tbl } from './build';

const BAZEN = tbl([['Vstupné', 'Dospělí', 'Děti (do 15 let)', 'Senior (od 65 let)'], ['1 hodina', '80 Kč', '50 Kč', '60 Kč'], ['Celý den', '150 Kč', '90 Kč', '110 Kč']]) + '<div style="font-size:15px;margin:0 0 8px">* Děti do 3 let mají vstup zdarma.</div>';
const VLAKY = tbl([['Stanice', 'Příjezd', 'Odjezd'], ['Praha', '–', '7:15'], ['Kolín', '7:45', '7:47'], ['Pardubice', '8:20', '–']]);

export const M6B: CzLesson[] = [
  // ───────────────────────── 6.5 ─────────────────────────
  {
    id: '6.5', name: 'Odkazy a postavy',
    steps: [
      step('Kam ukazuje slovo', 'Zájmena a slova, která odkazují jinam', [
        p('Slova jako <b>on, ona, ono, ten, který, tam, tehdy</b> neříkají, o kom nebo o čem mluví. <b>Odkazují</b> na něco, co už v textu zaznělo.'),
        p('Nejčastěji ukazují na <b>nejbližší vhodné slovo před sebou</b>. Zkus za ně <b>dosadit</b>, co míní, a věta musí dávat smysl.'),
        box('Příklady', [
          '<i>Eva zavolala babičce, aby jí poděkovala.</i> → <b>jí</b> = babičce',
          '<i>Pes honil kočku a ona vyběhla na strom.</i> → <b>ona</b> = kočka (to je ta, která utíká)',
          '<i>Šli jsme do parku a tam jsme hráli fotbal.</i> → <b>tam</b> = v parku',
        ]),
        trap('Víc kandidátů? Neber první, co ti přijde. Zkus každého dosadit a vyber toho, s kým věta dává smysl.'),
      ], [
        ex('na koho odkazuje', 'Petr podal Honzovi míč a ten ho kopl do sítě. Kdo kopl do sítě?', [['Dosaď.', 'Honza dostal míč, takže „ten“ je Honza.']], 'Honza'),
      ]),
      step('Kdo je kdo', 'Vztahy mezi postavami', [
        p('V úlohách se někdy zeptají na <b>rodinné vztahy</b>. Nakresli si je na papír a zadání jde samo.'),
        box('Slova příbuzenství', [
          '<b>synovec</b> a <b>neteř</b>: děti bratra nebo sestry',
          '<b>strýc</b> a <b>teta</b>: bratr a sestra rodiče',
          '<b>bratranec</b> a <b>sestřenice</b>: děti strýce nebo tety',
        ]),
        box('Příklad', ['<i>Marek je syn Janiny sestry.</i> Co je Marek Janě? → Jana je sestra Markovy matky, takže Marek je její <b>synovec</b>.']),
      ], [
        ex('rodina', 'Petra je Honzova sestra. Honza je Evin syn. Kdo je Petra Evě?', [['Kdo je Eva Honzovi?', 'Matka. Petra je Honzova sestra, tedy také Evina dcera.']], 'dcera'),
      ]),
    ],
    bank: [
      mc('Eva zavolala babičce, aby jí poděkovala za dárek. Komu poděkovala?', ['babičce', 'sama sobě', 'mamince', 'kamarádce'], 'babičce', L('Jí = babičce.', 'Eva děkuje tomu, komu volala.')),
      mc('Petr podal Honzovi míč a ten ho kopl do sítě. Kdo kopl do sítě?', ['Honza', 'Petr', 'brankář', 'rozhodčí'], 'Honza', L('Míč dostal Honza.', 'Ten = Honza.')),
      mc('Pes honil kočku a ona vyběhla na strom. Kdo vyběhl na strom?', ['kočka', 'pes', 'strom', 'majitel'], 'kočka', L('Ona je ženského rodu, odkazuje na kočku.', 'Pes je mužského rodu, o něm by bylo „on“.')),
      mc('Petra je Honzova sestra. Honza je Evin syn. Kdo je Petra Evě?', ['dcera', 'sestra', 'neteř', 'teta'], 'dcera', L('Eva je matka dvou dětí.', 'Petra je její dcera.')),
      mc('Marek je syn Janiny sestry. Kdo je Marek Janě?', ['synovec', 'bratr', 'syn', 'bratranec'], 'synovec', L('Je synem její sestry.', 'To je synovec.')),
      mc('Anna: „Přijdu v pět.“ Petr: „Já také.“ Kdo přijde v pět?', ['oba', 'jen Anna', 'jen Petr', 'nikdo'], 'oba', L('Také = podobně.', 'Přijdou oba.')),
      mc('Na koho odkazuje slovo <b>tam</b> ve větě: <i>Šli jsme do parku a tam jsme hráli fotbal.</i>?', ['na park', 'na fotbal', 'na nás', 'na čas'], 'na park', L('Tam je místo.', 'Odkazuje na park.')),
      mc('Na co se vztahuje slovo <b>kterou</b> ve větě: <i>Mluvil o knize, kterou nedávno přečetl.</i>?', ['kniha', 'on', 'čtení', 'mluvení'], 'kniha', L('Kterou je ženského rodu a 4. pádu.', 'Odkazuje na knihu.')),
    ],
    cards: [
      card('Na koho odkazuje <b>jí</b>? <i>Eva zavolala babičce, aby jí poděkovala.</i>', 'na babičku', 'Eva děkuje tomu, komu volala.'),
      card('Kdo kopl do sítě? <i>Petr podal Honzovi míč a ten ho kopl do sítě.</i>', 'Honza', 'Míč dostal Honza, „ten“ ukazuje na něj.'),
      card('Na co odkazuje <b>tam</b>? <i>Šli jsme do parku a tam jsme hráli fotbal.</i>', 'na park', 'Tam = místo, které už zaznělo.'),
      card('Kdo je Marek Janě? <i>Marek je syn Janiny sestry.</i>', 'synovec', 'Syn sestry nebo bratra je synovec.'),
      card('Kdo je Petra Evě? <i>Petra je Honzova sestra, Honza je Evin syn.</i>', 'dcera', 'Eva je matkou obou dětí.'),
      card('Kdo je tvůj bratranec?', 'syn tvého strýce nebo tety', 'Dcera strýce nebo tety je sestřenice.'),
      card('Kdo je strýc?', 'bratr tvého rodiče (nebo manžel tety)', 'Sestra rodiče je teta.'),
    ],
  },

  // ───────────────────────── 6.6 ─────────────────────────
  {
    id: '6.6', name: 'Slohové útvary a funkční styly',
    steps: [
      step('Slohové útvary', 'Co je to za text?', [
        p('Úloha tě zeptá: <i>O jaký útvar jde?</i> Poznáš ho podle <b>znaků</b>, ne podle tématu.'),
        box('Deset útvarů, které potkáš', [
          '<b>vypravování</b>: příběh, děje po sobě, minulý čas',
          '<b>popis</b>: jak něco vypadá (<i>je žlutý, kulatý, hladký</i>)',
          '<b>charakteristika</b>: popis povahy osoby',
          '<b>návod</b>: kroky za sebou, rozkazovací způsob (<i>nejdřív nalij, potom přidej</i>)',
          '<b>zpráva</b>: co se stalo, kdy a kde (hlavně fakta)',
          '<b>oznámení</b>: stručná informace o akci',
          '<b>pozvánka</b>: zve na akci (kdy, kde, oslovení)',
          '<b>inzerát</b>: krátký text, nabídka nebo poptávka, kontakt',
          '<b>e-mail, dopis</b>: oslovení, pozdrav, podpis',
          '<b>žádost</b>: úřední psaní (<i>žádám o …</i>)',
        ]),
        mem(L('Hledej <b>typické znaky</b>: oslovení a podpis (dopis), kontakt (inzerát), kroky (návod), příběh v minulém čase (vypravování).')),
      ], [
        ex('útvar', 'Který útvar je to: <i>Hledám psa. Černý, bílá skvrna na hrudi. Volejte 777 123 456.</i>?', [['Co tu je na konci?', 'Telefonní kontakt a krátká zpráva: inzerát.']], 'inzerát'),
      ]),
      step('Funkční styly', 'Pro koho a k čemu je text napsán', [
        box('Pět stylů', [
          '<b>prostě sdělovací</b>: běžné dorozumívání (vzkaz, osobní dopis)',
          '<b>odborný</b>: výklad, encyklopedie, přesné termíny',
          '<b>publicistický</b>: zprávy, rozhovor, komentář',
          '<b>umělecký</b>: příběh, báseň',
          '<b>administrativní</b>: úřední dopis, žádost, formulář',
        ]),
      ], []),
      step('Co věta dělá', 'Otázka, rozkaz, varování, prosba', [
        p('Každá věta něco <b>dělá</b>: ptá se, přikazuje, varuje, prosí. Podle toho se hodí jiné znaménko na konci.'),
        box('Znaménko na konci', [
          '<b>otázka</b> → <b>?</b> <i>Kdy se vrátíš?</i>',
          '<b>rozkaz, varování, zvolání</b> → <b>!</b> <i>Pozor, uklouzneš!</i>',
          '<b>oznámení</b> → <b>.</b> <i>Zítra jdeme do kina.</i>',
        ]),
        trap('Pozor na <b>nepřímou otázku</b>: <i>Zeptal se mě, kdy se vrátím.</i> Není to otázka, proto je na konci <b>tečka</b>.'),
      ], [
        ex('znaménko', 'Doplň znaménko: <i>Pozor, uklouzneš__</i>', [['Je to varování?', 'Ano, proto vykřičník.']], '!'),
      ]),
    ],
    bank: [
      mc('Který útvar je: <i>Hledám psa. Černý, bílá skvrna na hrudi. Volejte 777 123 456.</i>?', ['inzerát', 'vypravování', 'návod', 'charakteristika'], 'inzerát', L('Stručný text s kontaktem je inzerát.', 'Nejde o příběh.')),
      mc('Který útvar je: <i>Zveme vás na dětský den v sobotu od 14 hodin na školním hřišti.</i>?', ['pozvánka', 'žádost', 'zpráva', 'popis'], 'pozvánka', L('Zve na akci a říká kdy a kde.', 'Je to pozvánka.')),
      mc('Který útvar je: <i>Nejdřív nalijte vodu do konvice. Potom stiskněte tlačítko.</i>?', ['návod', 'vypravování', 'pozvánka', 'inzerát'], 'návod', L('Jsou tam kroky za sebou.', 'Používá rozkazovací způsob.')),
      mc('Který útvar je: <i>Tereza je třináctiletá, veselá holka, která ráda pomáhá spolužákům.</i>?', ['charakteristika', 'zpráva', 'návod', 'oznámení'], 'charakteristika', L('Popisuje povahu osoby.', 'Je to charakteristika.')),
      mc('Který útvar je: <i>Včera jsem šel s tátou do lesa. Najednou se z křoví vynořil srnec a ihned zmizel.</i>?', ['vypravování', 'popis', 'žádost', 'inzerát'], 'vypravování', L('Příběh v minulém čase.', 'Děje jdou po sobě.')),
      mc('Které znaménko se hodí: <i>Kdy se vrátíš__</i>', ['?', '!', '.', ','], '?', L('Je to otázka.', 'Na konci otázník.')),
      mc('Které znaménko se hodí: <i>Pozor, uklouzneš__</i>', ['!', '?', '.', ','], '!', L('Je to varování.', 'Vykřičník.')),
      mc('Který text patří do <b>úředního</b> (administrativního) stylu?', ['žádost o uvolnění z hodiny tělesné výchovy', 'báseň o jaru', 'vtip', 'pohádka'], 'žádost o uvolnění z hodiny tělesné výchovy', L('Žádost je úřední psaní.', 'Ostatní jsou umělecké nebo hovorové.')),
    ],
    cards: [
      card('Jaký útvar? <i>Hledám psa. Černý, bílá skvrna na hrudi. Volejte 777 123 456.</i>', 'inzerát', 'Krátká nabídka nebo poptávka s kontaktem.'),
      card('Jaký útvar? <i>Zveme vás na dětský den v sobotu od 14 hodin na hřišti.</i>', 'pozvánka', 'Zve na akci: co, kdy, kde.'),
      card('Jaký útvar? <i>Nejdřív nalijte vodu. Potom stiskněte tlačítko.</i>', 'návod', 'Kroky za sebou, rozkazovací způsob.'),
      card('Jaký útvar? <i>Tereza je veselá a ráda pomáhá spolužákům.</i>', 'charakteristika', 'Popisuje povahu osoby.'),
      card('Jaký útvar? <i>Včera jsem šel s tátou do lesa. Najednou se z křoví vynořil srnec.</i>', 'vypravování', 'Příběh, děje jdou po sobě.'),
      card('Jaký funkční styl má žádost o uvolnění z vyučování?', 'administrativní (úřední)', 'Úřední psaní: žádost, formulář.'),
      card('Doplň znaménko: <i>Zeptal se mě, kdy se vrátím_</i>', 'tečka (.)', 'Nepřímá otázka není otázka, proto tečka.'),
      card('Doplň znaménko: <i>Pozor, uklouzneš_</i>', 'vykřičník (!)', 'Varování.'),
    ],
  },

  // ───────────────────────── 6.7 ─────────────────────────
  {
    id: '6.7', name: 'Praktické a nesouvislé texty',
    steps: [
      step('Tabulka', 'Řádek, sloupec a průsečík', [
        p('<b>Nesouvislé texty</b> jsou tabulky, jízdní řády, plakáty, ceníky a grafy. Nečteš je jako příběh, ale <b>hledáš v nich údaj</b>.'),
        BAZEN,
        box('Postup', [
          '<b>1.</b> Přečti <b>nadpis</b> a hlavičku tabulky.',
          '<b>2.</b> Najdi správný <b>řádek</b> a správný <b>sloupec</b>.',
          '<b>3.</b> Hledaný údaj je tam, kde se protínají.',
          '<b>4.</b> Přečti si <b>poznámky pod čarou</b> (*). Často mění pravidla.',
        ]),
        p('Např. cena za celý den pro dospělého je <b>150 Kč</b> (řádek „Celý den“, sloupec „Dospělí“).'),
      ], [
        ex('čtení z tabulky', 'Kolik zaplatí rodina (2 dospělí a dítě ve věku 10 let) za celý den?', [['Najdi obě ceny.', 'Dospělý 150 Kč, dítě 90 Kč.'], ['Spočítej.', '150 + 150 + 90 = 390 Kč.']], '390 Kč'),
      ]),
      step('Jízdní řád a plakát', 'Čas, místo a podmínky', [
        VLAKY,
        p('U jízdního řádu spočítej <b>rozdíl časů</b>. Odjezd z Prahy je v 7:15, příjezd do Pardubic v 8:20: jízda trvá <b>1 hodinu a 5 minut</b>.'),
        trap('Pozor, ve stanici je <b>příjezd</b> a <b>odjezd</b>. Doba jízdy se počítá od <b>odjezdu</b> z jedné stanice do <b>příjezdu</b> do druhé. Hlídej také jednotky a poznámky typu „platí jen v pracovní dny“.'),
        sub('Plakát'),
        p('<i>Letní tábor 5.–12. července, cena 3 900 Kč, přihlášky do 15. června.</i> U takového textu hledej <b>kdy, kde, za kolik a do kdy</b>.'),
      ], [
        ex('rozdíl časů', 'Jak dlouho jede vlak z Kolína do Pardubic?', [['Odjezd z Kolína a příjezd do Pardubic.', 'Odjíždí v 7:47, přijede v 8:20.'], ['Odečti.', '8:20 − 7:47 = 33 minut.']], '33 minut'),
      ]),
    ],
    bank: [
      mc(`${BAZEN}Kolik stojí vstupné na celý den pro <b>dospělého</b>?`, ['150 Kč', '80 Kč', '90 Kč', '110 Kč'], '150 Kč', L('Řádek celý den, sloupec dospělí.', '150 Kč.')),
      mc(`${BAZEN}Kolik zaplatí <b>senior</b> za jednu hodinu?`, ['60 Kč', '80 Kč', '50 Kč', '110 Kč'], '60 Kč', L('Řádek 1 hodina, sloupec senior.', '60 Kč.')),
      mc(`${BAZEN}Kolik zaplatí 2 dospělí a dítě (10 let) za celý den?`, ['390 Kč', '300 Kč', '240 Kč', '460 Kč'], '390 Kč', L('150 + 150 + 90 = 390.', 'Součet tří vstupných.')),
      mc(`${BAZEN}Kolik zaplatí dítě ve věku <b>2 roky</b>?`, ['nic', '50 Kč', '90 Kč', '60 Kč'], 'nic', L('Podle poznámky mají děti do 3 let vstup zdarma.', 'Poznámky pod čarou čti!')),
      mc(`${VLAKY}Jak dlouho jede vlak z Kolína do Pardubic?`, ['33 minut', '35 minut', '65 minut', '30 minut'], '33 minut', L('Odjezd z Kolína 7:47, příjezd 8:20.', '8:20 − 7:47 = 33 minut.')),
      mc(`${VLAKY}Jak dlouho jede vlak z Prahy do Pardubic?`, ['1 hodinu a 5 minut', '1 hodinu a 35 minut', '35 minut', '2 hodiny'], '1 hodinu a 5 minut', L('Odjezd 7:15, příjezd 8:20.', 'Je to 65 minut.')),
      mc('Plakát: <i>Letní tábor 5.–12. července, cena 3 900 Kč, přihlášky do 15. června.</i> Do kdy je nutné se přihlásit?', ['do 15. června', 'do 5. července', 'do 12. července', 'do 1. června'], 'do 15. června', L('Přihlášky jsou do 15. června.', 'Tábor začíná až 5. července.')),
      mc('Co máš udělat <b>jako první</b>, než čteš údaje v tabulce?', ['přečíst nadpis a hlavičku', 'sečíst všechna čísla', 'najít nejvyšší číslo', 'přečíst poslední řádek'], 'přečíst nadpis a hlavičku', L('Nadpis a hlavička říkají, co čísla znamenají.', 'Pak teprve hledáš údaj.')),
    ],
    cards: [
      card('Bazén: dospělý 150 Kč, dítě 90 Kč (celý den). Kolik zaplatí 2 dospělí a 1 dítě?', '390 Kč', '150 + 150 + 90 = 390.'),
      card('Pod tabulkou je: <i>* Děti do 3 let zdarma.</i> Kolik zaplatí dvouleté dítě?', 'nic', 'Poznámky pod tabulkou mění pravidla. Vždy je čti.'),
      card('Vlak odjíždí z Kolína v 7:47, do Pardubic přijede v 8:20. Jak dlouho jede?', '33 minut', 'Počítáš od odjezdu do příjezdu.'),
      card('Vlak odjíždí z Prahy v 7:15, do Pardubic přijede v 8:20. Jak dlouho jede?', '1 hodinu a 5 minut', '8:15 je hodina, plus 5 minut.'),
      card('Plakát: <i>Tábor 5.–12. července, přihlášky do 15. června.</i> Do kdy se musíš přihlásit?', 'do 15. června', 'Začátek tábora je jiný údaj než termín přihlášek.'),
      card('Co uděláš u tabulky jako první?', 'přečtu nadpis a hlavičku', 'Pak najdu řádek a sloupec. Údaj je v jejich průsečíku.'),
    ],
  },
];
