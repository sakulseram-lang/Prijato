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
      mc('Co je <b>verš</b>?', ['jeden řádek básně', 'celá báseň', 'skupina řádků', 'zvuková shoda'], 'jeden řádek básně', L('Verš je řádek.', 'Skupina veršů je sloka.'), 'L'),
      mc('Jak se nazývá skupina veršů oddělená mezerou?', ['sloka', 'rým', 'verš', 'sloh'], 'sloka', L('Sloka je jako odstavec básně.', 'Rým je zvuk na konci.'), 'L'),
      mc('Co je <b>rým</b>?', ['stejný zvuk na konci veršů', 'stejný začátek slov', 'počet slabik', 'počet slok'], 'stejný zvuk na konci veršů', L('Rým je zvuková shoda.', 'Je na konci, ne na začátku.'), 'L'),
      mc('Urči rýmové schéma: <i>mrak, vlak, dým, ním</i>.', ['aabb', 'abab', 'abba', 'abcb'], 'aabb', L('Rýmují se hned po sobě dvojice.', 'Je to sdružený rým.'), 'L'),
      mc('Urči rýmové schéma: <i>les, voda, ples, svoboda</i>.', ['abab', 'aabb', 'abba', 'abcb'], 'abab', L('První se rýmuje se třetím, druhý se čtvrtým.', 'Střídavý rým.'), 'S'),
      mc('Urči rýmové schéma: <i>den, zima, klima, sen</i>.', ['abba', 'aabb', 'abab', 'abcb'], 'abba', L('První s posledním, druhý se třetím.', 'Obkročný rým.'), 'S'),
      mc('Urči rýmové schéma: <i>ráno, hrad, vlak, sad</i>.', ['abcb', 'aabb', 'abab', 'abba'], 'abcb', L('Rýmuje se jen druhý se čtvrtým.', 'Přerývaný rým.'), 'S'),
      mc("Kolik slabik má verš <i>Vlk a srna v lese spí</i>?", ["sedm", "šest", "osm", "pět"], "sedm", "Vlk (1), a (1), sr-na (2), v (0), le-se (2), spí (1) = 7. Ve slově vlk tvoří slabiku l, samotné v slabiku netvoří.", 'T'),
      mc("Jaké je rýmové schéma: <i>Za humny je drak / na niti visí / a nad ním mrak / jak z modré mísy</i>?", ["abab", "aabb", "abba", "verše se nerýmují"], "abab", "drak – mrak (a), visí – mísy (b) → abab.", 'T'),
    ],
    cards: [
      card('Kolik veršů a slok má báseň: 4 řádky bez mezery?', '4 verše, 1 sloka', 'Verš = řádek. Sloka = skupina veršů oddělená mezerou.'),
      card('Urči rýmové schéma: <i>mrak, vlak, dým, ním</i>', 'aabb (sdružený)', 'Rýmují se verše hned po sobě.'),
      card('Urči rýmové schéma: <i>les, voda, ples, svoboda</i>', 'abab (střídavý)', '1. se 3., 2. se 4. veršem.'),
      card('Urči rýmové schéma: <i>den, zima, klima, sen</i>', 'abba (obkročný)', 'Vnější verše se rýmují spolu, vnitřní spolu.'),
      card('Urči rýmové schéma: <i>ráno, hrad, vlak, sad</i>', 'abcb (přerývaný)', 'Rýmuje se jen 2. a 4. verš.'),
      card('Jak zjistíš rýmové schéma?', 'Napíšu pod sebe poslední slova veršů a stejně znějícím dám stejné písmeno.', 'Rýmy uprostřed verše se nepočítají.'),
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
      mc('Co je <i>Je bystrý jako liška</i>?', ['přirovnání', 'metafora', 'personifikace', 'kontrast'], 'přirovnání', L('Je tam slovo jako.', 'Je to přirovnání.'), 'L'),
      mc('Co je <i>Vítr zpívá</i>?', ['personifikace', 'přirovnání', 'kontrast', 'nadsázka'], 'personifikace', L('Zpívat umí člověk.', 'Vítr dostal lidskou schopnost.'), 'L'),
      mc('Co je <i>Čekal jsem celou věčnost</i>?', ['nadsázka', 'metafora', 'přirovnání', 'kontrast'], 'nadsázka', L('Věčnost je přehnaná.', 'Je to nadsázka.'), 'S'),
      mc('Co je <i>Den byl světlý, noc černá</i>?', ['kontrast', 'přirovnání', 'metafora', 'personifikace'], 'kontrast', L('Světlý a černý jsou protiklady.', 'Je to kontrast.'), 'S'),
      mc('Co je <i>Je to blesk!</i> o rychlém běžci?', ['metafora', 'přirovnání', 'kontrast', 'nadsázka'], 'metafora', L('Není tam jako.', 'Běžec je nazván bleskem.'), 'T'),
      mc('Ve které větě je <b>personifikace</b>?', ['Hodiny tiše vyprávěly o minulosti.', 'Byl rychlý jako střela.', 'Je tu zima a teplo zároveň.', 'Čekal jsem věčnost.'], 'Hodiny tiše vyprávěly o minulosti.', L('Hodiny umí jen tikat.', 'Vyprávět umí člověk.'), 'S'),
      mc('Ve které větě je <b>metafora</b>?', ['Louka byla zelený koberec.', 'Louka byla zelená jako koberec.', 'Louka byla velká.', 'Louka čekala na jaro.'], 'Louka byla zelený koberec.', L('Bez slova jako, přímé pojmenování.', 'V druhé větě je přirovnání.'), 'T'),
    ],
    cards: [
      card('Který prostředek? <i>Je bystrý jako liška.</i>', 'přirovnání', 'Je tam slovo jako.'),
      card('Který prostředek? <i>Vítr šeptá do listí.</i>', 'personifikace', 'Šeptat umí jen člověk.'),
      card('Který prostředek? <i>Louka byla zelený koberec.</i>', 'metafora', 'Louka je nazvaná kobercem, bez slova jako.'),
      card('Který prostředek? <i>Čekal jsem celou věčnost.</i>', 'nadsázka', 'Přehánění.'),
      card('Který prostředek? <i>Den byl světlý, noc černá.</i>', 'kontrast', 'Protiklady vedle sebe.'),
      card('Přirovnání, nebo metafora? <i>Je rychlý jako blesk. × Je to blesk!</i>', 'přirovnání × metafora', 'Jako = přirovnání. Bez jako = metafora.'),
      card('Který prostředek? <i>Hodiny tiše vyprávěly o minulosti.</i>', 'personifikace', 'Hodiny dostaly lidskou schopnost vyprávět.'),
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
      mc('Který literární druh <b>vypráví příběh</b>?', ['epika', 'lyrika', 'drama', 'reklama'], 'epika', L('Epika vypráví příběh.', 'Lyrika vyjadřuje city.'), 'L'),
      mc('Který literární druh je určen pro <b>divadlo</b>?', ['drama', 'lyrika', 'epika', 'báje'], 'drama', L('Drama se hraje.', 'Postavy mluví v dialozích.'), 'L'),
      mc('Který žánr vypráví o zvířatech, která jednají jako lidé, a končí poučením?', ['bajka', 'báseň', 'komedie', 'legenda'], 'bajka', L('Zvířata plus poučení = bajka.', 'Pohádka by měla kouzla.'), 'L'),
      mc('Který žánr patří k <b>lyrice</b>?', ['báseň', 'román', 'komedie', 'pověst'], 'báseň', L('Báseň vyjadřuje city.', 'Román a pověst jsou epika.'), 'S'),
      mc('Který žánr vypráví o hradu, o jeho založení a o zakladateli, a prý se to stalo?', ['pověst', 'báseň', 'komedie', 'rozpočítadlo'], 'pověst', L('Pověst se váže k místu.', 'Má historické jádro.'), 'S'),
      mc('Který žánr je krátká příhoda zakončená pointou?', ['anekdota', 'román', 'komedie', 'báje'], 'anekdota', L('Anekdota končí pointou.', 'Román je dlouhý.'), 'S'),
      mc("Který žánr patří k <b>dramatu</b>?", ["tragédie", "balada", "pověst", "povídka"], "tragédie", "Tragédie se hraje na divadle. Balada je báseň s příběhem, pověst a povídka jsou epika.", 'T'),
      mc("Který žánr je <b>lyricko-epický</b> (báseň, která vypráví příběh)?", ["balada", "komedie", "román", "pohádka"], "balada", "Balada je ve verších a vypráví příběh, obvykle s tragickým koncem.", 'T'),
    ],
    cards: [
      card('Který literární druh? Text vyjadřuje city a nálady.', 'lyrika', 'Báseň, píseň.'),
      card('Který literární druh? Text vypráví příběh s postavami.', 'epika', 'Pohádka, povídka, román.'),
      card('Který literární druh? Text je určený k hraní v divadle.', 'drama', 'Komedie, tragédie.'),
      card('Jaký žánr? Zvířata jednají jako lidé, na konci je poučení.', 'bajka', 'Liška a vrána.'),
      card('Jaký žánr? Vypráví o založení hradu, prý se to tak stalo.', 'pověst', 'Váže se ke skutečnému místu nebo osobě.'),
      card('Jaký žánr? Příběh o bozích a hrdinech.', 'báje', 'Třeba řecké báje.'),
      card('Jaký žánr? Krátká vtipná příhoda s pointou.', 'anekdota', 'Pointa je překvapivý konec.'),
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
      mc('Jaké je téma básně o dešti?', ['samota a stesk', 'radost z léta', 'cesta vlakem', 'hádka'], 'samota a stesk', L('Chybí mi tvůj hlas.', 'Je to stesk po někom.'), 'L'),
      mc('Který verš nejlíp vyjadřuje <b>smutek</b>?', ['Chybí mi tvůj milý hlas.', 'Z komína se kouří dým.', 'V dálce houká první vlak.', 'Dětem je tu dobře s ním.'], 'Chybí mi tvůj milý hlas.', L('Stesk po někom je smutek.', 'Ostatní verše jsou klidné.'), 'L'),
      mc('Kdo vypráví: <i>Šel jsem po cestě a slyšel jsem ptáky.</i>?', ['vypravěč v 1. osobě', 'vypravěč ve 3. osobě', 'žádný vypravěč', 'dva vypravěči'], 'vypravěč v 1. osobě', L('Šel jsem, slyšel jsem = já.', 'Je to ich-forma.'), 'L'),
      mc('Kdo vypráví: <i>Marie šla po cestě a poslouchala ptáky.</i>?', ['vypravěč ve 3. osobě', 'vypravěč v 1. osobě', 'sama Marie', 'nikdo'], 'vypravěč ve 3. osobě', L('Šla, poslouchala = ona.', 'Je to er-forma.'), 'L'),
      mc('Co dělá <b>lyrický subjekt</b> v básni?', ['mluví o svých pocitech', 'vypráví dlouhý příběh', 'hraje roli v divadle', 'vysvětluje pravidla'], 'mluví o svých pocitech', L('Lyrický subjekt je ten, kdo mluví v básni.', 'Vypravěč je v příběhu.'), 'S'),
      mc('Jak poznáš náladu básně?', ['ze slov o počasí, barvách a pocitech', 'z počtu veršů', 'z počtu slabik', 'z názvu nakladatele'], 'ze slov o počasí, barvách a pocitech', L('Slova nesou náladu.', 'Počet veršů nic neříká.'), 'S'),
      mc(`${bq("Sníh tiše padá, svět se ztrácí v bílém. Jen vrána na plotě, černá jak tečka za větou.")}Co vyjadřuje přirovnání „černá jak tečka za větou“?`, ["vrána je v bílé krajině výrazně vidět", "vrána je mrtvá", "vrána je malá a nemocná", "básník končí báseň"], "vrána je v bílé krajině výrazně vidět", "Černá tečka na bílém papíře je dobře vidět, stejně jako vrána ve sněhu.", 'T'),
      mc(`${bq("„To je ale krásné počasí,“ zabručel táta, když mu kapka stekla za límec.")}Jak táta větu myslí?`, ["ironicky, počasí se mu nelíbí", "vážně, má rád déšť", "smutně, je mu zima", "vesele, je spokojený"], "ironicky, počasí se mu nelíbí", "Říká opak toho, co si myslí (prší, bručí) → ironie.", 'T'),
    ],
    cards: [
      card('Jaký je Jirka? <i>Na hřišti vždy křičí, že vyhraje, ale když prohrává, odejde.</i>', 'chvástavý, neumí prohrávat', 'Vlastnost odvodíš z chování, ne z toho, co o sobě říká.'),
      card('Co je téma básně?', 'o čem báseň je', 'Třeba samota, láska, příroda.'),
      card('Kdo vypráví? <i>Šel jsem po cestě a slyšel ptáky.</i>', 'vypravěč v 1. osobě (ich-forma)', 'Vypravěč je jedna z postav.'),
      card('Kdo vypráví? <i>Marie šla po cestě a poslouchala ptáky.</i>', 'vypravěč ve 3. osobě (er-forma)', 'Vypravěč stojí mimo příběh.'),
      card('Kdo mluví v básni?', 'lyrický subjekt', 'Ten, kdo v básni vyjadřuje své pocity.'),
      card('Jaký je Petr? <i>Vždy se vrátil pro nejmenšího kamaráda, aby nezůstal sám.</i>', 'ohleduplný', 'Stará se o slabšího.'),
    ],
  },
];
