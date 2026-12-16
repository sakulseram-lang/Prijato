// Test nanečisto z češtiny 10. Stejná stavba jako test 6, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const BOURE = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Nebe se zamračilo,
vítr se rozběhl po poli,
obilí se kloní k zemi
a lípa tiše bolí.

(2) Pak hrom se ozval z dálky,
jak bubeník, co budí ves,
a první kapky zabubnovaly
na střechy, na plot, na náš les.

(3) A když to všechno přešlo,
duha se nad obcí klene,
louka voní jako nová
a svět je zase zelený.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const VCELY = vt('Výchozí text k úlohám 6–10', `<b>(1)</b> Včely medonosné žijí ve velkých společenstvích. V jednom úlu jich může být v létě až padesát tisíc. Každý úl má jedinou královnu, která klade vajíčka. Většinu včel tvoří dělnice, samečkům se říká trubci. O úl se stará včelař.<br><b>(2)</b> Dělnice mají během života různé úkoly. Mladé uklízejí úl a krmí larvy, starší staví plástve a nejstarší létají pro nektar a pyl. Když najde dělnice bohatý zdroj potravy, vrátí se do úlu a předvede ostatním zvláštní tanec. <b>Ten</b> jim prozradí, kterým směrem a jak daleko mají letět.<br><b>(3)</b> Včely jsou pro přírodu nesmírně důležité. Opylují ovocné stromy, a bez nich bychom tedy neměli jablka, třešně ani hrušky. V posledních letech včel ubývá. Vědci za tím vidí nemoci, postřiky na polích i úbytek květin v krajině.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const KOLO = (extra = '') => vt('Výchozí texty k úlohám 17–22', `<b>TEXT 1</b><br><b>(1)</b> Kuba dostal k desátým narozeninám nové horské kolo. Bylo červené, mělo jednadvacet převodů a blýskalo se jako zrcadlo. Hned odpoledne s ním vyjel ke koupališti, aby se pochlubil klukům.<br><b>(2)</b> U koupaliště ale nikdo nebyl. Kuba opřel kolo o plot a šel se podívat k vodě. Když se vrátil, kolo bylo pryč. Kubovi se zatočila hlava. Doma to nikomu neřekl a večer usínal s pláčem.<br><b>(3)</b> Druhý den ráno zazvonil u dveří soused, pan Mareš. V ruce držel řídítka Kubova kola. „Tohle stálo u nás na zahradě. Můj vnuk Lukáš si ho včera půjčil, aby se projel. Myslel, že je to kolo jeho kamaráda. Už jsem mu za to vyčinil,“ řekl pan Mareš. Kubovi spadl kámen ze srdce.<br><b>(4)</b> Odpoledne přišel i Lukáš. Stál ve dveřích, koukal do země a mumlal omluvu. Kuba se na něj chvíli zlobil, pak ale mávl rukou: „Tak pojď, ukážu ti, jak se řadí převody.“<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const KAMEN = '<br><b>TEXT 2</b><br><b>Spadl mu kámen ze srdce</b> – ulevilo se mu, zbavil se velké starosti.<br><b>Mít srdce na dlani</b> – být upřímný a štědrý.<br><b>Mít něco na srdci</b> – chtít něco důležitého říct.';

const SPANEK = vt('Výchozí text k úlohám 24–27', 'Spánek není ztracený čas. Během něj si mozek třídí, co se přes den naučil, a tělo se zotavuje. Dospívající by měli spát osm až deset hodin denně. Podle průzkumů ale mnoho z nich spí méně než sedm hodin. Hlavním <b>viníkem</b> bývá mobil. Modré světlo obrazovky totiž oddaluje nástup spánku. Kdo si navíc čte zprávy nebo hraje hry, mozek místo zklidnění spíš <b>povzbudí</b>.<br>Lékaři proto radí odložit mobil aspoň hodinu před spaním. Pomáhá i chodit spát každý den ve stejnou dobu. Podle mého názoru by to měli dodržovat i dospělí, kteří často dávají dětem špatný příklad.');

export const CJN10 = test('cjn10', '10', 'Test nanečisto z češtiny 10', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.5', 'Ve které možnosti je slovo zapsáno <b>s pravopisnou chybou</b>?',
    ['zjevně', 'oběd', 'vjezd', 'zapoměl'], 'D',
    'Správně <b>zapomněl</b> (zapomenout – je tam n).'),
  mc('2', 'c5.4', `${BOURE}Které tvrzení odpovídá výchozímu textu?`,
    ['Bouřka zničila obilí na poli.', 'Po bouřce se nad obcí objevila duha.', 'Hrom se ozval dřív, než se zamračilo.', 'Déšť vůbec nezasáhl les.'], 'B',
    '„duha se nad obcí klene“. Obilí se jen klonilo, hrom přišel až po zamračení.'),
  mc('3', 'c5.2', `${BOURE}Ve kterém verši je <b>přirovnání</b>?`,
    ['vítr se rozběhl po poli', 'a lípa tiše bolí', 'jak bubeník, co budí ves', 'a svět je zase zelený'], 'C',
    'Přirovnání má <b>jak / jako</b>: hrom jak bubeník. „Vítr se rozběhl, lípa bolí“ je zosobnění.'),
  mc('4', 'c2.1', `${BOURE}Které tvrzení o slovech ze třetí části textu je pravdivé?`,
    ['Slovo <i>všechno</i> je podstatné jméno.', 'Slovo <i>nová</i> je příslovce.', 'Slovo <i>zase</i> je příslovce.', 'Slovo <i>když</i> je předložka.'], 'C',
    '<b>Zase</b> = příslovce. Všechno je zájmeno, nová přídavné jméno, když spojka.'),
  match('5', 'c3.1', 'Přiřaď k větám (5.1–5.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Celý večer jsme hráli deskové hry.', 'B', 'Podmět „my“ je jen v tvaru slovesa hráli jsme.'],
    ['Maminka a táta odjeli na víkend k moři.', 'A', 'Odjeli – kdo? <b>maminka a táta</b>.'],
    ['Náš nový učitel je velmi přísný.', 'D', 'Přísudek <b>je přísný</b> (sponové sloveso + přídavné jméno).'],
  ], ['Podmět je několikanásobný.', 'Podmět je nevyjádřený.', 'Ve větě je několikanásobný přísudek.', 'Přísudek je slovesně-jmenný.', 'Věta nemá podmět ani přísudek.']),
  yn('6', 'c6.1', `${VCELY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['V úlu je obvykle několik královen.', 'N', 'Každý úl má <b>jedinou</b> královnu.'],
    ['Pro nektar létají nejstarší dělnice.', 'A', '„nejstarší létají pro nektar a pyl“'],
    ['Trubci stavějí plástve.', 'N', 'Plástve staví starší dělnice.'],
    ['Podle vědců může za úbytek včel více příčin.', 'A', 'Nemoci, postřiky i úbytek květin.'],
  ]),
  multi('7', 'c2.2', `${VCELY}Vypiš z první části textu tři podstatná jména <b>rodu mužského životného</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['samečkům', 'trubci', 'včelař'], 3,
    '<b>samečkům</b>, <b>trubci</b>, <b>včelař</b> (kdo?). Úl je neživotný, královna a dělnice jsou ženského rodu.'),
  mc('8', 'c3.6', `${VCELY}Které tvrzení o souvětí <i>Opylují ovocné stromy, a bez nich bychom tedy neměli jablka</i> je pravdivé?`,
    ['Čárka před <i>a</i> je správně, protože <i>a tedy</i> vyjadřuje důsledek.', 'Čárka před <i>a</i> je chybná, před <i>a</i> se čárka nikdy nepíše.', 'Čárka musí být i za slovem <i>tedy</i>.', 'Čárka patří za slovo <i>nich</i>.'], 'A',
    'Poměr důsledkový (a tedy, a proto) – čárka před <b>a</b> se píše.'),
  mc('9', 'c6.5', `${VCELY}K čemu v textu odkazuje tučně vyznačené zájmeno <i>Ten</i>?`,
    ['ke slovu úl', 'ke slovu zdroj', 'ke slovu tanec', 'ke slovu směr'], 'C',
    'Tanec jim prozradí, kam letět.'),
  mc('10', 'c4.3', `${VCELY}Které tvrzení je pravdivé?`,
    ['Výraz strom je podřazený výrazu jabloň.', 'Výraz ovoce je nadřazený výrazu hruška.', 'Výrazy včela a dělnice jsou antonyma.', 'Výraz trubec je nadřazený výrazu včela.'], 'B',
    'Hruška je druh <b>ovoce</b>. Strom je nadřazený jabloni, trubec je druh včely.'),
  yn('11', 'c1.3', 'Rozhodni o každé větě, zda je zapsána pravopisně správně (ANO), nebo ne (NE).', [
    ['Kosi a drozdi zpívali od rána.', 'A', 'Kosi a drozdi (životné) → zpívali.'],
    ['Na stole ležely knihy a sešity.', 'A', 'Knihy a sešity (neživotné) → ležely.'],
    ['Děti si hrály s míčem a psi pobíhaly kolem.', 'N', 'Psi (životné) → <b>pobíhali</b>.'],
    ['Města a vesnice se rychle rozrůstala.', 'N', 'Města (střední) + vesnice (ženský) → <b>rozrůstaly</b>.'],
  ]),
  ord('12', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Začali jsme tedy hledat. Táta prošel celý dům, já zahradu.',
    'Nakonec ji našla máma. Spala stočená do klubíčka v koši se sušeným prádlem.',
    'Když jsme se v neděli vrátili z výletu, nikde nebyla naše kočka Micka.',
    'Na zahradě jsem ji volal, chrastil miskou s granulemi, ale Micka nepřišla.',
    'Ani táta neměl úspěch. Prohledal sklep, půdu i garáž.',
    'Většinou nás vítá už u dveří, a tak jsme se začali bát.',
  ], 'CFADEB', 'Micka chybí (C) → bývá u dveří (F) → hledáme (A) → zahrada (D) → táta nic (E) → našla ji máma (B).'),
  mc('13', 'c6.3', `${vt('Výchozí text k úloze 13', 'Každý rok vyhodí české domácnosti tuny jídla. Často jde o pečivo, ovoce a zeleninu, které jsme koupili zbytečně nebo zapomněli v lednici. Přitom stačí málo: psát si nákupní seznam, nekupovat do zásoby a ze zbytků uvařit další jídlo.')}Která možnost nejlépe vystihuje hlavní myšlenku textu?`,
    ['V Česku se vyrábí příliš mnoho pečiva.', 'Plýtvání jídlem se dá omezit jednoduchými kroky.', 'Lednice v českých domácnostech jsou příliš malé.', 'Ze zbytků jídla se nedá nic uvařit.'], 'B',
    'Text popisuje problém a nabízí jednoduché rady.'),
  mc('14', 'c3.5', 'Ve kterém souvětí je mezi větami poměr <b>odporovací</b>?',
    ['Venku pršelo, a proto jsme zůstali doma.', 'Chtěl jsem jít ven, ale musel jsem se učit.', 'Buď půjdeme do kina, nebo zůstaneme doma.', 'Uvařila oběd a pak umyla nádobí.'], 'B',
    '<b>ale</b> = odporovací. A: důsledkový, C: vylučovací, D: slučovací.'),
  multi('15', 'c1.1', `${vt('Výchozí text k úloze 15', 'Na půdě jsme našli starou krab_ci. Ležela v ní dědova sb_rka známek, kterou trochu okousaly m_ši. Táta b_l překvapený, protože děda ř_kal, že ji ztratil. Na víku b_lo napsáno: Nev_hazovat!')}Napiš správně (celé, ve stejném tvaru) všechna slova, do kterých patří <b>y</b>.`, ['myši', 'byl', 'bylo', 'nevyhazovat'], 4,
    '<b>myši, byl, bylo, nevyhazovat</b> – vyjmenovaná slova (myš, být, vy-). Krabici, sbírka, říkal se píšou s i/í.'),
  txt('16.1', 'c4.6', 'Utvoř od slova <b>kniha</b> zdrobnělinu (1. pád jednotného čísla).', ['knížka', 'knížečka'], 'kniha → <b>knížka</b>.'),
  txt('16.2', 'c4.6', 'Utvoř od slova <b>učit</b> podstatné jméno, které označuje <b>ženu</b>, jež učí (1. pád jednotného čísla).', ['učitelka'], 'učit → učitel → <b>učitelka</b>.'),
  yn('17', 'c6.1', `${KOLO()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Kuba nechal kolo u koupaliště bez dozoru.', 'A', 'Opřel ho o plot a šel k vodě.'],
    ['Kolo ukradl pan Mareš.', 'N', 'Půjčil si ho jeho vnuk Lukáš.'],
    ['Kuba hned večer řekl rodičům, že mu zmizelo kolo.', 'N', 'Doma to nikomu neřekl.'],
    ['Kuba Lukášovi nakonec odpustil.', 'A', 'Mávl rukou a nabídl mu, že mu ukáže převody.'],
  ]),
  multi('18', 'c3.2', `${KOLO()}Vypiš z první věty TEXTU 1 všechna slova, která jsou <b>přívlastkem</b>.`, ['desátým', 'nové', 'horské'], 3,
    'K narozeninám (kterým?) <b>desátým</b>, kolo (jaké?) <b>nové horské</b>.'),
  mc('19', 'c5.4', `${KOLO()}Které tvrzení o TEXTU 1 je pravdivé?`,
    ['Příběh vypráví Kuba v 1. osobě.', 'Příběh vypráví vypravěč ve 3. osobě.', 'Text je psán ve verších.', 'Hlavní postavou je pan Mareš.'], 'B',
    'Vypravěč mluví o Kubovi (dostal, vyjel) – <b>3. osoba</b>.'),
  mc('20', 'c4.5', `${KOLO(KAMEN)}Které tvrzení o TEXTU 1 je pravdivé? (Řeš podle TEXTU 2.)`,
    ['Kubovi se ulevilo, když se dozvěděl, kde je jeho kolo.', 'Kuba měl srdce na dlani, protože kolo nikomu nepůjčil.', 'Lukáš měl něco na srdci, a proto přišel kolo ukrást.', 'Panu Marešovi spadl kámen ze srdce, když našel kolo.'], 'A',
    '<b>Kubovi</b> spadl kámen ze srdce = ulevilo se mu.'),
  mc('21', 'c4.4', `${KOLO()}Které slovo z TEXTU 1 je <b>citově zabarvené</b>?`,
    ['kolo', 'mumlal', 'řídítka', 'soused'], 'B',
    '<b>Mumlal</b> = mluvil nezřetelně, má záporný nádech. Ostatní slova jsou neutrální.'),
  mc('22', 'c5.3', `${KOLO()}Který žánr nejlépe odpovídá TEXTU 1?`,
    ['bajka', 'pohádka', 'povídka', 'balada'], 'C',
    'Krátké prózové vyprávění ze všedního života = <b>povídka</b>. Nejsou tu kouzla ani zvířata, která mluví.'),
  mc('23', 'c3.6', 'Ve kterém souvětí je správně zapsána interpunkce?',
    ['Nevím, jestli přijdu protože mám trénink.', 'Až dopíšeš úkol, můžeš jít ven.', 'Petr, který sedí vedle mě se stěhuje.', 'Řekl mi že, to nebyla jeho vina.'], 'B',
    'A: …přijdu<b>,</b> protože. C: …vedle mě<b>,</b> se stěhuje. D: Řekl mi<b>,</b> že to…'),
  yn('24', 'c6.1', `${SPANEK}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Dospívající by měli spát nejméně osm hodin.', 'A', '„osm až deset hodin“'],
    ['Většina dospívajících spí přes deset hodin.', 'N', 'Mnoho z nich spí méně než sedm.'],
    ['Modré světlo obrazovky usnadňuje usínání.', 'N', 'Nástup spánku oddaluje.'],
    ['Lékaři radí chodit spát ve stejnou dobu.', 'A', '„Pomáhá i chodit spát každý den ve stejnou dobu.“'],
  ]),
  mc('25', 'c6.3', `${SPANEK}Ve které větě autor vyjadřuje <b>svůj názor</b>?`,
    ['Spánek není ztracený čas.', 'Modré světlo obrazovky totiž oddaluje nástup spánku.', 'Lékaři proto radí odložit mobil aspoň hodinu před spaním.', 'Podle mého názoru by to měli dodržovat i dospělí.'], 'D',
    'Názor autora je uvozen slovy <b>podle mého názoru</b>.'),
  mc('26', 'c4.2', `${SPANEK}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova viník je slovo příčina, antonymem slova povzbudí je slovo zklidní.', 'Synonymem slova viník je slovo oběť, antonymem slova povzbudí je slovo zklidní.', 'Synonymem slova viník je slovo příčina, antonymem slova povzbudí je slovo probudí.', 'Synonymem slova viník je slovo oběť, antonymem slova povzbudí je slovo probudí.'], 'A',
    'Viník (to, co za něco může) = příčina. Povzbudí × <b>zklidní</b>.'),
  mc('27', 'c2.6', `${SPANEK}Které tvrzení o slovesném tvaru <i>by měli</i> z textu je pravdivé?`,
    ['Je v oznamovacím způsobu.', 'Je v rozkazovacím způsobu.', 'Je v podmiňovacím způsobu.', 'Je v čase budoucím.'], 'C',
    '<b>by</b> + příčestí = podmiňovací způsob.'),
  txt('28.1', 'c2.4', 'Napiš 2. stupeň přídavného jména <b>dobrý</b>.', ['lepší'], 'dobrý – <b>lepší</b> – nejlepší.'),
  txt('28.2', 'c2.4', 'Napiš 3. stupeň příslovce <b>málo</b>.', ['nejméně'], 'málo – méně – <b>nejméně</b>.'),
  txt('29', 'c4.5', 'Doplň chybějící slovo do přísloví (1 slovo):<br>Kdo jinému jámu kopá, sám do ***** padá.', ['ní'], 'Kdo jinému jámu kopá, sám do <b>ní</b> padá.'),
  match('30', 'c4.6', 'Přiřaď ke slovům (30.1–30.4) způsob, jakým vznikla (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['rychlovlak', 'B', 'rychlý + vlak = <b>skládání</b>.'],
    ['ČR', 'C', 'Česká republika → <b>zkratka</b>.'],
    ['pekař', 'A', 'péct → pekař: přípona -ař = <b>odvozování</b>.'],
    ['ZOO', 'D', 'Zkrácené slovo, které se čte jako slovo: <b>zkratkové slovo</b>.'],
  ], ['odvozování', 'skládání', 'zkratka (čte se po písmenech)', 'zkratkové slovo (čte se jako slovo)', 'přejímání z cizího jazyka']),
]);
