import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

const IY = ['i', 'y'];

export const M1B: CzLesson[] = [
  // ───────────────────────── 1.4 ─────────────────────────
  {
    id: '1.4', name: 's-/z-/vz-',
    steps: [
      step('Co s- a z- znamenají', 'Předpona s-, z-, vz-: rozhoduje význam', [
        p('Předpony <b>s-</b>, <b>z-</b> a <b>vz-</b> se čtou skoro stejně (v mnoha slovech slyšíš „z“ nebo „s“ podle následující hlásky). Proto je nepoznáš podle výslovnosti, ale podle <b>významu slova</b>. Tohle pravidlo je zkoušené v každém testu Cermatu.'),
        box('Předpona s-', [
          '<b>dohromady, spojení:</b> spojit, sjednotit, sejít se, sbalit, sbírat, sdělit, sepsat',
          '<b>shora dolů, pryč:</b> seskočit, sjet, sklopit, shodit, sundat, spadnout, smazat',
          '<b>dokonání děje:</b> shořet (divadlo shořelo), sklidit (úrodu), splatit (dluh), shrabat (listí)',
        ]),
        box('Předpona z-', [
          '<b>změna stavu, výsledek:</b> zhubnout, zbohatnout, zestárnout, zlepšit, zhoršit, zesílit',
          '<b>od přídavného nebo podstatného jména:</b> z + pestrý = <b>zpestřit</b>, z + klidný = <b>zklidnit</b>, z + poplatek = <b>zpoplatnit</b>, z + prostředek = <b>zprostředkovat</b>, z + film = <b>zfilmovat</b>, z + veřejný = <b>zveřejnit</b>',
          '<b>zpět, zpáteční, zpověď:</b> z je součást slova (zpátky, zpověď → zpovídat)',
        ]),
        box('Předpona vz-', ['<b>nahoru, vzhůru:</b> vzlétnout, vzdychat, vzbudit', '<b>vždy vz-:</b> vzít, vzpomenout, vzdát se, vzdálit, vzácný, vzdělaný, vzájemný, vzduch, vzor, vzhled']),
        mem(L('1. <b>s-</b> = dohromady, shora dolů, odnětí (sjet, sbalit, sklidit).', '2. <b>z-</b> = změna stavu a slovesa od jmen (zhubnout, zpestřit, zklidnit).', '3. <b>vz-</b> se píše vždy vz- (nikdy „vs-“): vzít, vzájemně, vzdělání.')),
      ], [
        ex('s-, nebo z-', 'Doplň s/z: <i>_pestřit program, _klidnit dech, _klidit úrodu.</i>', [['Zkus dosadit přídavné jméno nebo podstatné jméno.', L('pestrý → <b>z</b>pestřit', 'klidný → <b>z</b>klidnit', 'sklidit úrodu = dokončit sběr → <b>s</b>klidit')]], 'zpestřit, zklidnit, sklidit'),
      ]),
      step('Dvojice slov', 'Dvojice, které se liší jen jednou předponou', [
        p('V testech Cermatu stojí vedle sebe čtyři varianty věty a ty se liší jen <b>s/z</b>. Musíš znát významový rozdíl:'),
        box('Dvojice', [
          '<b>zhlédnout</b> film, představení (vidět celé) × <b>shlédnout</b> z věže dolů (podívat se shora)',
          '<b>sklidit</b> úrodu × <b>zklidnit</b> se, zklidnit situaci',
          '<b>sjednat</b> schůzku, smlouvu (dohodnout) × <b>zjednat</b> nápravu (způsobit)',
          '<b>splatit</b> dluh (zaplatit) × <b>zplatit</b> (v češtině se nepoužívá)',
          '<b>stěžovat si</b> (naříkat) × <b>ztěžovat</b> (dělat těžší, ztížit práci)',
          '<b>sbírka</b> (od sbírat) × „zbírka“ neexistuje',
          '<b>zproštěn</b> viny (zprostit, z + prostý) × „sproštěn“ neexistuje',
          '<b>zpestřit</b> × „spestřit“, <b>zpáteční</b> × „spáteční“',
          '<b>zpovídat</b> (od zpověď) × „spovídat“ neexistuje',
        ]),
        trap('<b>Zhlédl</b> jsem nový film, ale <b>shlédl</b> jsem z věže na město. Film vidíš celý (z-), z věže se díváš dolů (s-). Totéž platí pro <b>zhlédnutí</b> × <b>shlédnutí</b>.'),
      ], [
        ex('s-, nebo z-', 'Vyber: <i>Po _hlédnutí nového filmu zavládlo v sále _klamání.</i>', [['Co děláš s filmem?', 'Vidíš ho celý → <b>zhlédnutí</b>.'], ['Slovo „klamání“ je výsledek, změna stavu.', '<b>zklamání</b> (od zklamat).']], 'zhlédnutí, zklamání'),
      ]),
      step('Jak to poznat', 'Trik, který funguje skoro vždy', [
        p('Když nevíš, zeptej se: <b>mění se něco na něco jiného?</b> Pak je to <b>z-</b>. Nebo: <b>spojuje se to, padá to dolů, odebírá se to?</b> Pak je to <b>s-</b>.'),
        box('Postup', [
          '<b>1.</b> Najdi základní slovo (bez předpony).',
          '<b>2.</b> Zjisti, jestli je z něj slovo vytvořené z <b>přídavného jména</b> (pestrý → zpestřit) nebo <b>podstatného jména</b> (poplatek → zpoplatnit). Pak <b>z-</b>.',
          '<b>3.</b> Jinak se ptej: <b>dohromady / dolů / pryč?</b> Pak <b>s-</b> (sbalit, seskočit, smazat).',
          '<b>4.</b> Slovo začínající na <b>vz-</b> poznáš tak, že se v něm dá najít slovo „vzhůru, nahoru“ (vzlétnout) nebo je to ustálené slovo (vzít, vzájemný).',
        ]),
        mem(L('1. Slovo je od přídavného/podstatného jména → <b>z-</b> (zpoplatnit, zveřejnit, zfilmovat).', '2. Dohromady, dolů, odebrání → <b>s-</b> (sjednotit, seskočit, smazat).', '3. Když si nejsi jistý, <b>vzpomeň si na slovo z cvičení</b>. Cermat používá stejná slova pořád dokola.')),
      ], [
        ex('s-, nebo z-', 'Doplň s/z: <i>Úřad _poplatnil parkování. Autor _filmoval román.</i>', [['Od čeho je slovo odvozené?', L('poplatek → <b>z</b>poplatnil', 'film → <b>z</b>filmoval')]], 'zpoplatnil, zfilmoval'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: s-/z-', [
        traps('Pozor, tady se často chybuje', [
          ['zpestřit, zpoplatnit, zpovídat', 'Začínají na <b>z-</b>. Slovo „spestřit“ neexistuje.'],
          ['sjednat schůzku × zjednat nápravu', 'Schůzku <b>s</b>jednáš (dohodneš), nápravu <b>z</b>jednáš (zařídíš).'],
          ['splatit dluh', 'Dluh se <b>s</b>platí.'],
          ['vzájemně, vzdělaný, vzácný', 'Tady je vždy předpona <b>vz-</b>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta je zapsána pravopisně správně?', ['Pokud bude zproštěn viny, jistě se vrátí k rodině.', 'Pokud bude sproštěn viny, jistě se vrátí k rodině.', 'Když divadlo zhořelo, uspořádali zbírku.', 'Zjednejte si s námi schůzku a my vám poradíme, jak zplatit dluh.'], 'Pokud bude zproštěn viny, jistě se vrátí k rodině.', L('Slovo <b>zprostit</b> (od prostý) má z-.', 'Ostatní věty mají chybu: shořelo, sbírka, sjednejte, splatit.')),
      mc('Zpáteční cestu jsme si ____ návštěvou hradu.', ['zpestřili', 'spestřili'], 'zpestřili', L('Zpestřit = udělat pestřejší (od pestrý).', 'Píšeme <b>z-</b>.')),
      mc('Po ____ nového filmu zavládlo v sále ____ .', ['zhlédnutí, zklamání', 'shlédnutí, sklamání', 'zhlédnutí, sklamání', 'shlédnutí, zklamání'], 'zhlédnutí, zklamání', L('Film vidíš celý → <b>zhlédnutí</b>.', 'Zklamání je výsledek, změna stavu → <b>z-</b>.')),
      mc('Autoři dokumentu ____ viníky ekologické havárie.', ['zpovídali', 'spovídali'], 'zpovídali', L('Slovo je od <b>zpověď</b>.', 'Píšeme <b>z-</b>. Viník je od vina (i).')),
      mc('Včera jsme si ____ schůzku s ředitelem.', ['sjednali', 'zjednali'], 'sjednali', L('Sjednat = dohodnout se (schůzku, podmínky, smlouvu).', 'Zjednat se říká jen o nápravě: zjednat nápravu.')),
      mc('Který tvar je správný?', ['vzájemně', 'vsájemně', 'vzájemě'], 'vzájemně', L('Předpona <b>vz-</b> se píše vždy vz-.', 'Příslovce od <b>vzájemný</b> končí na <b>-ně</b>.')),
      mc('Doplň: Obě ženy ____ hlavu.', ['sklopily', 'zklopily'], 'sklopily', L('Sklopit = dát dolů.', 'Píšeme <b>s-</b> (seshora dolů).')),
      mc('Co je správně? Úřad parkování ____ .', ['zpoplatnil', 'spoplatnil'], 'zpoplatnil', L('Slovo je od <b>poplatek</b>.', 'Slovesa od podstatných jmen mají často <b>z-</b>.')),
    ],
    cards: [
      card('Předpona s- znamená …', 'dohromady, shora dolů, odebrání', 'sjednotit, seskočit, smazat, sbírat, sklopit.'),
      card('Předpona z- znamená …', 'změnu stavu, výsledek (často od přídavného jména)', 'zpestřit (od pestrý), zklidnit, zhubnout, zbohatnout.'),
      card('Jak se píše předpona vz-?', 'Vždy vz- (vzít, vzájemný)', 'Nikdy ne „vs-“.'),
      card('zpestřit, nebo spestřit?', 'zpestřit (z + pestrý)', 'Také zpáteční, zproštěn.'),
      card('zpovědní, nebo spovědní tajemství?', 'zpovědní (z + zpověď)', 'Zpovídat, zpovědnice.'),
      card('zhlédnout, nebo shlédnout film?', 'zhlédnout film (celý), shlédnout z věže (seshora)', 'Z- = vidět celý, s- = shora dolů.'),
      card('sjednat, nebo zjednat?', 'schůzku sjednat, nápravu zjednat', 'Sjednat = dohodnout, zjednat = způsobit.'),
      card('Splatit dluh. Jak se píše?', 'splatit (s-)', 'Zplatit se nepoužívá.'),
      card('sbírka, nebo zbírka?', 'sbírka (od sbírat)', 'Slovo „zbírka“ neexistuje.'),
      card('stěžovat si × ztěžovat', 'stěžovat si = naříkat, ztěžovat = dělat těžší', 'Kolegové si stěžují, práce se ztěžuje.'),
      card('sklidit, nebo zklidnit?', 'sklidit úrodu, zklidnit se', 'Dvě různá slova.'),
    ],
  },

  // ───────────────────────── 1.5 ─────────────────────────
  {
    id: '1.5', name: 'Skupiny hlásek',
    steps: [
      step('mě / mně', 'mě, nebo mně? Zájmeno „já“ a slova s mě/mně', [
        p('Zájmeno <b>já</b> má dva podobné tvary: <b>mě</b> a <b>mně</b>. Rozhodneš to <b>pádem</b>, ne výslovností.'),
        box('Zájmeno já', [
          '<b>mě</b> = 2. a 4. pád (nepodstatné slovo: bez mě, vidí mě, poprosil mě)',
          '<b>mně</b> = 3. a 6. pád (dej mně, mně se to líbí, o mně)',
          '<b>mi</b> = krátký tvar 3. pádu (dej mi), <b>mě</b> je také krátký tvar 4. pádu (viděl mě)',
        ]),
        mem(L('1. Dosaď <b>tebe</b> (4. pád): vidí <b>tebe</b> → vidí <b>mě</b>.', '2. Dosaď <b>tobě</b> (3. pád): řekl <b>tobě</b> → řekl <b>mně</b>.', '3. <b>mě</b> = 2./4. pád, <b>mně</b> = 3./6. pád.')),
        sub('Slova s mě/mně'),
        box('Ve slovech', ['<b>mě</b> (bez n): měnit, měsíc, město, směr, směšný, změna, výměna, měkký', '<b>mně</b>: mnoho, mnohý, mnich', '<b>mně</b> v rodině slov „pomnět“: <b>zapomněl, připomněl, vzpomněl, pomněnka, zapomnětlivost</b>']),
      ], [
        ex('mě, mně', 'Doplň: <i>Soused ____ poprosil o pomoc. ____ se to nelíbí.</i> (mě, mně)', [['Dosaď „tebe“ / „tobě“.', L('Soused poprosil <b>tebe</b> → <b>mě</b>', 'Tobě se to nelíbí → <b>mně</b>')]], 'mě, mně'),
      ]),
      step('bě/bje, pě/pje, vě/vje', 'bě, bje, pě, pje, vě, vje', [
        p('Skupiny <b>bě, pě, vě, mě</b> (s ě) a <b>bje, pje, vje</b> (se je) se čtou stejně. Rozhodneš to podle <b>slova, od kterého je odvozené</b>.'),
        box('S ě', [
          '<b>bě:</b> oběd, běžet, běda, bědovat, oběť (obětí, obětovat), svatba',
          '<b>pě:</b> pět, pěna, pěkný, pěšky, spěch, zpěv, opět, <b>napětí</b>, <b>vypětí</b>',
          '<b>vě:</b> věc, věta, věřit, vědět, svět, květ, zvěř, věk, zvěst, vězení',
        ]),
        box('Se je (předpona + j)', [
          '<b>bje:</b> objet, objevit, objasnit, objem, objekt, objednat, <b>objetí</b> (obejmout), objímat',
          '<b>pje:</b> <b>spjatý</b> (s tradicí), <b>napjatý</b>, vypjatý (spnout, napnout, vypnout)',
          '<b>vje:</b> vjet, vjezd, vjem (v + jet, v + jem)',
        ]),
        mem(L('1. Když je <b>předpona (ob-, s-, na-, v-) + slovo začínající na j</b>, píšeme <b>je</b> (ob + jet = <b>objet</b>).', '2. Když je to <b>jedno kořenové slovo</b> (oběd, běžet, pět), píšeme <b>ě</b>.', '3. <b>Napětí</b> × <b>napjatý</b>: podstatné jméno a přídavné jméno se píšou jinak.')),
      ], [
        ex('bě/bje', 'Doplň: <i>Za rodinu přinesl veliké ob_ti.</i> (oběť)', [['Je to předpona + j, nebo kořen?', 'Je to podstatné jméno <b>oběť</b>, kořen ob-ět → <b>ě</b>.']], 'oběti'),
        ex('pě/pje', 'Doplň: <i>Hrozilo velké nap_tí.</i>', [['Je to podstatné jméno od <b>napnout</b>.', 'Podstatné jméno má <b>ě</b>: napětí. Přídavné jméno má <b>je</b>: napjatý.']], 'napětí'),
      ]),
      step('Dvojí n', 'Jedno n, nebo dvě n? Přídavná jména', [
        p('Dvě <b>n</b> píšeme tam, kde se potkává <b>kmen slova končící na n</b> a <b>přípona -ný / -ní</b>. Jinak píšeme jedno <b>n</b>.'),
        box('Dvě n (kmen + n + přípona)', [
          '<b>kámen</b> + -ný = <b>kamenný</b> (kamenný most)',
          '<b>sen</b> + -ný = <b>senný</b> (senná rýma)',
          '<b>koleno</b> + -ní = <b>kolenní</b> (kolenní kloub), <b>den</b> + -ní = <b>denní</b>, <b>týden</b> + -ní = <b>týdenní</b>, <b>ráno</b> + -ní = <b>ranní</b>',
          '<b>slunce</b> + -ný = <b>slunný</b> (slunné dny), <b>cena</b> + -ný = <b>cenný</b>',
          '<b>prkno</b> + -ný = <b>prkenný</b> (prkenné stěny)',
        ]),
        box('Jedno n (přípona -ěný nebo kmen bez n)', [
          '<b>dřevo</b> → <b>dřevěný</b>, <b>sláma</b> → <b>slaměný</b>, <b>hlína</b> → <b>hliněný</b>, <b>vlna</b> → <b>vlněný</b>, <b>len</b> → <b>lněný</b>, <b>sklo</b> → <b>skleněný</b>',
          '<b>zima</b> → <b>zimní</b>, <b>jaro</b> → <b>jarní</b>, <b>léto</b> → <b>letní</b>, <b>podzim</b> → <b>podzimní</b> (kmen končí na jinou hlásku)',
          '<b>zeleň</b> → <b>zelený</b>, <b>kůže</b> → <b>kožený</b>, <b>měď</b> → <b>měděný</b>',
        ]),
        mem(L('1. Slovo končí na <b>-ěný</b> (dřevěný, hliněný, vlněný) → <b>jedno n</b>.', '2. Kmen končí na <b>n</b> + přípona -ný/-ní → <b>dvě n</b> (kamenný, denní).', '3. U příslovce: <b>-ně</b> (zřejmě = zřejmý, náramně = náramný, nesmírně, tradičně).')),
      ], [
        ex('dvojí n', 'Doplň n: <i>Postavili jsme kamen_ý most.</i>', [['Jaký je základ slova?', 'Slovo <b>kámen</b>, kmen končí na n.'], ['Kmen na n + přípona -ný.', 'Píšeme dvě n: <b>kamenný</b>.']], 'kamenný'),
        ex('dvojí n', 'Doplň: <i>Hliněn_é domky stály na okraji vsi.</i>', [['Je před koncovkou ě?', 'Ano, je to <b>-ěný</b> → <b>jedno n</b>: hliněné.']], 'hliněné'),
      ]),
      step('ú / ů a další', 'ú, ů, ou, dě/tě/ně a další pasti', [
        p('Teď pár pravidel, která se opakují.'),
        box('ú, ů, ou', [
          '<b>ú</b> píšeme <b>na začátku slova</b> (úkol, úsek, účet) a <b>po předponě</b> (zúčastnit se, neúplný, zúžit)',
          '<b>ů</b> píšeme <b>uvnitř a na konci slova</b> (dům, stůl, kůň, půl, otcův)',
          'Víc než jednou v jednom slově: <b>zúčastnil</b>, ne „zůčastnil“. Slovo <b>účast</b> začíná na ú, po předponě z- zůstává ú.',
        ]),
        box('dě, tě, ně × di, ti, ni', [
          '<b>dě, tě, ně</b> se čtou měkce (ďe, ťe, ňe): děti, tělo, něco, město',
          '<b>di, ti, ni</b> se čtou taky měkce (ďi, ťi, ňi): dítě, ticho, nic',
          '<b>dy, ty, ny</b> se čtou tvrdě: dýně, týden, nyní',
        ]),
        trap('<b>Nevím</b> (od vědět) a <b>nevidím</b> (od vidět) se píšou s <b>í</b>. Tvar „nevim“ je chyba.'),
      ], [
        ex('ú, ů', 'Doplň ú nebo ů: <i>Z_častnil se soutěže. V kuchyni stál d_m z betonu.</i>', [['Je to začátek slova, nebo uvnitř?', L('<b>zúčastnil</b>: po předponě z- je <b>ú</b> (od <i>účast</i>)', '<b>dům</b>: uvnitř slova je <b>ů</b>')]], 'zúčastnil, dům'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: skupiny hlásek', [
        traps('Pozor, tady se často chybuje', [
          ['zapomněl, vzpomněl, pomněnka', 'Všude je <b>mně</b>.'],
          ['objetí × obětí', '<b>Objetí</b> je od <i>obejmout</i> (bje). <b>Obětí</b> je od <i>oběť</i> (bě).'],
          ['dřevěný, hliněný × kamenný', 'Před koncovkou <b>ě</b> je jedno <b>n</b> (dřevěný). Dvě <b>n</b> mají slova jako kamenný nebo denní.'],
          ['v kapli, v rakvi', '6. pád od <b>kaple</b> je <b>v kapli</b>, od <b>rakev</b> je <b>v rakvi</b>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Její láskyplné objetí mě dojalo.', 'Soused mě poprosil, abych mu pomohl.', 'Zapomětlivost nám způsobila potíže.', 'Při nachlazení mu pomohl zázvorový čaj.'], 'Zapomětlivost nám způsobila potíže.', L('Správně <b>zapomnětlivost</b> (mně).', 'Ostatní tři věty jsou v pořádku.')),
      mc('Hrozilo velké ____ .', ['napětí', 'napjetí'], 'napětí', L('Podstatné jméno od napnout má <b>ě</b>.', 'Přídavné jméno je <b>napjatý</b> (je).')),
      mc('Všichni se dívali na ____ most.', ['kamenný', 'kamený', 'kameňný'], 'kamenný', L('Kmen <b>kámen</b> končí na n a přípona je -ný.', 'Píšeme dvě n: kamenný.')),
      mc('Doplň: ____ domky stály na okraji vsi.', ['hliněné', 'hliněnné'], 'hliněné', L('Slovo je od <b>hlína</b> a má příponu <b>-ěný</b>.', 'Je tam jedno n.')),
      mc('Doplň: Vždy ____ se, jak se jmenuje.', ['zapomněl', 'zapomnil', 'zapomel'], 'zapomněl', L('Sloveso <b>zapomenout</b> má v minulém čase „mně“.', 'Zapomněl.')),
      mc('Který tvar je pravopisně správný?', ['zřejmě', 'zřejmně', 'zřejmě a zřejmně'], 'zřejmě', L('Příslovce od <b>zřejmý</b> je <b>zřejmě</b>.', 'Tvar „zřejmně“ je chyba.')),
      mc('Kolik pravopisných chyb je ve větě: „Zůčastnil se soutěže a po napjetí svalů odpočíval.“?', ['dvě', 'jedna', 'tři', 'žádná'], 'dvě', L('<b>Zúčastnil</b> (po předponě je ú).', '<b>Napětí</b> je podstatné jméno s ě. Chyby jsou dvě.')),
      mc('Doplň: Vyprávěl o ____ svých předků. (oběť)', ['obětech', 'objetích', 'objetech'], 'obětech', L('Oběť je podstatné jméno, 6. pád množného čísla: o obětech.', 'Objetí je od obejmout.')),
    ],
    cards: [
      card('Mě, nebo mně? Jak poznáš?', 'Dosaď tebe → mě; dosaď tobě → mně', 'Mě = 2., 4. pád; mně = 3., 6. pád.'),
      card('Soused ____ poprosil. ____ se to líbí.', 'mě, mně', 'Poprosil tebe → mě. Tobě se to líbí → mně.'),
      card('Zapomnět, vzpomenout, připomenout. Jak se píše minulý čas?', 'zapomněl, vzpomněl, připomněl', 'Vždy s mně. Také pomněnka, zapomnětlivost.'),
      card('Objetí, nebo obětí?', 'objetí = od obejmout, obětí = od oběť', 'Ob + jet = bje. Oběť = bě.'),
      card('Napětí, nebo napjetí?', 'napětí (podstatné jméno)', 'Přídavné jméno je napjatý, spjatý, vypjatý.'),
      card('Kamenný, dřevěný: jedno, nebo dvě n?', 'kamenný (dvě n), dřevěný (jedno n)', 'Kmen končí na n = dvě n. Přípona -ěný = jedno n.'),
      card('Slaměný, hliněný, vlněný: kolik n?', 'Jedno n', 'Přípona -ěný. „Slaměnný“ je chyba.'),
      card('Slunný, denní, kolenní: kolik n?', 'Dvě n', 'Kmen končí na n: slunce, den, koleno.'),
      card('Příslovce od zřejmý, vzájemný, náramný', 'zřejmě, vzájemně, náramně', 'Končí na -ě po m (zřejmě) a na -ně po n (vzájemně).'),
      card('Zúčastnil, nebo zůčastnil?', 'zúčastnil', 'Po předponě je ú.'),
      card('Kaple, rakev: 6. pád', 'v kapli, v rakvi', 'Objevitelé (1. pád mn. č.), detailů.'),
    ],
  },

  // ───────────────────────── 1.6 ─────────────────────────
  {
    id: '1.6', name: 'Velká písmena, dohromady a zvlášť',
    steps: [
      step('Velká písmena', 'Velká písmena: kdy ano a kdy ne', [
        p('Velké písmeno píšeme u <b>vlastních jmen</b>: jména osob, zvířat, měst, států, řek, hor, názvy institucí, svátků a památek. Pozor ale na <b>přídavná jména</b> od nich odvozená, ta se píšou s <b>malým písmenem</b>.'),
        box('Velká písmena', [
          '<b>osoby a zvířata:</b> Jana, Tomáš, Žofie, pes Rex, kočka Micka',
          '<b>místa:</b> Praha, Brno, Vltava, Sněžka, Vysoké Tatry, Střední Evropa',
          '<b>státy a obyvatelé:</b> Česká republika (jen první slovo), Spojené státy americké, Čech, Slovák, Němec',
          '<b>svátky a události:</b> Vánoce, Velikonoce, Nový rok, Den matek',
          '<b>památky a instituce:</b> Karlův most, Pražský hrad, Národní divadlo',
          '<b>planety a hvězdy:</b> Země, Slunce, Měsíc (jako vesmírné těleso)',
        ]),
        box('Malé písmeno', [
          'přídavná jména od vlastních jmen: český, pražský, vánoční, velikonoční, vltavský',
          'obyvatelé měst a zemí v obecném významu: čeština, mluvit česky',
          'obecná slova: občanský průkaz, ulice, hrad, divadlo, náměstí',
          'směry a světové strany: jih, sever, jižní Čechy (oblast na jihu, ne oficiální název)',
        ]),
      ], [
        ex('velká písmena', 'Vyber správně: <i>Pojedeme na výlet do (jižních / Jižních) Čech.</i>', [['Je „jižní“ součást úředního názvu, nebo jen směr?', 'Jde o oblast na jihu Čech, tedy o směr. Píšeme <b>malé j</b>.']], 'jižních Čech'),
      ]),
      step('Dohromady × zvlášť', 'Dohromady, nebo zvlášť? Slova, která se pletou', [
        p('V češtině jsou slova, která se píšou <b>dohromady</b> (jedno slovo) nebo <b>zvlášť</b> (předložka + podstatné jméno). Rozlišíš je tak, že zkusíš do spojení vsunout další slovo.'),
        box('Dohromady (jedno slovo)', [
          '<b>nakonec</b> (poté, na závěr), <b>včas</b> (ve správný čas), <b>předloni, vloni, zítra, dnes</b>',
          '<b>navždy, navěky, nadále, naposledy, natolik, vzápětí, dosyta, dokonce, zčásti</b>',
          '<b>přitom</b> (zároveň), <b>zatímco, jakmile, jelikož, přestože, ačkoli, ačkoliv</b>',
          '<b>nejen</b> (nejen to, ale i …), <b>proto, protože, také</b>',
        ]),
        box('Zvlášť', [
          '<b>na konec</b> (směr: dojdi až na konec ulice)',
          '<b>na rozdíl od</b>, <b>mimo jiné</b>, <b>bez ohledu na</b>, <b>v případě</b>, <b>s ohledem na</b>',
          '<b>tak trochu, ani trochu, ve skutečnosti, za účelem</b>',
        ]),
        mem(L('1. <b>nakonec</b> (nakonec to dobře dopadlo) × <b>na konec</b> (jdi až na konec).', '2. <b>včas</b> přijít (ne „v čas“).', '3. <b>přitom</b> (zároveň) × <b>při tom</b> (spojení předložky: při tom jsem byl).')),
      ], [
        ex('dohromady/zvlášť', 'Vyber správně: <i>(Nakonec / Na konec) jsme to stihli. Šli jsme až (nakonec / na konec) ulice.</i>', [['Co znamená slovo?', L('„Poté, nakonec“ → <b>nakonec</b> (dohromady)', '„Až k místu na konci“ → <b>na konec</b> (zvlášť)')]], 'Nakonec, na konec'),
      ]),
      step('Čísla slovy', 'Číslovky zapsané slovy a tečka za číslem', [
        p('V testech Cermatu se píší číslovky slovy a rozhoduješ, kdy je jedno slovo a kdy dvě.'),
        box('Číslovky 21–99', [
          '<b>dvacet čtyři</b> (dvě slova) = <b>čtyřiadvacet</b> (jedno slovo, pořadí je „opačné“)',
          '<b>třicet pět</b> = <b>pětatřicet</b>',
          'Nikdy „čtyři a dvacet“ nebo „dvacetčtyři“ (to jsou chyby).',
        ]),
        box('Velké číslovky', [
          '<b>dvě stě</b>, <b>tři sta</b>, <b>čtyři sta</b>, <b>pět set</b> (každé slovo zvlášť)',
          '<b>čtyři tisíce dvě stě</b> (každé slovo zvlášť), <b>dva tisíce</b>, <b>pět tisíc</b>',
          'Pozor: píšeme <b>zvlášť</b> tisíce, stě, sta: „čtyřitisíce“ je chyba.',
        ]),
        trap('Datum: <b>26. 11. 1941</b> (mezery po tečkách), <b>3. února 2022</b>. Čísla s jednotkami oddělujeme mezerou: <b>10 000 Kč</b>, <b>1 000 °C</b>.'),
      ], [
        ex('číslovky', 'Zapiš slovy správně: 24 (dvěma způsoby) a 4 200.', [['Číslo 24 jako dvě slova.', 'dvacet čtyři'], ['Číslo 24 jako jedno slovo (pořadí se obrací).', 'čtyřiadvacet'], ['Číslo 4 200: každé slovo zvlášť.', 'čtyři tisíce dvě stě']], 'dvacet čtyři, čtyřiadvacet; čtyři tisíce dvě stě'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: velká písmena a dohromady/zvlášť', [
        traps('Pozor, tady se často chybuje', [
          ['Česká republika, občanský průkaz', 'Velké je jen <b>první slovo</b>.'],
          ['Vánoce × vánoční', 'Svátek velkým (<b>Vánoce</b>), přídavné jméno malým (<b>vánoční</b> strom).'],
          ['včas, předloni, nakonec', 'Píšeme dohromady. Jen <b>na konec</b> ulice (směr) je zvlášť.'],
          ['v 18 letech × na 18. straně', 'Tečka je jen za pořadovou číslovkou (kolikátý?).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta je zapsána pravopisně správně?', ['O víkendu jsme vyrazili do jižních Čech.', 'O výkendu jsme vyrazili do jižních Čech.', 'O víkendu jsme vyrazili do Jižních Čech.', 'O výkendu jsme vyrazili do Jižních Čech.'], 'O víkendu jsme vyrazili do jižních Čech.', L('Slovo je <b>víkend</b> (s í) a „jižních“ je tu jen směr, malé j.', 'Tvar „výkend“ je chyba.')),
      mc('Který zápis je správný?', ['Česká republika', 'Česká Republika', 'česká republika', 'Česká repuplika'], 'Česká republika', L('Velké je jen první slovo.', 'Další slova jsou malá, pokud nejsou vlastní jména.')),
      mc('Který zápis je správný?', ['Vánoční trhy a Vánoce', 'vánoční trhy a Vánoce', 'Vánoční trhy a vánoce', 'vánoční trhy a vánoce'], 'vánoční trhy a Vánoce', L('Svátek: Vánoce.', 'Přídavné jméno: vánoční.')),
      mc('Doplň: ____ jsme to stihli.', ['Nakonec', 'Na konec'], 'Nakonec', L('Jde o „poté, v závěru“.', 'Je to příslovce, píšeme dohromady.')),
      mc('Doplň: Přišli jsme ____ .', ['včas', 'v čas'], 'včas', L('Včas = ve správnou dobu.', 'Píše se dohromady.')),
      mc('Který zápis je správný?', ['čtyřiadvacet', 'čtyři a dvacet', 'dvacetčtyři'], 'čtyřiadvacet', L('Dvouslovně píšeme dvacet čtyři.', 'Čtyřiadvacet je jedno slovo.')),
      mc('Ve které možnosti je zapsána číslovka správně?', ['čtyři tisíce dvě stě', 'čtyřitisíce dvě stě', 'čtyři tisíce dvěstě'], 'čtyři tisíce dvě stě', L('Každé slovo velké číslovky píšeme zvlášť.', 'Platí: tisíce, dvě stě, tři sta.')),
      mc('Která věta není zapsána správně?', ['Na 18. straně knihy je chyba.', 'V 18. minutě jsme začali vyhrávat.', 'V 18. letech jsi podle zákona plnoletý.', 'Na 18. kilometru mu došly síly.'], 'V 18. letech jsi podle zákona plnoletý.', L('Tečka se píše za pořadovou číslovkou.', 'Správně <b>v 18 letech</b> (základní číslovka, bez tečky).')),
    ],
    cards: [
      card('Česká republika. Která slova jsou velká?', 'Jen první: Česká republika', 'Tvar „Česká Republika“ je chyba.'),
      card('Vánoce, nebo vánoce? Vánoční, nebo Vánoční?', 'Vánoce (velké), vánoční (malé)', 'Svátek velkým, přídavné jméno malým.'),
      card('Čech, čeština, český', 'Čech (člověk, velké), čeština, český (malé)', 'Člověk velkým, jazyk a přídavné jméno malým.'),
      card('Jižní Čechy, nebo jižní Čechy?', 'do jižních Čech (malé j)', 'Ve větě bylo správné malé j.'),
      card('Země, nebo země?', 'Země = planeta (velké), země = půda (malé)', 'Slunce, Měsíc stejně.'),
      card('nakonec × na konec', 'nakonec = poté, na konec = směr', 'Nakonec jsme to stihli. Šel na konec ulice.'),
      card('včas, nebo v čas?', 'včas', 'Píše se dohromady.'),
      card('předloni, nebo před loni?', 'předloni', 'Dohromady.'),
      card('přitom, nebo při tom?', 'přitom = zároveň', 'Při tom = předložka + zájmeno.'),
      card('24 slovy', 'dvacet čtyři, čtyřiadvacet', 'Nikdy ne „čtyři a dvacet“ nebo „dvacetčtyři“.'),
      card('4 200 slovy', 'čtyři tisíce dvě stě', 'Velké číslovky zvlášť.'),
      card('Tečka za číslem: v 18 letech, nebo v 18. letech?', 'v 18 letech', 'Tečka jen za pořadovou číslovkou (18. strana).'),
    ],
  },

  // ───────────────────────── 1.7 ─────────────────────────
  {
    id: '1.7', name: 'Oprav 4 chyby',
    steps: [
      step('Jak se úloha řeší', 'Úloha „Najdi čtyři pravopisné chyby“', [
        p('V každém testu Cermatu je úloha za <b>4 body</b>: ve výchozím textu najdeš <b>čtyři slova s pravopisnou chybou</b> a napíšeš je správně. Je to nejlépe placená pravopisná úloha, ale i nejtěžší. Dobrá zpráva: chyby jsou vždycky stejného druhu.'),
        box('Co se v textu opravuje', [
          '<b>i/y</b> v kořenech i v koncovkách (kamenný, třpytivý)',
          '<b>s/z</b> (zprostředkují, zpoplatněn, zpestřit)',
          '<b>ě/je, mě/mně</b> (napětí, zapomněl)',
          '<b>n/nn</b> (nazývané, náramně, zřejmě)',
          '<b>shoda</b> (přísudek s podmětem: byly, narušili)',
          '<b>koncovky</b> (v kapli, v rakvi, objevitelé)',
          '<b>velká písmena a dohromady/zvlášť</b> (občanský průkaz, včas)',
        ]),
        mem(L('1. Čti text <b>jednou rychle</b> celý a pak <b>podruhé pomalu po slovech</b>.', '2. U každého slova se zeptej: co je tu <b>zrádné</b>? (i/y, s/z, ě, n, koncovka).', '3. U přísudku najdi podmět a urči rod a číslo.', '4. Napiš <b>přesně to slovo</b>, které je chybné, správně a ve stejném tvaru, jak je v textu.')),
        trap('<b>Pozor:</b> do odpovědi se píše <b>jen slovo s chybou</b>, správně opravené. Za slovo, které chyba není, <b>ztratíš bod</b> (stejně jako za nenalezené slovo). Podtržená slova jsou vždycky správně. Když si nejsi jistý, zkontroluj to ještě jednou.'),
      ], [
        ex('najdi chyby', 'V textu najdi dvě chyby: <i>„Ulice byli plné lidí a všichni se zůčastnili oslav.“</i>', [['Najdi podmět přísudku „byli“.', 'Podmět je <b>ulice</b>, ženský rod, množné číslo → <b>byly</b>.'], ['Zkontroluj ostatní slova.', '„zůčastnili“ → po předponě z- je <b>ú</b>: <b>zúčastnili</b>.']], 'byly, zúčastnili'),
      ]),
      step('Tréninkové texty', 'Procvič si to na krátkých textech', [
        p('Teď si zkus najít 4 chyby sám. Každý text má přesně čtyři. Řešení je schované pod textem.'),
      ], [
        ex('najdi 4 chyby', '<i>Zítra se zůčastníme závodů. Tři sestry už trénovali celé odpoledne. Poslední kolo proběhne ve Smetanovi ulici. Vítězové dostanou dřevěnný pohár a sbírku knih.</i>', [
          ['Podívej se na přísudky a koncovky.', L('„trénovali“ → podmět <b>sestry</b> je ženský rod → <b>trénovaly</b>', '„Smetanovi ulici“ → <b>ve Smetanově ulici</b> (6. pád)')],
          ['Podívej se na předpony a n/nn.', L('„zůčastníme“ → <b>zúčastníme</b> (po předponě z- je ú)', '„dřevěnný“ → <b>dřevěný</b> (přípona -ěný, jedno n)')],
        ], 'zúčastníme, trénovaly, Smetanově, dřevěný'),
        ex('najdi 4 chyby', '<i>Vyprávěl nám o zámecké kaple, kde se kdysi sešly obě předsedkyně a podepsali smlouvu. Zřejmně to byl napjatý okamžik. Hosté na to dlouho vzpomínali a nikdy nezapoměli.</i>', [
          ['Podívej se na koncovky a shodu.', L('„o kaple“ → 6. pád: <b>o kapli</b>', '„předsedkyně … podepsali“ → ženský rod → <b>podepsaly</b>')],
          ['Podívej se na ě a mě/mně.', L('„Zřejmně“ → <b>zřejmě</b>', '„nezapoměli“ → <b>nezapomněli</b>')],
        ], 'kapli, podepsaly, zřejmě, nezapomněli'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: celkový přehled', [
        traps('Pozor, tady se často chybuje', [
          ['Najdi podmět', 'Shodu přísudku zkontroluješ tak, že najdeš podmět a určíš jeho rod.'],
          ['Zkus příbuzné slovo', 'U <b>ě/je</b>, <b>mě/mně</b> a <b>s-/z-</b> pomůže příbuzné slovo nebo pádová otázka.'],
          ['Dvě n × jedno n', 'Kamenný, denní, ale dřevěný, hliněný.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Kolik pravopisných chyb je ve větě: „Ulice byli plné lidí, kteří se zůčastnili přehlídky“?', ['dvě', 'jedna', 'tři', 'žádná'], 'dvě', L('<b>Ulice byly</b> (ženský rod) a <b>zúčastnili</b> (po předponě ú).', 'Dvě chyby.')),
      mc('Která úprava odstraní pravopisnou chybu? „Dívky se vrátily domů s napjetím.“', ['napjetí → napětí', 'dívky → dívki', 'vrátily → vrátili', 'domů → domu'], 'napjetí → napětí', L('Podstatné jméno <b>napětí</b> má ě.', 'Ostatní úpravy by chybu vytvořily.')),
      mc('Který tvar je správný?', ['zapomněl', 'zapomnil', 'zapomel'], 'zapomněl', L('Minulý čas od <b>zapomenout</b>.', 'S „mně“.')),
      mc('Který tvar je správný?', ['v kapli', 'v kaple', 'v kapli i v kaple'], 'v kapli', L('Kaple, 6. pád: v kapli.', '„v kaple“ je 1. pád.')),
      mc('Ve které možnosti je chyba?', ['Obě herečky ztvárnily své role.', 'Rozzuření sloni porazili ploty.', 'Dvacet žen přišli včas.', 'Několik hostů ještě nepřišlo.'], 'Dvacet žen přišli včas.', L('Po číslovce 20 má přísudek tvar <b>přišlo</b>.', 'Ostatní věty jsou v pořádku.')),
      mc('Co je správně: „Mistryně světa dala rozhovor médiím.“?', ['mistryně', 'mistrýně', 'mistrinně'], 'mistryně', L('Slovo je od <b>mistr</b>, po r píšeme y.', 'Tvar je správně.')),
      mc('Kupovat zajíce v ____ . (pytel)', ['pytli', 'pitli', 'pytle'], 'pytli', L('Pytel je vyjmenované po p, píšeme y.', '6. pád jednotného čísla: v pytli.')),
      mc('Který zápis je správný?', ['nejznámější', 'nejznámnější'], 'nejznámější', L('Přídavné jméno <b>známý</b> → nejznámější.', '„nejznámnější“ je chyba.')),
    ],
    cards: [
      card('Kolik chyb najdeš v úloze z Cermatu?', 'Čtyři slova s chybou (4 body)', 'Jen slovo s chybou, správně opravené.'),
      card('Co se v textu nejčastěji opravuje?', 'y/i, s/z, ě/je, n/nn, shoda, koncovky', 'Jiných chyb bývá málo.'),
      card('Podtržená slova v úloze', 'Jsou správně, neopravuj je', 'Šetří ti to body.'),
      card('Co zapíšeš do odpovědi?', 'Jen chybné slovo, správně, ve stejném tvaru', 'Nezapisuj celé věty.'),
      card('Obě ženy …, oba muži …', 'ženy → odešly, muži → odešli', 'Shoda přísudku s podmětem.'),
      card('Zapomněl, napětí, stěží, zřejmě', 'Všechna jsou správná', 'Slova s ě.'),
      card('Zpřístupní, zprostředkují, zpoplatněn', 'z- (od přídavných a podstatných jmen)', 'Žádné „spoplatněn“.'),
      card('Kapli, rakvi', '6. pád od kaple, rakev', 'v kapli, v rakvi.'),
    ],
  },
];
