import { box, mem, p, sub, trap, type CzLesson } from './types';
import { bq, card, ex, L, mc, step } from './build';

const VLAK = bq(L('Nad lesem se zvedá mrak,', 'v dálce houká první vlak.', 'Z komína se kouří dým,', 'dětem je tu dobře s ním.'));
const DESTE = bq(L('Venku pořád prší, prší,', 'nikdo ke mně nepospíší.', 'Chybí mi tvůj milý hlas,', 'tak pomalu plyne čas.'));

export const M5: CzLesson[] = [
  // ───────────────────────── 5.1 ─────────────────────────
  {
    id: '5.1', name: 'Verš, sloka, rým',
    steps: [
      step('Co je verš, sloka a rým', 'Tři základní slova o básni', [
        p('Báseň se skládá z <b>veršů</b>. Verš je <b>jeden řádek</b> básně. Několik veršů pohromadě tvoří <b>sloku</b>, což je něco jako odstavec. Sloky bývají od sebe oddělené mezerou.'),
        VLAK,
        p('Tahle báseň má <b>čtyři verše</b> a jednu sloku.'),
        box('Rým', [
          '<b>Rým</b> je zvuková shoda na <b>konci</b> veršů: <i>mrak – vlak</i>, <i>dým – ním</i>.',
          'Poznáš ho <b>uchem</b>, ne podle toho, jak se slova píšou: <i>les – ples</i>, <i>kámen – plamen</i>.',
        ]),
        mem(L('1. Verš = řádek. 2. Sloka = skupina veršů. 3. Rým = stejný zvuk na konci veršů.')),
      ], [
        ex('verš a sloka', 'Kolik veršů a kolik slok má báseň o vlaku výše?', [['Spočítej řádky a mezery.', '4 řádky = 4 verše, mezery nejsou, tedy 1 sloka.']], '4 verše, 1 sloka'),
      ]),
      step('Rýmové schéma', 'Jak se verše rýmují', [
        p('Rýmové schéma ukazují <b>písmena</b>. Verše, které se rýmují, dostanou stejné písmeno. Napiš si pod sebe <b>poslední slova veršů</b> a uvidíš to hned.'),
        box('Čtyři schémata', [
          '<b>sdružený rým (aabb)</b>: mrak, vlak, dým, ním',
          '<b>střídavý rým (abab)</b>: les, voda, ples, svoboda',
          '<b>obkročný rým (abba)</b>: den, zima, klima, sen',
          '<b>přerývaný rým (abcb)</b>: ráno, hrad, vlak, sad (rýmuje se jen 2. a 4. verš)',
        ]),
        trap('Rýmují se jen konce. Slova ve <b>středu</b> verše nebo na <b>začátku</b> se nepočítají.'),
      ], [
        ex('rýmové schéma', 'Urči rýmové schéma: <i>les, voda, ples, svoboda</i>.', [['Dej stejné písmeno stejně znějícím koncům.', 'les = a, voda = b, ples = a, svoboda = b → abab.']], 'střídavý rým (abab)'),
      ]),
    ],
    bank: [
      mc('Co je <b>verš</b>?', ['jeden řádek básně', 'celá báseň', 'skupina řádků', 'zvuková shoda'], 'jeden řádek básně', L('Verš je řádek.', 'Skupina veršů je sloka.')),
      mc('Jak se nazývá skupina veršů oddělená mezerou?', ['sloka', 'rým', 'verš', 'sloh'], 'sloka', L('Sloka je jako odstavec básně.', 'Rým je zvuk na konci.')),
      mc('Co je <b>rým</b>?', ['stejný zvuk na konci veršů', 'stejný začátek slov', 'počet slabik', 'počet slok'], 'stejný zvuk na konci veršů', L('Rým je zvuková shoda.', 'Je na konci, ne na začátku.')),
      mc('Které dvojice slov se rýmují?', ['les – ples', 'les – dům', 'ples – hrát', 'den – nic'], 'les – ples', L('Konec je stejný: -es.', 'Ostatní se nerýmují.')),
      mc('Urči rýmové schéma: <i>mrak, vlak, dým, ním</i>.', ['aabb', 'abab', 'abba', 'abcb'], 'aabb', L('Rýmují se hned po sobě dvojice.', 'Je to sdružený rým.')),
      mc('Urči rýmové schéma: <i>les, voda, ples, svoboda</i>.', ['abab', 'aabb', 'abba', 'abcb'], 'abab', L('První se rýmuje se třetím, druhý se čtvrtým.', 'Střídavý rým.')),
      mc('Urči rýmové schéma: <i>den, zima, klima, sen</i>.', ['abba', 'aabb', 'abab', 'abcb'], 'abba', L('První s posledním, druhý se třetím.', 'Obkročný rým.')),
      mc('Urči rýmové schéma: <i>ráno, hrad, vlak, sad</i>.', ['abcb', 'aabb', 'abab', 'abba'], 'abcb', L('Rýmuje se jen druhý se čtvrtým.', 'Přerývaný rým.')),
    ],
    cards: [
      card('Verš', 'jeden řádek básně', 'Nad lesem se zvedá mrak.'),
      card('Sloka', 'skupina veršů, jako odstavec', 'Báseň může mít víc slok.'),
      card('Rým', 'stejný zvuk na konci veršů', 'Mrak – vlak.'),
      card('Sdružený rým', 'aabb', 'mrak, vlak, dým, ním'),
      card('Střídavý rým', 'abab', 'les, voda, ples, svoboda'),
      card('Obkročný rým', 'abba', 'den, zima, klima, sen'),
      card('Přerývaný rým', 'abcb', 'Rýmuje se jen 2. a 4. verš.'),
    ],
  },

  // ───────────────────────── 5.2 ─────────────────────────
  {
    id: '5.2', name: 'Básnické figury a tropy',
    steps: [
      step('Pět básnických prostředků', 'Jak básník říká věci jinak', [
        p('Básníci i spisovatelé používají <b>obrazná vyjádření</b>, aby text zněl živěji. Pro přijímačky stačí znát těchto pět:'),
        box('Pět nejčastějších', [
          '<b>přirovnání</b> má slovo <b>jako</b> (jak, než): <i>Je bystrý jako liška.</i>',
          '<b>metafora</b> pojmenuje věc jinak, bez „jako“: <i>Lampa je zlatý míč nad ulicí.</i>',
          '<b>personifikace</b> dává věcem nebo zvířatům lidské vlastnosti: <i>Vítr zpívá. Les šeptá.</i>',
          '<b>kontrast</b> staví vedle sebe protiklady: <i>Den byl světlý, noc černá.</i>',
          '<b>nadsázka</b> něco přehání: <i>Čekal jsem celou věčnost.</i>',
        ]),
        mem(L('1. Je tam <b>jako</b>? → přirovnání.', '2. Dělá věc, co umí jen člověk? → personifikace.', '3. Jedna věc je nazvaná jinou, bez „jako“? → metafora.')),
      ], [
        ex('poznej prostředek', 'Co je <i>Vítr šeptá do listí</i>?', [['Umí vítr šeptat?', 'Ne, šeptá jen člověk. Je to personifikace.']], 'personifikace'),
      ]),
      step('Metafora a přirovnání', 'Dvě podobné, ale jiné věci', [
        p('Obojí srovnává dvě věci. Rozdíl je jen v tom, že <b>přirovnání</b> to řekne <b>otevřeně</b> (s „jako“) a <b>metafora</b> to řekne <b>přímo</b>.'),
        box('Stejná myšlenka dvakrát', ['Je rychlý <b>jako</b> blesk. (přirovnání)', 'Je to blesk! (metafora)']),
        trap('Kde je „jako“, je přirovnání. Jinak se zeptej, jestli věta něco <b>nazývá jinak</b>, než to doslova je. Pak je to metafora.'),
      ], [
        ex('rozlišit', 'Co je <i>Zlatý déšť listí pokryl chodník</i>?', [['Je tam „jako“?', 'Ne. Listí je nazváno zlatý déšť, není to doslova déšť.']], 'metafora'),
      ]),
    ],
    bank: [
      mc('Co je <i>Je bystrý jako liška</i>?', ['přirovnání', 'metafora', 'personifikace', 'kontrast'], 'přirovnání', L('Je tam slovo jako.', 'Je to přirovnání.')),
      mc('Co je <i>Vítr zpívá</i>?', ['personifikace', 'přirovnání', 'kontrast', 'nadsázka'], 'personifikace', L('Zpívat umí člověk.', 'Vítr dostal lidskou schopnost.')),
      mc('Co je <i>Čekal jsem celou věčnost</i>?', ['nadsázka', 'metafora', 'přirovnání', 'kontrast'], 'nadsázka', L('Věčnost je přehnaná.', 'Je to nadsázka.')),
      mc('Co je <i>Den byl světlý, noc černá</i>?', ['kontrast', 'přirovnání', 'metafora', 'personifikace'], 'kontrast', L('Světlý a černý jsou protiklady.', 'Je to kontrast.')),
      mc('Co je <i>Je to blesk!</i> o rychlém běžci?', ['metafora', 'přirovnání', 'kontrast', 'nadsázka'], 'metafora', L('Není tam jako.', 'Běžec je nazván bleskem.')),
      mc('Ve které větě je <b>přirovnání</b>?', ['Byl silný jako medvěd.', 'Slunce se usmívá.', 'Čekám věčnost.', 'Jsou tu noc a den.'], 'Byl silný jako medvěd.', L('Jen v první větě je jako.', 'Je to přirovnání.')),
      mc('Ve které větě je <b>personifikace</b>?', ['Hodiny tiše vyprávěly o minulosti.', 'Byl rychlý jako střela.', 'Je tu zima a teplo zároveň.', 'Čekal jsem věčnost.'], 'Hodiny tiše vyprávěly o minulosti.', L('Hodiny umí jen tikat.', 'Vyprávět umí člověk.')),
      mc('Ve které větě je <b>metafora</b>?', ['Louka byla zelený koberec.', 'Louka byla zelená jako koberec.', 'Louka byla velká.', 'Louka čekala na jaro.'], 'Louka byla zelený koberec.', L('Bez slova jako, přímé pojmenování.', 'V druhé větě je přirovnání.')),
    ],
    cards: [
      card('Přirovnání', 'srovnání se slovem jako', 'Bystrý jako liška.'),
      card('Metafora', 'přímé pojmenování bez jako', 'Zlatý déšť listí.'),
      card('Personifikace', 'věc má lidské vlastnosti', 'Vítr zpívá.'),
      card('Kontrast', 'protiklady vedle sebe', 'Světlý den, černá noc.'),
      card('Nadsázka', 'přehánění', 'Čekal jsem celou věčnost.'),
      card('Jak poznáš přirovnání?', 'Je tam jako, jak nebo než', 'Silný jako medvěd.'),
    ],
  },

  // ───────────────────────── 5.3 ─────────────────────────
  {
    id: '5.3', name: 'Literární druhy a žánry',
    steps: [
      step('Tři literární druhy', 'Lyrika, epika, drama', [
        p('Literatura se dělí na tři <b>druhy</b>. Poznáš je podle toho, <b>co text dělá</b>.'),
        box('Tři druhy', [
          '<b>Lyrika</b> vyjadřuje <b>city a nálady</b>. Bývá to báseň nebo píseň.',
          '<b>Epika</b> <b>vypráví příběh</b>. Má vypravěče a postavy: pohádka, povídka, román.',
          '<b>Drama</b> je text pro <b>divadlo</b>. Postavy spolu mluví v dialozích.',
        ]),
      ], []),
      step('Nejčastější žánry', 'Jak poznáš pohádku, bajku nebo pověst', [
        box('Epika (příběhy)', [
          '<b>pohádka</b>: kouzla, dobro vítězí, začíná třeba <i>Byl jednou jeden král…</i>',
          '<b>bajka</b>: zvířata jednají jako lidé, na konci je poučení',
          '<b>pověst</b>: vypráví o místě nebo o slavné postavě, prý se to stalo',
          '<b>legenda</b>: příběh o životě světce',
          '<b>báje</b>: příběh o bozích a hrdinech, třeba z řecké mytologie',
          '<b>anekdota</b>: krátká příhoda s pointou',
          '<b>povídka</b> je krátký příběh o lidech, <b>román</b> je dlouhý příběh',
        ]),
        box('Lyrika a drama', [
          '<b>báseň, píseň, říkanka, rozpočítadlo, hádanka</b> patří k lyrice',
          '<b>komedie</b> (veselá hra) a <b>tragédie</b> (smutná hra) patří k dramatu',
          '<b>balada</b> je básnický příběh, většinou tajemný nebo smutný (spojuje lyriku a epiku)',
        ]),
      ], [
        ex('žánr', 'Lišák šeptal vráně: „Jak krásně zpíváš!“ Vrána otevřela zobák a sýr spadl. Na konci stála rada: nevěř lichotkám. Jaký je to žánr?', [['Kdo tu jedná?', 'Zvířata, která mluví a jednají jako lidé. A je tam poučení.']], 'bajka'),
      ]),
      step('Umělecký a neumělecký text', 'Příběh, nebo informace?', [
        p('<b>Umělecký text</b> je vymyšlený nebo básnický a má působit na city: pohádka, báseň, povídka.'),
        p('<b>Neumělecký text</b> má hlavně <b>informovat</b> nebo poradit: zpráva, návod, encyklopedie, slovník, reklama.'),
        mem(L('Zeptej se: <b>Má mě text pobavit a rozcítit, nebo mi něco sdělit?</b>')),
      ], [
        ex('typ textu', 'Je „Recept na pečení bábovky: 3 vejce, 200 g mouky…“ umělecký, nebo neumělecký text?', [['Co má text za účel?', 'Poradit, jak něco udělat.']], 'neumělecký'),
      ]),
    ],
    bank: [
      mc('Který literární druh <b>vypráví příběh</b>?', ['epika', 'lyrika', 'drama', 'reklama'], 'epika', L('Epika vypráví příběh.', 'Lyrika vyjadřuje city.')),
      mc('Který literární druh je určen pro <b>divadlo</b>?', ['drama', 'lyrika', 'epika', 'báje'], 'drama', L('Drama se hraje.', 'Postavy mluví v dialozích.')),
      mc('Který žánr vypráví o zvířatech, která jednají jako lidé, a končí poučením?', ['bajka', 'báseň', 'komedie', 'legenda'], 'bajka', L('Zvířata plus poučení = bajka.', 'Pohádka by měla kouzla.')),
      mc('Který text je <b>neumělecký</b>?', ['návod k použití', 'pohádka', 'báseň', 'povídka'], 'návod k použití', L('Návod informuje.', 'Ostatní jsou umělecké.')),
      mc('Jaký žánr je <i>Byl jednou jeden král a ten měl tři dcery…</i>?', ['pohádka', 'bajka', 'legenda', 'komedie'], 'pohádka', L('Tak začínají pohádky.', 'Nejde o zvířata s poučením.')),
      mc('Který žánr patří k <b>lyrice</b>?', ['báseň', 'román', 'komedie', 'pověst'], 'báseň', L('Báseň vyjadřuje city.', 'Román a pověst jsou epika.')),
      mc('Který žánr vypráví o hradu, o jeho založení a o zakladateli, a prý se to stalo?', ['pověst', 'báseň', 'komedie', 'rozpočítadlo'], 'pověst', L('Pověst se váže k místu.', 'Má historické jádro.')),
      mc('Který žánr je krátká příhoda zakončená pointou?', ['anekdota', 'román', 'komedie', 'báje'], 'anekdota', L('Anekdota končí pointou.', 'Román je dlouhý.')),
    ],
    cards: [
      card('Lyrika', 'city a nálady, báseň', 'Vyjadřuje, co člověk cítí.'),
      card('Epika', 'příběh s vypravěčem', 'Pohádka, povídka, román.'),
      card('Drama', 'text pro divadlo', 'Postavy mluví v dialozích.'),
      card('Bajka', 'zvířata jednají jako lidé, poučení', 'Liška a vrána.'),
      card('Pověst', 'příběh o místě nebo osobě', 'Prý se to stalo.'),
      card('Pohádka', 'kouzla, dobro vítězí', 'Byl jednou jeden král.'),
      card('Umělecký × neumělecký text', 'umělecký působí na city, neumělecký informuje', 'Báseň × návod.'),
    ],
  },

  // ───────────────────────── 5.4 ─────────────────────────
  {
    id: '5.4', name: 'Porozumění básni, vypravěč a postavy',
    steps: [
      step('O čem báseň je', 'Téma a nálada básně', [
        p('Když čteš báseň, ptej se dvakrát: <b>O čem je?</b> (to je <b>téma</b>) a <b>Jak se u toho cítím?</b> (to je <b>nálada</b>).'),
        DESTE,
        box('Rozbor básně', [
          '<b>Téma</b>: samota a stesk po někom.',
          '<b>Nálada</b>: smutná. Napovídá <i>pořád prší</i>, <i>nikdo ke mně nepospíší</i>, <i>chybí mi tvůj hlas</i>.',
        ]),
        mem(L('Nálada se skrývá ve slovech. Hledej slova o <b>počasí, barvách a pocitech</b>.')),
      ], [
        ex('nálada', 'Jaká je nálada básně o vlaku (<i>Nad lesem se zvedá mrak…, dětem je tu dobře s ním</i>)?', [['Které verše o tom vypovídají?', 'Poslední verš říká, že je dětem dobře. Nálada je klidná a příjemná.']], 'klidná, příjemná'),
      ]),
      step('Kdo mluví a kdo vypráví', 'Vypravěč a lyrický subjekt', [
        p('V básni mluví <b>lyrický subjekt</b>, tedy ten, kdo o svých pocitech mluví. V příběhu vypráví <b>vypravěč</b>.'),
        box('Dva typy vypravěče', [
          '<b>v 1. osobě</b> (ich-forma): <i>Šel jsem po cestě.</i> Vypravěč je jedna z postav.',
          '<b>ve 3. osobě</b> (er-forma): <i>Tomáš šel po cestě.</i> Vypravěč příběh jen vypráví.',
        ]),
        p('Poznáš to podle <b>sloves</b>: <i>šel jsem, viděl jsem</i> = 1. osoba. <i>šel, viděl</i> = 3. osoba.'),
      ], [
        ex('vypravěč', 'Kdo vypráví: <i>Včera jsem se vracel ze školy a potkal jsem Petra.</i>?', [['Jaké sloveso je v textu?', 'Vracel jsem se, potkal jsem. To je 1. osoba.']], 'vypravěč v 1. osobě (jedna z postav)'),
      ]),
      step('Postavy', 'Jaká je postava podle toho, co dělá', [
        p('Povahu postavy poznáš z toho, <b>co dělá</b>, <b>co říká</b> a <b>co si myslí</b>. Slovo „hodný“ nemusí autor vůbec napsat.'),
        box('Příklad', [
          '<i>Tomáš vrátil nalezenou peněženku, i když ho nikdo neviděl.</i> → Tomáš je <b>čestný</b>.',
          '<i>Anna pomohla spolužákovi s úkolem, ačkoli sama spěchala.</i> → Anna je <b>ochotná</b>.',
        ]),
        trap('Nehodnoť podle toho, co o postavě říkají <b>jiní</b> (třeba že je lenoch), ale podle toho, co <b>dělá</b>.'),
      ], [
        ex('charakteristika', 'Jaký je Petr: <i>Petr se při hře pokaždé vrátil pro nejmenšího kamaráda, aby ho nikdo nepřehlédl.</i>?', [['Co Petr dělá?', 'Stará se o slabšího. Je ohleduplný.']], 'ohleduplný'),
      ]),
    ],
    bank: [
      mc('Jaká je nálada básně o dešti (<i>Venku pořád prší, prší, nikdo ke mně nepospíší.</i>)?', ['smutná', 'veselá', 'vzteklá', 'slavnostní'], 'smutná', L('Prší a nikdo nepřijde.', 'Nálada je smutná.')),
      mc('Jaké je téma básně o dešti?', ['samota a stesk', 'radost z léta', 'cesta vlakem', 'hádka'], 'samota a stesk', L('Chybí mi tvůj hlas.', 'Je to stesk po někom.')),
      mc('Který verš nejlíp vyjadřuje <b>smutek</b>?', ['Chybí mi tvůj milý hlas.', 'Z komína se kouří dým.', 'V dálce houká první vlak.', 'Dětem je tu dobře s ním.'], 'Chybí mi tvůj milý hlas.', L('Stesk po někom je smutek.', 'Ostatní verše jsou klidné.')),
      mc('Kdo vypráví: <i>Šel jsem po cestě a slyšel jsem ptáky.</i>?', ['vypravěč v 1. osobě', 'vypravěč ve 3. osobě', 'žádný vypravěč', 'dva vypravěči'], 'vypravěč v 1. osobě', L('Šel jsem, slyšel jsem = já.', 'Je to ich-forma.')),
      mc('Kdo vypráví: <i>Marie šla po cestě a poslouchala ptáky.</i>?', ['vypravěč ve 3. osobě', 'vypravěč v 1. osobě', 'sama Marie', 'nikdo'], 'vypravěč ve 3. osobě', L('Šla, poslouchala = ona.', 'Je to er-forma.')),
      mc('Jaký je Tomáš: <i>Tomáš vrátil nalezenou peněženku, i když ho nikdo neviděl.</i>?', ['čestný', 'lakomý', 'líný', 'zbabělý'], 'čestný', L('Vrátil cizí věc, i když to nikdo neviděl.', 'Je poctivý.')),
      mc('Co dělá <b>lyrický subjekt</b> v básni?', ['mluví o svých pocitech', 'vypráví dlouhý příběh', 'hraje roli v divadle', 'vysvětluje pravidla'], 'mluví o svých pocitech', L('Lyrický subjekt je ten, kdo mluví v básni.', 'Vypravěč je v příběhu.')),
      mc('Jak poznáš náladu básně?', ['ze slov o počasí, barvách a pocitech', 'z počtu veršů', 'z počtu slabik', 'z názvu nakladatele'], 'ze slov o počasí, barvách a pocitech', L('Slova nesou náladu.', 'Počet veršů nic neříká.')),
    ],
    cards: [
      card('Téma básně', 'o čem báseň je', 'Samota, stesk, radost.'),
      card('Nálada básně', 'jak na nás působí', 'Smutná, veselá, klidná.'),
      card('Lyrický subjekt', 'ten, kdo v básni mluví', 'Mluví o svých pocitech.'),
      card('Vypravěč v 1. osobě', 'je jednou z postav', 'Šel jsem po cestě.'),
      card('Vypravěč ve 3. osobě', 'jen vypráví', 'Tomáš šel po cestě.'),
      card('Jak poznáš povahu postavy?', 'z toho, co dělá, říká a myslí', 'Vrátil peněženku = čestný.'),
    ],
  },
];
