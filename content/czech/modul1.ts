import { box, mem, p, trap, type CzLesson } from './types';
const IY = ['i', 'y'];
const iy = (q: string, c: 0 | 1, why: string) => ({ q, o: IY, c, why });

export const MODUL1: CzLesson[] = [
  {
    id: '1.1', name: 'i/y v kořenech',
    steps: [
      { title: 'Vyjmenovaná slova', heading: 'Vyjmenovaná slova: po b, l, m, p, s, v, z', examples: [], html: [
        p('Po písmenech <b>b, l, m, p, s, v, z</b> se i/y píše podle toho, jestli je slovo vyjmenované. Vyjmenovaná slova (a slova z nich odvozená) mají <b>y/ý</b>. Ostatní slova mají <b>i/í</b>.'),
        box('Vyjmenovaná slova (výběr)', ['<b>B:</b> být, bydlet, byt, nábytek, obyvatel, bylina, bystrý', '<b>L:</b> slyšet, mlýn, blýskat se, polykat, plynout, lysý, lyže', '<b>M:</b> my, mýt, myslit, mýlit se, hmyz, myš, hlemýžď', '<b>P:</b> pýcha, pytel, pysk, netopýr, slepýš, kopyto, klopýtat', '<b>S:</b> syn, sýr, sytý, syrový, sypat, usychat, sýkora', '<b>V:</b> vy, vysoký, výt, vydra, výr, žvýkat', '<b>Z:</b> brzy, jazyk, nazývat, ozývat se']),
        mem('Slova odvozená mají stejné písmeno: <b>mýt</b> → mýdlo, <b>být</b> → byl, <b>být</b> → byl, <b>slyšet</b> → slyšel. Když si nejsi jistý, hledej příbuzné slovo mezi vyjmenovanými.'),
      ].join('') },
      { title: 'Tvrdé a měkké', heading: 'Tvrdé a měkké souhlásky: i, nebo y?', examples: [{ typ: 'oprava chyb', q: 'Oprav chyby: <i>Obyvatelé měli v bytě mnoho nábytku a dobítek chovali na statku.</i>', z: '', s: [['Zkontroluj slova s b.', 'obyvatelé ✓, bytě ✓, nábytku ✓'], ['Slovo „dobytek“ je ze vyjmenovaného slova <b>být</b>.', 'dobítek → dobytek']], r: 'dobytek' }], html: [
        p('Po jiných souhláskách rozhoduje, jak se souhláska čte:'),
        box('Pravidlo', ['<b>tvrdé</b> (h, ch, k, r, d, t, n) → <b>y</b>: kyselý, chyba, ryba, dym, tyč, nyní', '<b>měkké</b> (ž, š, č, ř, c, j, ď, ť, ň) → <b>i</b>: život, šije, čistý, říct, cirkus', '<b>obojetné</b> (b, l, m, p, s, v, z) → podle vyjmenovaných slov']),
        trap('Slova <b>dým, tyč, nyní</b> se píšou s y, i když se v nich d, t, n čtou měkce. Po tvrdých souhláskách je y vždy.'),
      ].join('') },
    ],
    bank: [
      iy('b_dlet (bydlet)', 1, 'bydlet je vyjmenované slovo po B.'),
      iy('m_slit (myslit)', 1, 'myslit je vyjmenované slovo po M.'),
      iy('m_sto (místo)', 0, '„místo“ není vyjmenované slovo.'),
      iy('sl_šet (slyšet)', 1, 'slyšet je vyjmenované slovo po L.'),
      iy('s_dlo (sídlo)', 0, '„sídlo“ není vyjmenované slovo.'),
      iy('v_soký (vysoký)', 1, 'vysoký je vyjmenované slovo po V.'),
      iy('ž_vot (život)', 0, 'Po měkkém ž je vždy i.'),
      iy('ch_ba (chyba)', 1, 'Po tvrdém ch je vždy y.'),
      iy('č_slo (číslo)', 0, 'Po měkkém č je vždy i.'),
      iy('r_ba (ryba)', 1, 'Po tvrdém r je vždy y.'),
      iy('pl_nout (plynout)', 1, 'plynout je vyjmenované slovo po L.'),
      iy('n_ní (nyní)', 1, 'Po tvrdém n je y.'),
    ],
  },
  {
    id: '1.2', name: 'i/y v koncovkách',
    steps: [
      { title: 'Minulé příčestí', heading: 'Přísudek v minulém čase: -li, nebo -ly?', examples: [], html: [
        p('V minulém čase záleží na podmětu v množném čísle:'),
        box('Pravidlo', ['<b>mužský životný</b> (chlapci, muži, psi) → <b>-li</b>: chlapci šli', 'ostatní rody → <b>-ly</b>: ženy šly, stromy rostly, auta jela (střední rod: -la)']),
        mem('Zeptej se: <b>kdo?</b> (osoba nebo zvíře, rod mužský) → <b>i</b>. Všechno ostatní → <b>y</b>.'),
      ].join('') },
      { title: 'Podstatná jména', heading: 'Podstatná jména: -i, nebo -y?', examples: [{ typ: 'doplň i/y', q: 'Doplň: <i>Kamarád_ přišl_ včas, ale stromy v zahradě nerostl_ .</i>', z: '', s: [['Kamarádi jsou mužský životný rod.', 'Kamarádi přišli'], ['Stromy jsou mužský neživotný.', 'stromy nerostly']], r: 'Kamarádi přišli, stromy nerostly' }], html: [
        p('Podstatná jména mužského rodu v množném čísle:'),
        box('Pravidlo', ['<b>životná</b> (osoby, zvířata): kluci, páni, psi → <b>-i</b>', '<b>neživotná</b> (věci): hrady, stoly, stromy → <b>-y</b>']),
        trap('Slova se stejným vzorem můžou mít jiný konec podle toho, jestli jde o živé bytosti. <b>Psi štěkali, stromy šuměly.</b>'),
      ].join('') },
    ],
    bank: [
      { q: 'Chlapci šl_ do školy.', o: ['-i', '-y'], c: 0, why: 'Chlapci jsou mužský životný rod → šli.' },
      { q: 'Dívky šl_ domů.', o: ['-i', '-y'], c: 1, why: 'Dívky jsou ženský rod → šly.' },
      { q: 'Stromy v lese byl_ vysoké.', o: ['-i', '-y'], c: 1, why: 'Stromy jsou mužský neživotný rod → byly.' },
      { q: 'Kamarádi přišl_ pozdě.', o: ['-i', '-y'], c: 0, why: 'Kamarádi jsou mužský životný rod → přišli.' },
      { q: 'Psi štěkal_ celou noc.', o: ['-i', '-y'], c: 0, why: 'Psi jsou zvířata, mužský životný rod → štěkali.' },
      { q: 'Hrady stál_ na kopcích.', o: ['-i', '-y'], c: 1, why: 'Hrady jsou neživotné → stály.' },
      { q: 'Žáci psal_ test.', o: ['-i', '-y'], c: 0, why: 'Žáci jsou mužský životný rod → psali.' },
      { q: 'Okna byl_ otevřená.', o: ['-a', '-y'], c: 0, why: 'Okna jsou střední rod → byla.' },
      { q: 'Stoly byl_ prázdné.', o: ['-i', '-y'], c: 1, why: 'Stoly jsou neživotné → byly.' },
      { q: 'Pán_ čekal_ na nádraží.', o: ['pání, čekali', 'páni, čekali', 'páni, čekaly'], c: 1, why: 'Páni jsou mužský životný rod: páni čekali.' },
    ],
  },
  {
    id: '1.3', name: 'Shoda přísudku s podmětem',
    steps: [
      { title: 'Podmět a přísudek', heading: 'Přísudek se řídí podmětem', examples: [], html: [
        p('Podmět najdeš otázkou <b>kdo, co</b> + přísudek. Přísudek se s ním shoduje v <b>čísle</b> a v <b>rodě</b>.'),
        box('Příklady', ['Děti hrály fotbal.', 'Žáci psali test.', 'Auta zastavila.']),
        trap('Podmět může být daleko od přísudku: <i>Kluci, kteří přišli pozdě, <b>dostali</b> poznámku.</i> Přísudek patří ke slovu <b>kluci</b>, ne ke „kteří“.'),
      ].join('') },
      { title: 'Víc podmětů', heading: 'Víc podmětů a nepřesná čísla', examples: [{ typ: 'doplň koncovku', q: 'Doplň: <i>Otec a matka přišl_ . Matka a sestra přišl_ .</i>', z: '', s: [['V první větě je mužský životný rod.', 'otec a matka → přišli'], ['V druhé větě jsou jen ženské rody.', 'matka a sestra → přišly']], r: 'přišli, přišly' }], html: [
        p('Když jsou podměty víc a mají různý rod, <b>vyhrává mužský životný</b>:'),
        box('Pravidlo', ['otec a matka přišli', 'matka a sestra přišly', 'žena a dítě přišly', 'pes a kočka utekli']),
        p('Se slovy <b>několik, mnoho, málo, pět…</b> je přísudek ve středním rodě jednotného čísla: <b>Několik žáků zůstalo.</b> <b>Mnoho lidí přišlo.</b>'),
      ].join('') },
    ],
    bank: [
      { q: 'Otec a matka přišl_ .', o: ['-i', '-y'], c: 0, why: 'Mužský životný rod vyhrává → přišli.' },
      { q: 'Matka a sestra přišl_ .', o: ['-i', '-y'], c: 1, why: 'Jen ženské rody → přišly.' },
      { q: 'Několik žáků zůstal_ po škole.', o: ['-i', '-y', '-o'], c: 2, why: 'S číslovkou „několik“ je přísudek ve středním rodě: zůstalo.' },
      { q: 'Žena a dítě odešl_ .', o: ['-i', '-y'], c: 1, why: 'Žena (ž.) a dítě (stř.) nejsou mužský životný rod → odešly.' },
      { q: 'Kluci a holky tam byl_ .', o: ['-i', '-y'], c: 0, why: 'Ve skupině jsou kluci → byli.' },
      { q: 'Strom a keř rostl_ u cesty.', o: ['-i', '-y'], c: 1, why: 'Strom a keř jsou mužský neživotný rod → rostly.' },
      { q: 'Pes a kočka utekl_ .', o: ['-i', '-y'], c: 0, why: 'Pes je mužský životný rod → utekli.' },
      { q: 'Mnoho lidí přišl_ .', o: ['-i', '-y', '-o'], c: 2, why: 'S „mnoho“ je přísudek ve středním rodě: přišlo.' },
      { q: 'Žáci, kteří přišli pozdě, dostal_ poznámku.', o: ['-i', '-y'], c: 0, why: 'Podmět je „žáci“ (mužský životný) → dostali.' },
    ],
  },
  {
    id: '1.4', name: 's-/z-/vz-',
    steps: [
      { title: 'Předpony', heading: 'Předpony s-, z-, vz-', examples: [{ typ: 'doplň s/z/vz', q: 'Doplň: <i>_pomínka na dovolenou, _balit kufr, _hubnout o pět kilo.</i>', z: '', s: [['Vzpomínka patří k „vzpomenout“.', 'vzpomínka'], ['Sbalit = dát dohromady.', 'sbalit'], ['Zhubnout = změna stavu.', 'zhubnout']], r: 'vzpomínka, sbalit, zhubnout' }], html: [
        p('Předpona se píše podle <b>významu</b>, ne podle výslovnosti.'),
        box('Pravidlo', ['<b>s-</b> = spolu, dolů, dohromady: sbalit, sdělit, sjet, svázat, sbírka', '<b>z-</b> = změna, dokončení: zhubnout, zmizet, zkusit, zjistit, zvětšit', '<b>vz-</b> = nahoru, vzhůru: vzlétnout, vzbudit, vzpomínka, vzdělání, vzrušit']),
        mem('V předponě <b>vz-</b> je „vzhůru, nahoru“. Hledej to slovo a je to jasné: vzlétnout, vzbudit se.'),
      ].join('') },
    ],
    bank: [
      { q: '_dělit (informovat)', o: ['s', 'z', 'vz'], c: 0, why: 'sdělit = dát vědět, předpona s-.' },
      { q: '_pomínka', o: ['s', 'z', 'vz'], c: 2, why: 'vzpomínka ze slova vzpomenout.' },
      { q: '_hubnout', o: ['s', 'z', 'vz'], c: 1, why: 'zhubnout = změna stavu, z-.' },
      { q: '_balit kufr', o: ['s', 'z', 'vz'], c: 0, why: 'sbalit = dát dohromady.' },
      { q: '_kusit', o: ['s', 'z', 'vz'], c: 1, why: 'zkusit, předpona z-.' },
      { q: '_letět vzhůru', o: ['s', 'z', 'vz'], c: 2, why: 'vzlétnout = letět nahoru.' },
      { q: '_jednotit (spojit)', o: ['s', 'z', 'vz'], c: 0, why: 'sjednotit = spojit.' },
      { q: '_mizet', o: ['s', 'z', 'vz'], c: 1, why: 'zmizet, z-.' },
      { q: '_většit', o: ['s', 'z', 'vz'], c: 1, why: 'zvětšit, z-.' },
      { q: '_budit se', o: ['s', 'z', 'vz'], c: 2, why: 'vzbudit se (vstát nahoru).' },
      { q: '_dělání', o: ['s', 'z', 'vz'], c: 2, why: 'vzdělání, předpona vz-.' },
      { q: '_bírka známek', o: ['s', 'z', 'vz'], c: 0, why: 'sbírka = sbírat dohromady.' },
    ],
  },
  {
    id: '1.5', name: 'Skupiny hlásek (bě/bje, mě/mně, nn)',
    steps: [
      { title: 'mě, mně', heading: 'Mě, nebo mně?', examples: [], html: [
        p('Zájmeno <b>já</b> má dvě podoby:'),
        box('Pravidlo', ['<b>mě</b> (4. pád koho, co; 2. pád): vidí <b>mě</b>, bez <b>mě</b>, zeptej se <b>mě</b>', '<b>mně</b> (3. a 6. pád komu, o kom): dej to <b>mně</b>, pomoz <b>mně</b>, řekl to <b>mně</b>']),
        mem('Zkus větu s „tobě“: <b>Pomoz tobě</b> → mně. <b>Vidí tebe</b> → mě.'),
      ].join('') },
      { title: 'nn', heading: 'Kdy se píše nn', examples: [{ typ: 'doplň n/nn', q: 'Doplň: <i>de_í chleba, hlav_í město, kame_ý most.</i>', z: '', s: [['den + ní → stejné n se potkají.', 'denní'], ['hlava → hlav + ní, jedno n.', 'hlavní'], ['kámen + ný.', 'kamenný']], r: 'denní, hlavní, kamenný' }], html: [
        p('Dvě <b>nn</b> se píšou, když <b>kmen končí na n</b> a přidá se přípona <b>-ní</b> nebo <b>-ný</b>:'),
        box('Příklady', ['den + ní → <b>den</b>ní', 'ráno → ran + ní → <b>ran</b>ní', 'kámen + ný → <b>kamen</b>ný', 'víno → vin + ný → <b>vin</b>ný']),
        trap('Slova, jejichž kmen na n nekončí, mají jedno n: <b>hlavní</b> (hlava), <b>dnešní</b> (dnes), <b>podzimní</b> (podzim).'),
      ].join('') },
    ],
    bank: [
      { q: 'Vidím _ v zrcadle.', o: ['mě', 'mně'], c: 0, why: 'Vidím koho? → mě.' },
      { q: 'Dej to _ .', o: ['mě', 'mně'], c: 1, why: 'Dej komu? → mně.' },
      { q: 'Bez _ to nejde.', o: ['mě', 'mně'], c: 0, why: 'Bez koho? → mě.' },
      { q: 'Pomoz _ s úkolem.', o: ['mě', 'mně'], c: 1, why: 'Pomoz komu? → mně.' },
      { q: 'Zeptej se _ .', o: ['mě', 'mně'], c: 0, why: 'Ptát se koho? → mě.' },
      { q: 'Řekl to _ .', o: ['mě', 'mně'], c: 1, why: 'Řekl komu? → mně.' },
      { q: 'de_í (denní)', o: ['n', 'nn'], c: 1, why: 'den + ní → nn.' },
      { q: 'hlav_í město', o: ['n', 'nn'], c: 0, why: 'hlava + ní → kmen na n nekončí.' },
      { q: 'kame_ý most', o: ['n', 'nn'], c: 1, why: 'kámen + ný → nn.' },
      { q: 'ra_í (ranní)', o: ['n', 'nn'], c: 1, why: 'ráno → ran + ní → nn.' },
      { q: 'podzim_í', o: ['n', 'nn'], c: 0, why: 'podzim + ní, kmen končí na m.' },
    ],
  },
  {
    id: '1.6', name: 'Velká písmena, dohromady a zvlášť',
    steps: [
      { title: 'Velká písmena', heading: 'Velká písmena', examples: [], html: [
        p('Velké písmeno mají <b>vlastní jména</b> a jména obyvatel. Přídavná jména z nich odvozená mají malé.'),
        box('Pravidlo', ['<b>velké:</b> Praha, Česko, Evropa, Vánoce, Velikonoce, Čech, Moravan, Karlův most', '<b>malé:</b> pražský, český, evropský, leden, pondělí, čeština, česky']),
        mem('Obyvatel (Čech, Moravan) → velké. Jazyk (čeština) a národnost přídavným jménem (český) → malé. Přivlastňovací koncovky <b>-ův, -in</b> → velké: <b>Karlův most</b>, <b>Boženin</b>.'),
      ].join('') },
      { title: 'Dohromady a zvlášť', heading: 'Dohromady, nebo zvlášť?', examples: [{ typ: 'zápis', q: 'Vyber správně: <i>Přišel, aby pomohl. / Přišel, a by pomohl.</i>', z: '', s: [['„aby“ je spojka, píše se dohromady.', 'aby pomohl']], r: 'aby' }], html: [
        p('Několik pravidel, která se často zkouší:'),
        box('Dohromady', ['spojky: <b>aby, protože, kdyby, jestliže</b>', 'nejvyšší stupeň: <b>nejlepší, nejrychleji</b>', 'příslovce: <b>naposledy, vzhůru</b>']),
        box('Zvlášť', ['<b>na shledanou</b>', 'předložka a podstatné jméno: <b>k večeru, na stole</b>']),
      ].join('') },
    ],
    bank: [
      { q: 'Obyvatel Čech se jmenuje ...', o: ['čech', 'Čech'], c: 1, why: 'Obyvatel má velké písmeno: Čech.' },
      { q: 'Přídavné jméno od Praha je ...', o: ['pražský', 'Pražský'], c: 0, why: 'Přídavná jména na -ský píšeme malým písmenem.' },
      { q: 'Slavný most v Praze je ...', o: ['karlův most', 'Karlův most'], c: 1, why: 'Přivlastňovací přídavné jméno z osobního jména má velké písmeno.' },
      { q: 'Jazyk, kterým mluvíme, je ...', o: ['čeština', 'Čeština'], c: 0, why: 'Názvy jazyků píšeme malým písmenem.' },
      { q: 'První měsíc v roce je ...', o: ['leden', 'Leden'], c: 0, why: 'Měsíce a dny píšeme malým písmenem.' },
      { q: 'Svátky na konci prosince jsou ...', o: ['vánoce', 'Vánoce'], c: 1, why: 'Názvy svátků mají velké písmeno: Vánoce.' },
      { q: 'Která věta je správně?', o: ['Přišel, a by pomohl.', 'Přišel, aby pomohl.'], c: 1, why: 'Spojka „aby“ se píše dohromady.' },
      { q: 'Který zápis je správně?', o: ['pro tože', 'protože'], c: 1, why: 'Spojka „protože“ se píše dohromady.' },
      { q: 'Který zápis je správně?', o: ['nej lepší', 'nejlepší'], c: 1, why: 'Nejvyšší stupeň se píše dohromady.' },
    ],
  },
  {
    id: '1.7', name: 'Oprav 4 chyby',
    steps: [
      { title: 'Postup', heading: 'Jak najít chyby v textu', examples: [{ typ: 'oprava chyb', q: 'Oprav chyby: <i>Kluci šly do mlýna a slyšeli tam hlučné stroje.</i>', z: '', s: [['Kluci jsou mužský životný rod.', 'šly → šli'], ['Mlýn je vyjmenované slovo.', 'mlýna ✓'], ['Slyšeli ✓', 'další chyba není']], r: 'šli' }], html: [
        p('V úloze typu „oprav 4 chyby“ jsou ve větách 4 chyby z pravidel, která už znáš. Postup:'),
        box('Postup', ['1. Přečti si celou větu po slovech.', '2. Zastav se u slov s <b>i/y</b>, <b>s/z</b>, <b>mě/mně</b>, <b>nn</b>.', '3. U přísudků hledej podmět a zkontroluj rod.', '4. Zkontroluj velká písmena.']),
        mem('Chyby jsou skoro vždy v pravidlech z lekcí 1.1–1.6. Hledej jejich typické pasti.'),
      ].join('') },
    ],
    bank: [
      { q: 'Která věta je napsána správně?', o: ['Kluci šly do mlýna.', 'Kluci šli do mlýna.', 'Kluci šli do mlína.'], c: 1, why: 'Kluci jsou mužský životný rod (šli); mlýn je vyjmenované slovo.' },
      { q: 'Která věta je napsána správně?', o: ['Dej to mě.', 'Dej to mně.', 'Dej to mne a vidí mně.'], c: 1, why: 'Dej komu? → mně.' },
      { q: 'Která věta je napsána správně?', o: ['Stromy v zahradě rostli.', 'Stromy v zahradě rostly.', 'Stromi v zahradě rostly.'], c: 1, why: 'Stromy (neživotný rod) → rostly.' },
      { q: 'Která věta je napsána správně?', o: ['Zhubl o pět kilo a sbalil kufr.', 'Zhubl o pět kilo a zbalil kufr.', 'Shubl o pět kilo a zbalil kufr.'], c: 0, why: 'zhubnout (z-), sbalit (s-).' },
      { q: 'Která věta je napsána správně?', o: ['Ve Praze je Karlův most.', 'V Praze je karlův most.', 'V Praze je Karlův most.'], c: 2, why: 'V Praze (správný pád) a Karlův (velké K).' },
      { q: 'Která věta je napsána správně?', o: ['Denní chléb je hlavní.', 'Dení chléb je hlavní.', 'Denní chléb je hlavnní.'], c: 0, why: 'denní (nn), hlavní (n).' },
      { q: 'Která věta je napsána správně?', o: ['Přišel, protože pomohl.', 'Přišel, pro tože pomohl.', 'Přišel, aby pomohl, a by se nezlobil.'], c: 0, why: 'Spojky se píšou dohromady a v první možnosti je věta bez chyby.' },
    ],
  },
];
