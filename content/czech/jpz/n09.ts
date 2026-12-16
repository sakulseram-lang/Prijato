// Test nanečisto z češtiny 9. Stejná stavba jako test 5, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const STROM = vt('Výchozí texty k úlohám 2–4', `<b>TEXT 1</b><br>${verse(`(1) Na jaře strom se probouzí,
pupeny pučí na větvi,
ptáci si v koruně staví hnízda
a vítr jim tiše zpívá.

(2) V létě dává stín i třešně,
děti lezou po kmeni,
babička pod ním loupe hrášek
a dědeček si zdřímne.

(3) Na podzim listí padá k zemi,
kolem cesty padá k zemi,
a strom stojí holý, tichý,
jako by čekal na sníh.

(4) V zimě spí pod bílou peřinou,
a kdo ho míjí, neví,
že pod kůrou už zase sní
o jaru, které přijde.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p><br><b>TEXT 2</b><br><b>Epifora</b> – poslední slovo (nebo slovní spojení) jednoho verše se opakuje na konci bezprostředně následujícího verše.`);

const VLTAVA = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Vltava je se zhruba 430 kilometry nejdelší řekou, která teče jen po českém území. Pramení na Šumavě a u Mělníka se vlévá do Labe. Až do 20. století po ní voraři plavili dřevo do Prahy. Proslavil ji i Bedřich Smetana skladbou Vltava z cyklu Má vlast.<br><b>(2)</b> Ve 20. století vznikla na Vltavě soustava přehrad, které se říká Vltavská kaskáda. Největší rozlohu má Lipno, kterému se prý přezdívá Jihočeské moře. Nejvíc vody zadrží Orlík, jehož hráz je vysoká přes 90 metrů. Přehrady chrání okolí před povodní, vyrábějí elektřinu a lákají rekreanty. Po hladině dnes plují výletní lodě. Do nádrží bylo vysazeno velké množství ryb, <b>které</b> se tu rychle rozmnožily. Stavba ale zatopila řadu vesnic a jejich obyvatelé se museli vystěhovat.<br><b>(3)</b> Vltava patří, stejně jako o něco delší Labe, k nejvýznamnějším českým řekám.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const STAN = (extra = '') => vt('Výchozí texty k úlohám 17–22', `<b>TEXT 1</b><br><b>(1)</b> Uprostřed noci se Vojta probudil. <u>Za stěnou stanu něco zašustilo.</u> Ležel bez hnutí a poslouchal. Šustění se ozvalo znovu, tentokrát blíž, ***** někdo šel po špičkách.<br><b>(2)</b> Vojta OPATRNĚ šťouchl do Filipa. „Slyšíš to?“ zašeptal. Filip se OSPALE posadil. <u>Vojta mu podal baterku.</u> Chvíli <b>oba</b> poslouchali. <b>Pak</b> šustění UTICHLO.<br><b>(3)</b> Ráno u snídaně Vojta vyprávěl, co v noci slyšeli. Vedoucí Hanka se usmála a řekla, že to byl nejspíš ježek.<br>„Ježek, který chodí po špičkách?“ zasmál se Filip.<br><b>(4)</b> Odpoledne našli za stanem v trávě <b>prázdný</b> sáček od sušenek. Vojta se podíval na Toma ze sousedního stanu, ***** ho z něčeho podezíral. Tom ZČERVENAL: „No jo, v noci jsem dostal hlad,“ přiznal <b>nakonec</b>.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const JAKOBY = '<br><b>TEXT 2</b><br><b>Jakoby</b> (jedno slovo) se píše tam, kde <i>by</i> není součástí slovesného tvaru, např. <i>řekl to jakoby z legrace</i>.<br><b>Jako by</b> (dvě slova) se píše tam, kde <i>by</i> je součástí slovesného tvaru (= jako kdyby), např. <i>dělá, jako by nás neznal</i>.';

const SYN = vt('Výchozí text k úlohám 24–27', 'Slyšíte tón a vidíte barvu• Pak možná patříte mezi lidi se synestézií. Zeptejte se kamaráda, jakou barvu má písmeno A• Většina lidí se jen udiveně podívá, synestét ale bez váhání odpoví, že červenou.<br>Synestézie je stav, kdy podnět pro jeden smysl vyvolá vjem i v jiném smyslu. Někdo vidí barevně čísla, jiný cítí chuť slov. Podle odhadů se nějaká forma synestézie týká asi čtyř lidí ze sta. Často se vyskytuje v rodinách, vědci proto předpokládají, že se dědí.<br>Mezi synestéty patřil i skladatel Franz Liszt. <b>Údajně</b> žádal orchestr, aby hrál „trochu modřeji“. Synestézie není nemoc a většině lidí nijak nevadí. Mnozí si ji naopak <b>pochvalují</b>: snadno si zapamatují čísla nebo jména, protože je mají spojená s barvou. Vědcům, <u>zvědavým</u> na to, jak mozek zpracovává vjemy, pomáhají synestéti pochopit spolupráci <u>jednotlivých</u> smyslů.');

export const CJN9 = test('cjn9', '9', 'Test nanečisto z češtiny 9', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.3', `${vt('Výchozí text k úloze 1', 'Husy na dvoře hlasitě kejhali, a tak se pes schoval do boudy.')}Která úprava odstraní pravopisnou chybu z textu?`,
    ['když místo <i>schoval</i> napíšeme <i>schovali</i>', 'když místo <i>kejhali</i> napíšeme <i>kejhaly</i>', 'když místo <i>boudy</i> napíšeme <i>boudi</i>', 'když místo <i>hlasitě</i> napíšeme <i>hlasytě</i>'], 'B',
    'Podmět <b>husy</b> je ženského rodu → kejhaly.'),
  mc('2', 'c5.2', `${STROM}Které tvrzení o TEXTU 1 je pravdivé? (Řeš podle TEXTU 2.)`,
    ['Epifora je ve druhé i ve třetí části.', 'Epifora je ve druhé, nikoli však ve třetí části.', 'Epifora je ve třetí, nikoli však ve druhé části.', 'Epifora není ani ve druhé, ani ve třetí části.'], 'C',
    'Ve 3. části končí dva verše za sebou slovy <b>k zemi</b>. Ve 2. části se konce veršů neopakují.'),
  mc('3', 'c5.4', `${STROM}Které tvrzení odpovídá TEXTU 1?`,
    ['Pod stromem v létě odpočívají i staří lidé.', 'Ptáci v koruně stromu hnízdí i v zimě.', 'Strom v létě nese jablka.', 'Na podzim strom pokácejí.'], 'A',
    'Babička pod ním loupe hrášek a dědeček si zdřímne. Strom nese třešně.'),
  mc('4', 'c5.4', `${STROM}Která možnost nejlépe vystihuje TEXT 1?`,
    ['Jde o neumělecký text, ze čtvrté části vyplývá: Strom v zimě odumírá.', 'Jde o umělecký text, ze čtvrté části vyplývá: Strom v zimě odumírá.', 'Jde o neumělecký text, ze čtvrté části vyplývá: I když strom vypadá mrtvý, čeká na jaro.', 'Jde o umělecký text, ze čtvrté části vyplývá: I když strom vypadá mrtvý, čeká na jaro.'], 'D',
    'Báseň = umělecký text. Strom „pod kůrou sní o jaru, které přijde“.'),
  match('5', 'c3.3', 'Přiřaď k tvrzením (5.1–5.3) odpovídající souvětí (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Souvětí ze dvou vět: druhá rozvíjí podstatné jméno z první věty.', 'A', 'Knihu (jakou?) / o které mluvila třída.'],
    ['Souvětí ze tří vět: druhá rozvíjí sloveso z první věty.', 'D', 'Řekla (co?) / že přijde / ale nepřišla.'],
    ['Souvětí ze dvou vět, obě jsou hlavní.', 'C', 'Venku sněžilo / a děti stavěly sněhuláka – dvě hlavní věty.'],
  ], ['Koupil jsem knihu, o které mluvila celá třída.', 'Když přišel domů, hned se převlékl.', 'Venku sněžilo a děti stavěly sněhuláka.', 'Řekla mi, že přijde, ale nepřišla.', 'Dům, který stojí na rohu, prodávají, protože je starý.']),
  multi('6', 'c4.6', `${vt('Výchozí text k úloze 6', 'zasolený · zahrabaný · zabalený · zastrčený · zatopený · zachráněný · zabarvený · zakreslený · zarostlý · zasněžený · zažloutlý · zamyšlený')}Vypiš tři slova, z nichž každé má předponu <b>za-</b> a kořen ze <b>tří hlásek</b>.`, ['zasolený', 'zabalený', 'zatopený'], 3,
    '<b>za-sol</b>, <b>za-bal</b>, <b>za-top</b>. Hrab, strč, chrán, barv, rost, sněž, žlout, mysl mají čtyři a více hlásek (ch je jedna hláska, ně = ň + e).'),
  yn('7', 'c6.1', `${VLTAVA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Vltava se vlévá do Labe.', 'A', '„u Mělníka se vlévá do Labe“'],
    ['Vltava je nejdelší řeka v Evropě.', 'N', 'Je nejdelší z řek, které tečou jen po českém území.'],
    ['Lipno má větší rozlohu než Orlík.', 'A', 'Největší rozlohu má Lipno.'],
    ['Orlík zadrží víc vody, protože má nejvyšší hráz v Evropě.', 'N', 'O Evropě text nic neříká.'],
  ]),
  mc('8', 'c4.3', `${VLTAVA}Které tvrzení je pravdivé? (Posuzuj třetí část textu.)`,
    ['Výraz řeka je nadřazený výrazu Vltava, nikoli však výrazu Labe.', 'Výraz Vltava je podřazený výrazu Labe.', 'Výraz řeka je nadřazený výrazu Labe, nikoli však výrazu Vltava.', 'Výraz Vltava je podřazený výrazu řeka a výraz řeka je nadřazený výrazu Labe.'], 'D',
    'Vltava i Labe jsou druhy <b>řek</b>, mezi sebou jsou rovnocenné.'),
  mc('9', 'c6.2', `${VLTAVA}<b>Informace č. 1:</b> Lipnu se přezdívá Jihočeské moře.<br><b>Informace č. 2:</b> Přehrady na Vltavě vyrábějí elektřinu.<br>Které tvrzení je pravdivé?`,
    ['Obě informace jsou podány jako zcela jisté.', 'Žádná z informací není podána jako zcela jistá.', 'Na rozdíl od informace č. 1 je informace č. 2 podána jako zcela jistá.', 'Na rozdíl od informace č. 2 je informace č. 1 podána jako zcela jistá.'], 'C',
    'U přezdívky stojí <b>prý</b>. O elektřině text mluví bez pochyb.'),
  mc('10', 'c6.5', `${VLTAVA}Které tvrzení o zájmenu tučně vyznačeném v textu je pravdivé?`,
    ['Už ze tvaru <i>které</i> je jasné, že odkazuje ke slovu množství.', 'Už ze tvaru <i>které</i> je jasné, že odkazuje ke slovu ryby.', 'Musíme posoudit i tvar slovesa – pak je zřejmé, že zájmeno odkazuje ke slovu množství.', 'Musíme posoudit i tvar slovesa – pak je zřejmé, že zájmeno odkazuje ke slovu ryby.'], 'D',
    '„Množství, které“ i „ryby, které“ – rozhodne až tvar <b>rozmnožily</b> (množné číslo) → ryby.'),
  multi('11', 'c2.2', `${VLTAVA}Vypiš z druhé části textu tři podstatná jména, která se skloňují podle vzoru <b>píseň</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['hráz', 'povodní', 'lodě'], 3,
    '<b>hráz</b>, <b>povodní</b> (povodeň), <b>lodě</b> (loď). Vesnice je vzor růže, přehrada a soustava vzor žena.'),
  yn('12', 'c1.1', 'Rozhodni o každém souvětí, zda je zapsáno pravopisně správně (ANO), nebo ne (NE).', [
    ['Celý týden jsme se těšili na výlet do Krkonoš.', 'A', 'Vše je správně.'],
    ['Hasiči požár rychle zlykvidovali a nikdo nebyl zraněn.', 'N', 'Správně <b>zlikvidovali</b>.'],
    ['Do sklepa vedly strmé kamenné schody.', 'A', 'Schody (neživotné) vedly – správně.'],
    ['Babička mi upletla teplou šálu a rukavyce.', 'N', 'Správně <b>rukavice</b>.'],
  ]),
  txt('13.1', 'c2.4', `${vt('Výchozí text k úloze 13', 'Ředitel poděkoval všem žákům ***** do sbírky. V lese, ••••• čerstvým sněhem, bylo ticho.')}Napiš náležitý tvar slova <b>zapojený</b> na první vynechané místo.`, ['zapojeným'], 'Žákům (jakým?) <b>zapojeným</b> – 3. pád množného čísla.'),
  txt('13.2', 'c2.4', `${vt('Výchozí text k úloze 13', 'Ředitel poděkoval všem žákům ***** do sbírky. V lese, ••••• čerstvým sněhem, bylo ticho.')}Napiš náležitý tvar slova <b>pokrytý</b> na druhé vynechané místo.`, ['pokrytém'], 'V lese (jakém?) <b>pokrytém</b> – 6. pád.'),
  ord('14', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Na kartičce stálo jméno a adresa: Marie Dvořáková, Lipová 12. To bylo jen dvě ulice odsud.',
    'Chtěla mu dát sto korun, ale Adam odmítl. Druhý den mu ale paní Dvořáková přinesla do školy celý plech buchet.',
    'Rozhlédl se, ale nikde nikdo. Opatrně peněženku otevřel. Uvnitř byly peníze, kartička z knihovny a fotka malé holčičky.',
    '„To je moje peněženka!“ vykřikla, když ji Adam podal. „A ta fotka – to je moje vnučka. Hledám ji celé odpoledne.“',
    'Cestou ze školy si Adam všiml, že na lavičce v parku leží černá peněženka.',
    'Adam zazvonil. Dveře otevřela stará paní s brýlemi na nose a s ustaranou tváří.',
  ], 'ECAFDB', 'Peněženka na lavičce (E) → otevře ji (C) → adresa (A) → zazvoní (F) → paní poznává peněženku (D) → buchty (B).'),
  multi('15', 'c1.7', `${vt('Výchozí text k úloze 15', 'V pátek jsme jely celá třída na výlet do Prahy. Nejdřív jsme navštívili planetárium, kde jsme shlédli film o vesmíru. Pak jsme se prošli po Karlově mostě a obědvali v restauraci s vihledem na Hradčany. Odpoledne jsme měli rozchod a domu jsme se vrátili až večer, unavení, ale spokojení.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['jeli', 'zhlédli', 'výhledem', 'domů'], 4,
    '<b>jeli</b> (třída = chlapci i dívky), <b>zhlédli</b> (zhlédnout film; shlédnout = podívat se dolů), <b>výhledem</b>, <b>domů</b>.'),
  mc('16', 'c6.6', `${vt('Výchozí text k úloze 16', 'Na palačinky budeme potřebovat dvě vejce, čtvrt litru mléka, osm lžic hladké mouky a špetku soli. Nejprve v míse rozšleháme vejce s mlékem. Pak postupně přisypáváme mouku a mícháme, dokud nevznikne hladké těsto. Na pánvi rozehřejeme trochu oleje a nalijeme naběračku těsta. Palačinku pečeme asi minutu z každé strany. Nakonec ji potřeme marmeládou a srolujeme.')}Které hodnocení nejlépe odpovídá textu?`,
    ['Napsal jsi subjektivně zabarvený popis předmětu. Informace jsou dobře seřazené.', 'Napsal jsi popis pracovního postupu. Kroky logicky navazují a 1. osoba množného čísla je v tomto textu vhodná.', 'Napsal jsi popis pracovního postupu. 1. osoba množného čísla je vhodná, kroky ale nenavazují.', 'Napsal jsi subjektivně zabarvený popis předmětu, nepoužívej ale 1. osobu množného čísla.'], 'B',
    'Je to postup (recept). Kroky jdou správně za sebou (nejprve, pak, nakonec) a „budeme, rozšleháme“ se v receptech běžně používá.'),
  yn('17', 'c6.1', `${STAN()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Vojta se probudil dřív než Filip.', 'A', 'Vojta Filipa vzbudil šťouchnutím.'],
    ['Šustění slyšeli celou noc až do rána.', 'N', 'Šustění utichlo.'],
    ['Vedoucí Hanka si myslela, že v noci šustilo zvíře.', 'A', 'Řekla, že to byl nejspíš ježek.'],
    ['Sáček od sušenek našli ráno u snídaně.', 'N', 'Našli ho odpoledne za stanem.'],
  ]),
  txt('18.1', 'c3.2', `${STAN()}Z úseku podtrženého v první části vypiš <b>příslovečné určení místa</b>.`, ['za stěnou stanu', 'za stěnou'], 'Zašustilo (kde?) <b>za stěnou stanu</b>.'),
  txt('18.2', 'c3.2', `${STAN()}Z úseku podtrženého v druhé části vypiš <b>předmět ve 4. pádě</b>.`, ['baterku'], 'Podal (koho, co?) <b>baterku</b>. „Mu“ je předmět ve 3. pádě.'),
  mc('19', 'c1.7', `${STAN(JAKOBY)}Co patří na vynechaná místa (*****) v TEXTU 1? (Řeš podle TEXTU 2.)`,
    ['Na obě místa patří jakoby.', 'Na obě místa patří jako by.', 'Na první místo jakoby, na druhé jako by.', 'Na první místo jako by, na druhé jakoby.'], 'B',
    'Obě místa znamenají „jako kdyby“: <b>jako by</b> někdo šel, <b>jako by</b> ho podezíral.'),
  mc('20', 'c6.5', `${STAN()}Které tvrzení o třetí části TEXTU 1 je pravdivé?`,
    ['V přímé řeči tu mluví Vojta, v nepřímé Hanka.', 'V přímé řeči tu mluví někdo jiný než Vojta, další postava něco sděluje v nepřímé řeči.', 'V přímé i nepřímé řeči tu mluví Vojta.', 'V přímé řeči tu mluví někdo jiný než Vojta, nepřímá řeč tu není.'], 'B',
    'Přímá řeč: Filip („Ježek, který…“). Nepřímá: Hanka řekla, <b>že to byl ježek</b>. Vojtova slova text nepřevádí ani jedním způsobem.'),
  mc('21', 'c4.2', `${STAN()}Ve které dvojici jsou slova v kontextu TEXTU 1 <b>antonyma</b>? (První slovo je z textu, kde je velkými písmeny.)`,
    ['opatrně – obezřetně', 'ospale – čile', 'utichlo – zmlklo', 'zčervenal – zrudl'], 'B',
    '<b>Ospale × čile</b>. Ostatní dvojice jsou synonyma.'),
  mc('22', 'c2.1', `${STAN()}Které tvrzení o slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['Slovo <i>prázdný</i> je v textu příslovce.', 'Slovo <i>oba</i> je v textu zájmeno.', 'Slovo <i>pak</i> je v textu předložka.', 'Slovo <i>nakonec</i> je v textu příslovce.'], 'D',
    '<b>Nakonec</b> = příslovce. Prázdný je přídavné jméno, oba číslovka, pak příslovce.'),
  mc('23', 'c3.6', 'Ve kterém souvětí <b>není</b> správně zapsána interpunkce?',
    ['Kdo chce vyhrát, musí trénovat.', 'Myslím, že zítra bude pršet.', 'Pavel, můj nejlepší kamarád, se přestěhoval.', 'Když jsme dorazili na nádraží vlak už odjížděl.'], 'D',
    'Chybí čárka za vedlejší větou: …na nádraží<b>,</b> vlak už odjížděl.'),
  yn('24', 'c6.1', `${SYN}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Nějaká forma synestézie se podle odhadů týká asi 4 % lidí.', 'A', 'Asi čtyř lidí ze sta.'],
    ['Synestézie je vzácná nemoc.', 'N', 'Synestézie není nemoc.'],
    ['Vědci zjistili, že se synestézie nedědí.', 'N', 'Předpokládají, že se dědí.'],
    ['Někteří synestéti si díky barvám lépe pamatují čísla.', 'A', '„snadno si zapamatují čísla“'],
  ]),
  mc('25', 'c3.6', `${SYN}Které tvrzení o dvou vynechaných místech (•) v první části textu je pravdivé?`,
    ['Na obě místa patří otazník.', 'Na žádné z míst nepatří otazník.', 'Otazník patří pouze na první místo.', 'Otazník patří pouze na druhé místo.'], 'C',
    '„Slyšíte tón a vidíte barvu?“ je přímá otázka. „Zeptejte se kamaráda, jakou barvu má písmeno A.“ je výzva s nepřímou otázkou → tečka.'),
  mc('26', 'c4.2', `${SYN}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova údajně je slovo prý, synonymem spojení pochvalovat si je být spokojen.', 'Synonymem slova údajně je slovo určitě, synonymem spojení pochvalovat si je být spokojen.', 'Synonymem slova údajně je slovo prý, synonymem spojení pochvalovat si je stěžovat si.', 'Synonymem slova údajně je slovo určitě, synonymem spojení pochvalovat si je stěžovat si.'], 'A',
    'Údajně = prý. Pochvalovat si = být spokojen.'),
  mc('27', 'c2.4', `${SYN}Které tvrzení o přídavných jménech podtržených v textu je pravdivé?`,
    ['Jsou v různém pádě i v různém čísle.', 'Jsou ve stejném pádě i ve stejném čísle.', 'Jsou v různém pádě, ale ve stejném čísle.', 'Jsou ve stejném pádě, ale v různém čísle.'], 'C',
    'Vědcům (komu?) <b>zvědavým</b> = 3. pád mn. č. Spolupráci (čeho?) <b>jednotlivých</b> smyslů = 2. pád mn. č.'),
  mc('28', 'c3.6', '<b>Souvětí:</b> *****, který se konal na náměstí, přišlo přes tisíc lidí.<br>Kterou možnost je nutné doplnit, aby bylo souvětí gramaticky správné?',
    ['Koncert', 'Koncertu', 'Na koncert', 'Koncertem'], 'C',
    'Přišli (kam?) <b>na koncert</b>. Podmět je „lidí“ (přes tisíc lidí přišlo).'),
  txt('29', 'c4.5', 'Doplň do ustáleného spojení <b>přídavné jméno</b> ve správném tvaru.<br>Po prázdninách byl Petr jako *****: sám pozdravil, uklidil si pokoj a učil se.', ['vyměněný'], 'Být jako <b>vyměněný</b> = úplně se změnit.'),
  match('30', 'c2.7', 'Přiřaď k větným celkům (30.1–30.4) odpovídající tvrzení (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Podej mi prosím ten modrej hrnek.', 'B', '<b>modrej</b> → modrý (přídavné jméno).'],
    ['Včera jsme byli v kině s klukama ze třídy.', 'A', 's <b>klukama</b> → s kluky (podstatné jméno).'],
    ['Neboj se, vono to nějak dopadne.', 'C', '<b>vono</b> → ono (zájmeno).'],
    ['Hledal jsem tě všude, ale nemoh jsem tě najít.', 'E', '<b>nemoh</b> → nemohl (sloveso).'],
  ], ['V celku je nespisovná podoba podstatného jména.', 'V celku je nespisovná podoba přídavného jména.', 'V celku je nespisovná podoba zájmena.', 'V celku je nespisovná podoba číslovky.', 'V celku je nespisovná podoba slovesa.', 'V celku je nespisovná podoba příslovce.']),
]);
