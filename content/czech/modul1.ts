import { box, mem, p, trap, type CzLesson } from './types';
import { ex, L, mc, step } from './build';

const IY = ['i', 'y'];

export const MODUL1: CzLesson[] = [
  // ───────────────────────── 1.1 ─────────────────────────
  {
    id: '1.1', name: 'i/y v kořenech',
    steps: [
      step('Vyjmenovaná slova', 'Vyjmenovaná slova: po b, l, m, p, s, v, z', [
        p('Po písmenech <b>b, l, m, p, s, v, z</b> píšeme <b>y/ý</b> jen ve <b>vyjmenovaných slovech</b> a ve slovech od nich odvozených. Ve všech ostatních slovech je <b>i/í</b>.'),
        box('Vyjmenovaná slova (výběr)', ['<b>b:</b> být, bydlet, byt, nábytek, bystrý', '<b>l:</b> slyšet, mlýn, lyže, plynout, blýskat se', '<b>m:</b> my, mýt, myš, hmyz, myslit', '<b>p:</b> pyl, pytel, pýcha, kopyto', '<b>s:</b> syn, sýr, sýkora, usychat', '<b>v:</b> vy, vysoký, výr, zvyk', '<b>z:</b> brzy, jazyk, nazývat']),
        mem(L('1. Vyjmenovaná slova se učíme zpaměti.', '2. Příbuzná slova mají stejné písmeno: <b>mýt</b> → mýdlo, <b>slyšet</b> → slyšel.', '3. Ostatní slova mají i: zima, místo, sídlo.')),
        trap('<b>sýrový</b> se píše s ý (od slova <b>sýr</b>), ale <b>sírový</b> s í (od slova <b>síra</b>).'),
      ], [ex('doplň i/y', 'Doplň i nebo y: <i>b__t, z__ma, m__t.</i>', [['Je to vyjmenované slovo?', L('být: ano, po b → <b>y</b>', 'zima: ne (z je jiné slovo) → <b>i</b>', 'mýt: ano, po m → <b>y</b>')]], 'být, zima, mýt')]),
      step('Dvojice slov', 'Dvojice, které se liší významem', [
        p('Některá slova se čtou stejně, ale píšou se jinak. Rozhoduje <b>význam</b>.'),
        mem(L('1. <b>být</b> = existovat, <b>bít</b> = mlátit.', '2. <b>mýt</b> = čistit, <b>mít</b> = držet nebo vlastnit.', '3. <b>výr</b> = pták, <b>vír</b> = točivý pohyb vody.')),
      ], [
        ex('výběr slova', 'Musím si <i>____</i> ruce. (mýt / mít)', [['Co dělám s rukama?', 'Čistím je → <b>mýt</b>.']], 'mýt'),
        ex('výběr slova', 'Voda vytvořila <i>____</i>. (výr / vír)', [['Je to pták, nebo pohyb vody?', 'Pohyb vody → <b>vír</b>.']], 'vír'),
      ]),
      step('Předpona vy-', 'Předpona vy-: vždy s y', [
        p('Předpona <b>vy-</b> znamená pohyb ven nebo dokončení děje: <b>vy</b>lézt, <b>vy</b>jít, <b>vy</b>robit. Píše se <b>vždy s y</b>.'),
      ], [ex('doplň slovo', 'Doplň: <i>____lezl jsem na strom.</i>', [['Je to předpona?', 'Ano, vy- (ven, nahoru).'], ['Napiš ji s y.', 'vylezl']], 'vylezl')]),
    ],
    bank: [
      mc('Doplň: <b>b_t</b> (existovat)', IY, 'y', L('Slovo <b>být</b> je vyjmenované.', 'Po b v něm píšeme <b>y</b>.')),
      mc('Doplň: <b>z_ma</b> (roční období)', IY, 'i', L('Slovo <b>zima</b> není vyjmenované.', 'Píšeme <b>i</b>.')),
      mc('Musím si ____ ruce.', ['mýt', 'mít'], 'mýt', L('Co dělám s rukama? Čistím je.', 'Čistit = <b>mýt</b>.')),
      mc('Voda vytvořila ____.', ['výr', 'vír'], 'vír', L('Výr je pták.', 'Točivý pohyb vody je <b>vír</b>.')),
      mc('Nabídl nám ____ sendvič.', ['sýrový', 'sírový'], 'sýrový', L('Je to od slova <b>sýr</b>.', 'Píšeme <b>ý</b>: sýrový.')),
      mc('Vyber správný tvar: ____ na strom.', ['vylezl', 'vilezl'], 'vylezl', L('Předpona <b>vy-</b> se píše vždy s <b>y</b>.', 'Správně: vylezl.')),
    ],
  },
  // ───────────────────────── 1.2 ─────────────────────────
  {
    id: '1.2', name: 'i/y v koncovkách',
    steps: [
      step('Tvrdá a měkká souhláska', 'Před koncovkou: tvrdá, nebo měkká souhláska?', [
        p('Podívej se na souhlásku těsně před koncovkou.'),
        box('Pravidlo', ['po <b>tvrdé</b> (h, ch, k, r, d, t, n) → <b>y</b>: hrady, ženy', 'po <b>měkké</b> (ž, š, č, ř, c, j) → <b>i</b>: muži, nože']),
        mem(L('1. Tvrdá souhláska → y.', '2. Měkká souhláska → i.', '3. Výjimka: mužský rod životný v množném čísle má -i (dobří kluci).')),
      ], [
        ex('doplň tvar', 'Vidím dva <i>____</i>. (hrad)', [['Jaká souhláska je před koncovkou?', 'd, je tvrdá.'], ['Tvrdá souhláska → y.', 'hrady']], 'hrady'),
        ex('doplň tvar', 'Vidím dva <i>____</i>. (muž)', [['Jaká souhláska je před koncovkou?', 'ž, je měkká.'], ['Měkká souhláska → i.', 'muži']], 'muži'),
      ]),
      step('Přídavná jména', 'Tvrdá a měkká přídavná jména', [
        p('Tvrdá přídavná jména končí na <b>-ý</b>, měkká na <b>-í</b>.'),
        mem(L('1. Tvrdá: mladý, dobrý, nový.', '2. Měkká: jarní, lesní, cizí.')),
      ], [
        ex('výběr tvaru', 'To je <i>____</i> dům. (nový / nová)', [['Je dům mužský rod?', 'Ano, proto nový.']], 'nový'),
        ex('výběr tvaru', 'Je <i>____</i> den. (jarní / jarný)', [['Je to měkké přídavné jméno?', 'Ano, končí na -ní → jarní.']], 'jarní'),
      ]),
      step('Přivlastňovací přídavná jména', 'Přivlastňovací přídavná jména: -ův, -in, -ina', [
        p('Říkají, čí něco je. Tvoří se od jmen osob.'),
        mem(L('1. <b>otcův</b> dům (mužský rod, -ův)', '2. <b>matčin</b> dům (mužský rod, -in)', '3. <b>matčina</b> šála (ženský rod, -ina)')),
        trap('Koncovka <b>-ův</b> se píše s <b>ů</b>: otcův, ne otcuv.'),
      ], [ex('výběr tvaru', 'To je <i>____</i> šála. (matčina / matčin)', [['Jaký rod je šála?', 'Ženský.'], ['Ženský rod → -ina.', 'matčina']], 'matčina')]),
    ],
    bank: [
      mc('Vidím dva ____. (hrad)', ['hrady', 'hradi'], 'hrady', L('Před koncovkou je <b>d</b>, tvrdá souhláska.', 'Píšeme <b>y</b>.')),
      mc('Vidím dva ____. (muž)', ['muži', 'muže', 'mužy'], 'muži', L('Před koncovkou je <b>ž</b>, měkká souhláska.', 'Píšeme <b>i</b>.')),
      mc('To je ____ dům.', ['nový', 'nová', 'nové'], 'nový', L('Dům je mužský rod.', 'Tvrdé přídavné jméno: <b>nový</b>.')),
      mc('Je ____ den.', ['jarní', 'jarný'], 'jarní', L('Je to měkké přídavné jméno.', 'Končí na <b>-í</b>: jarní.')),
      mc('Vzal jsem ____ klíč.', ['otcův', 'otcuv', 'otcúv'], 'otcův', L('Koncovka <b>-ův</b> se píše s <b>ů</b>.', 'Správně: otcův.')),
      mc('To je ____ šála.', ['matčina', 'matčin'], 'matčina', L('Šála je ženský rod.', 'Ženský rod má koncovku <b>-ina</b>.')),
    ],
  },
  // ───────────────────────── 1.3 ─────────────────────────
  {
    id: '1.3', name: 'Shoda přísudku s podmětem',
    steps: [
      step('Ženský a střední rod', 'Podmět ženského nebo středního rodu', [
        p('Přísudek v minulém čase se řídí podmětem. U ženského a středního rodu v množném čísle <b>nepíšeme -i</b>.'),
        mem(L('1. Ženský rod: <b>-y</b>. Tři sestry šly. Dvě knihy ležely.', '2. Střední rod: <b>-a</b>. Okna zůstala otevřená.')),
        trap('Podmět <b>sestry</b> je ženského rodu, proto píšeme <b>-y</b>, ne -i.'),
      ], [ex('výběr tvaru', 'Tři sestry <i>____</i> na výlet. (šly / šli)', [['Jaký rod je „sestry“?', 'Ženský.'], ['Ženský rod → -y.', 'šly']], 'šly')]),
      step('Mužský rod', 'Podmět mužského rodu', [
        p('U mužského rodu v množném čísle záleží na tom, jestli je podmět <b>životný</b> (osoby, zvířata), nebo <b>neživotný</b> (věci).'),
        mem(L('1. Životný → <b>-i</b>: kluci šli.', '2. Neživotný → <b>-y</b>: stromy rostly.')),
      ], [ex('výběr tvaru', 'Chlapci <i>____</i> domů. (šli / šly)', [['Jsou chlapci osoby?', 'Ano, mužský rod životný.'], ['Životný → -i.', 'šli']], 'šli')]),
      step('Několik podmětů a číslovka', 'Několikanásobný podmět a číslovka', [
        mem(L('1. Otec a matka <b>šli</b>. Když je mezi podměty mužský rod životný, převažuje a píšeme -i.', '2. Pět kluků <b>šlo</b>. U číslovky pět a víc píšeme tvar na -lo.')),
      ], [ex('výběr tvaru', 'Otec a dcera <i>____</i> do kina. (odešli / odešly)', [['Je mezi podměty mužský rod životný?', 'Ano, otec.'], ['Převažuje → -i.', 'odešli']], 'odešli')]),
    ],
    bank: [
      mc('Tři sestry ____ na výlet.', ['šly', 'šli'], 'šly', L('Sestry jsou ženského rodu.', 'Ženský rod v množném čísle: <b>-y</b>.')),
      mc('Dvě knihy ____ na stole.', ['ležely', 'leželi'], 'ležely', L('Knihy jsou ženského rodu.', 'Píšeme <b>-y</b>.')),
      mc('Chlapci ____ domů.', ['šli', 'šly'], 'šli', L('Chlapci jsou mužský rod životný.', 'Píšeme <b>-i</b>.')),
      mc('Stromy v parku ____.', ['rostly', 'rostli'], 'rostly', L('Stromy jsou mužský rod neživotný.', 'Píšeme <b>-y</b>.')),
      mc('Otec a matka ____ do města.', ['šli', 'šly'], 'šli', L('Mezi podměty je mužský rod životný (otec).', 'Převažuje, píšeme <b>-i</b>.')),
      mc('Pět kluků ____ do školy.', ['šlo', 'šli'], 'šlo', L('Číslovka <b>pět</b> a víc.', 'Přísudek má tvar na <b>-lo</b>.')),
    ],
  },
  // ───────────────────────── 1.4 ─────────────────────────
  {
    id: '1.4', name: 's-/z-/vz-',
    steps: [
      step('Předpony s-, z-, vz-', 'Předpony s-, z- a vz-', [
        p('Předponu <b>s-</b> nebo <b>z-</b> píšeme podle toho, jaká souhláska následuje.'),
        box('Pravidlo', ['před <b>neznělou</b> (p, t, k, s, š, č, c, ch, f) → <b>s-</b>: spadnout, stáhnout', 'před <b>znělou</b> (b, d, h, j, l, m, n, r, v, z, ž) → <b>z-</b>: zdvihnout, zbavit']),
        mem(L('1. <b>vz-</b> je zvláštní předpona: vzít, vzdát, vzpomenout.', '2. Předponu s- a z- poznáš podle výslovnosti dalšího písmene.')),
      ], [ex('doplň předponu', 'Doplň: <i>____dvihnout</i> těžkou tašku. (s- / z-)', [['Jaké písmeno následuje?', 'd, je znělé.'], ['Před znělou souhláskou píšeme z-.', 'zdvihnout']], 'zdvihnout')]),
      step('Předložky s a z', 'Předložky s a z', [
        p('U předložek nerozhoduje výslovnost, ale <b>pád</b>.'),
        mem(L('1. <b>s</b> + 7. pád (s kým, s čím): s kamarády.', '2. <b>z</b> + 2. pád (z koho, z čeho): z domu.')),
      ], [ex('doplň předložku', 'Vyšel jsem <i>____</i> domu. (s / z)', [['Ptáme se: z čeho?', 'z domu (2. pád).']], 'z')]),
      step('Dvojice slov', 'Dvojice s rozdílným významem', [
        mem(L('1. <b>sjednat</b> = domluvit (sjednat schůzku), <b>zjednat</b> = získat (zjednat nápravu).', '2. <b>zhlédnout</b> = vidět (zhlédnout film), <b>shlédnout</b> = podívat se shora dolů.', '3. <b>zprostit</b> = osvobodit od povinnosti.')),
        trap('<b>ztěžovat</b> (ztížit) se píše se <b>z</b>. <b>Stěžovat si</b> znamená reklamovat nebo si naříkat.'),
      ], [ex('výběr slova', 'Musím <i>____</i> schůzku u lékaře. (sjednat / zjednat)', [['Co s ní chci udělat?', 'Domluvit ji → <b>sjednat</b>.']], 'sjednat')]),
    ],
    bank: [
      mc('Doplň předponu: ____pustit kotvu.', ['s', 'z'], 's', L('Následuje <b>p</b>, neznělá souhláska.', 'Píšeme <b>s-</b>: spustit.')),
      mc('Doplň předponu: ____dvihnout židli.', ['s', 'z'], 'z', L('Následuje <b>d</b>, znělá souhláska.', 'Píšeme <b>z-</b>: zdvihnout.')),
      mc('Přišel jsem ____ kamarády.', ['s', 'z'], 's', L('Ptáme se: s kým? Je to 7. pád.', 'Předložka <b>s</b> je se 7. pádem.')),
      mc('Vyšel jsem ____ domu.', ['s', 'z'], 'z', L('Ptáme se: z čeho? Je to 2. pád.', 'Předložka <b>z</b> je se 2. pádem.')),
      mc('Rozhodl se ____ nápravu.', ['zjednat', 'sjednat'], 'zjednat', L('Zjednat nápravu = získat ji.', 'Správně: <b>zjednat</b>.')),
      mc('Tohle opatření ____ život.', ['ztěžuje', 'stěžuje'], 'ztěžuje', L('Ztížit = udělat těžším.', 'Píšeme <b>z</b>: ztěžuje.')),
    ],
  },
  // ───────────────────────── 1.5 ─────────────────────────
  {
    id: '1.5', name: 'Skupiny hlásek',
    steps: [
      step('mě a mně', 'mě, nebo mně?', [
        p('Po <b>b, p, v, m</b> píšeme <b>ě</b>: běh, pěna, věk, měsíc. Zájmeno <b>já</b> má dva tvary.'),
        mem(L('1. <b>mě</b> = 4. pád: vidí mě.', '2. <b>mně</b> = 3. a 6. pád: líbí se mně, o mně.')),
      ], [ex('výběr tvaru', 'Vidí <i>____</i>. (mě / mně)', [['Ptáme se: koho vidí?', '4. pád → <b>mě</b>.']], 'mě')]),
      step('ú a ů', 'ú, nebo ů?', [
        mem(L('1. <b>ú</b> píšeme na začátku slova nebo po předponě: úkol, úklid.', '2. <b>ů</b> píšeme uvnitř slova: dům, kůň, stůl.')),
        trap('Obě písmena se čtou stejně. Rozhoduje <b>místo ve slově</b>, ne zvuk.'),
      ], [ex('doplň písmeno', '<i>____kol</i> je hotový. (ú / ů)', [['Je písmeno na začátku slova?', 'Ano → <b>ú</b>.']], 'úkol')]),
      step('Dvojí n a objetí', 'Dvojí n, objetí a oběti', [
        mem(L('1. <b>daný</b> (od dát) má jedno n.', '2. <b>cenný</b> (od cena) má dvě n.', '3. <b>objetí</b> je od objímat. <b>Oběti</b> je množné číslo od oběť.')),
      ], [ex('výběr slova', 'Dostal jsem velké <i>____</i> od maminky. (objetí / oběti)', [['Co maminka udělala?', 'Objala mě → <b>objetí</b>.']], 'objetí')]),
    ],
    bank: [
      mc('Vidí ____.', ['mě', 'mně'], 'mě', L('Ptáme se: koho vidí? To je 4. pád.', 'Píšeme <b>mě</b>.')),
      mc('Líbí se ____ ten film.', ['mně', 'mě'], 'mně', L('Ptáme se: komu se líbí? To je 3. pád.', 'Píšeme <b>mně</b>.')),
      mc('Doplň: ____kol je hotový.', ['ú', 'ů'], 'ú', L('Písmeno je na začátku slova.', 'Píšeme <b>ú</b>: úkol.')),
      mc('Na louce se pásl k__ň.', ['kůň', 'kúň'], 'kůň', L('Písmeno je uvnitř slova.', 'Píšeme <b>ů</b>: kůň.')),
      mc('Dostal jsem ____ od babičky.', ['objetí', 'oběti'], 'objetí', L('Babička mě objala.', 'Je to od slova objímat: <b>objetí</b>.')),
      mc('To je ____ obraz.', ['cenný', 'cený'], 'cenný', L('Je to od slova <b>cena</b>: cen + ný.', 'Píšeme dvě n: cenný.')),
    ],
  },
  // ───────────────────────── 1.6 ─────────────────────────
  {
    id: '1.6', name: 'Velká písmena, dohromady a zvlášť',
    steps: [
      step('Velká písmena', 'Velká písmena', [
        p('Vlastní názvy píšeme velkým písmenem: <b>Česká republika, Vysoké Tatry</b>. Přídavná jména od vlastních jmen píšeme malým.'),
        mem(L('1. <b>Vánoce</b> (velké).', '2. <b>vánoční</b> stromeček (malé).')),
      ], [ex('výběr tvaru', 'Těším se na <i>____</i> stromeček. (vánoční / Vánoční)', [['Je to vlastní název, nebo přídavné jméno?', 'Přídavné jméno → malé písmeno.']], 'vánoční')]),
      step('Dohromady, nebo zvlášť', 'Dohromady, nebo zvlášť?', [
        mem(L('1. <b>nakonec</b> = nakonec, závěrem (nakonec jsme to vzdali).', '2. <b>na konec</b> = směr (došli jsme na konec ulice).', '3. <b>včas</b> = dostatečně brzy (přišel včas).', '4. <b>v čas</b> = ve chvíli (v čas odjezdu byl na nádraží).')),
      ], [ex('výběr zápisu', 'Došli jsme <i>____</i> ulice. (nakonec / na konec)', [['Ptáme se: kam došli?', 'Směr → <b>na konec</b> ulice.']], 'na konec')]),
      step('Číslovky a přejatá slova', 'Číslovky a přejatá slova', [
        mem(L('1. <b>čtyři sta</b>, <b>dvě stě</b>: stovky se píšou zvlášť.', '2. Přejatá slova píšeme podle češtiny: <b>fotbal</b>, ne football.')),
      ], [ex('výběr zápisu', 'Zaplatili jsme <i>____</i> korun. (čtyři sta / čtyřsta)', [['Píšou se stovky dohromady?', 'Ne, zvlášť → <b>čtyři sta</b>.']], 'čtyři sta')]),
    ],
    bank: [
      mc('Bydlím v ____.', ['České republice', 'české republice'], 'České republice', L('Je to vlastní název.', 'Píšeme velké písmeno: <b>České republice</b>.')),
      mc('Došli jsme ____ ulice.', ['na konec', 'nakonec'], 'na konec', L('Ptáme se: kam? Je to směr.', 'Píšeme zvlášť: <b>na konec</b>.')),
      mc('Přišel ____.', ['včas', 'v čas'], 'včas', L('Přišel dostatečně brzy.', 'Píšeme dohromady: <b>včas</b>.')),
      mc('Zaplatili jsme ____ korun.', ['čtyři sta', 'čtyřsta'], 'čtyři sta', L('Stovky se píšou zvlášť.', 'Správně: <b>čtyři sta</b>.')),
      mc('Těším se na ____ stromeček.', ['vánoční', 'Vánoční'], 'vánoční', L('Je to přídavné jméno.', 'Píšeme malé písmeno: <b>vánoční</b>.')),
      mc('Hraji ____.', ['fotbal', 'football'], 'fotbal', L('Přejatá slova píšeme podle češtiny.', 'Správně: <b>fotbal</b>.')),
    ],
  },
  // ───────────────────────── 1.7 ─────────────────────────
  {
    id: '1.7', name: 'Oprav 4 chyby',
    steps: [
      step('Postup', 'Jak najít chyby v textu', [
        p('V přijímačkách dostaneš krátký text a máš v něm najít a opravit chyby. Postupuj takhle:'),
        mem(L('1. Přečti celý text.', '2. Hledej chyby v i/y, v koncovkách, v s/z, ve velkých písmenech a v dohromady/zvlášť.', '3. Oprav je a text přečti znovu.')),
        trap('Stejná chyba se může objevit <b>dvakrát</b>. Oprav každé místo zvlášť.'),
      ]),
      step('Kontrola věty', 'Je věta napsaná správně?', [
        p('Někdy ve větě chyba <b>není</b>. Zkontroluj každé slovo a teprve potom řekni, že je věta správně.'),
      ], [ex('ano / ne', 'Je věta „Přišli jsme včas.“ správně napsaná?', [['Zkontroluj slovo včas.', 'Píše se dohromady a s háčkem.'], ['Zkontroluj přísudek.', 'Jsme (mužský rod životný) → přišli.']], 'ano, je správně')]),
    ],
    bank: [
      mc('Najdi chybu: <b>Nevim, kde jsou klíče.</b>', ['Nevím', 'Nevim', 'Věta je správně'], 'Nevím', L('Slovo <b>nevím</b> se píše s <b>í</b>.', 'Jde o sloveso vědět: já nevím.')),
      mc('Najdi chybu: <b>Přijel jsem vcas.</b>', ['včas', 'v čas', 'Věta je správně'], 'včas', L('Slovo <b>včas</b> má háček na <b>č</b>.', 'Správně: včas.')),
      mc('Najdi chybu: <b>Navštívili jsme vysoké tatry.</b>', ['Vysoké Tatry', 'vysoké Tatry', 'Věta je správně'], 'Vysoké Tatry', L('Je to vlastní název.', 'Obě slova píšeme velkým písmenem: <b>Vysoké Tatry</b>.')),
      mc('Najdi chybu: <b>Ulice byli prázdné.</b>', ['byly', 'byla', 'Věta je správně'], 'byly', L('Ulice jsou ženského rodu.', 'Množné číslo: <b>byly</b>.')),
      mc('Najdi chybu: <b>Hraji football.</b>', ['fotbal', 'futbal', 'Věta je správně'], 'fotbal', L('Přejatá slova píšeme podle češtiny.', 'Správně: <b>fotbal</b>.')),
      mc('Najdi chybu: <b>Koupil jsem nový hrnek a daný obraz.</b>', ['Věta je správně', 'Chyba je ve slově „daný“', 'Chyba je ve slově „nový“'], 'Věta je správně', L('Zkontroluj slovo po slovu.', 'Nový je tvrdé -ý, daný má jedno n. <b>Chyba tu není.</b>')),
    ],
  },
];
