// Test nanečisto z češtiny 17. Stejná stavba jako test 5, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const DOMA = vt('Výchozí texty k úlohám 2–4', `<b>TEXT 1</b><br>${verse(`(1) Doma voní chleba z trouby,
doma je teplo i v zimě,
doma mě nikdo nesoudí,
když přijdu domů smutný.

(2) Ve městě hučí auta,
lidé spěchají kolem,
nikdo se nezastaví,
nikdo se nezeptá.

(3) Proto se vracím rád
tam, kde svítí naše okno,
kde máma čeká s večeří
a pes mi skočí do náruče.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p><br><b>TEXT 2</b><br><b>Anafora</b> – stejné slovo se opakuje na začátku po sobě jdoucích veršů.`);

const SNEZKA = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Sněžka je s 1 603 metry nejvyšší horou Česka. Leží v Krkonoších na hranici s Polskem. Na vrcholu stojí kaple svatého Vavřince a moderní poštovna. Turisté obdivují výhled z vrcholu hory, <b>který</b> je za jasného počasí úchvatný.<br><b>(2)</b> Na Sněžku vede z Pece pod Sněžkou kabinková lanovka. Pěšky trvá výstup po turistickém značení asi tři hodiny. Počasí na vrcholu je velmi proměnlivé, i v létě tu může sněžit. Prý tu silný vítr fouká až třistakrát do roka.<br><b>(3)</b> Sněžka patří, stejně jako nižší Praděd, k nejnavštěvovanějším českým horám.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const KANOE = (extra = '') => vt('Výchozí texty k úlohám 17–22', `<b>TEXT 1</b><br><b>(1)</b> O prázdninách se Klára vydala s tátou na vodu. Půjčili si kánoi a vyrazili po řece. <u>Táta seděl vzadu a kormidloval.</u> Klára pádlovala vepředu a zpívala.<br><b>(2)</b> Za druhým jezem se řeka zúžila. Kánoe narazila na kámen a převrhla se. Klára se vynořila ***** vody a <b>hned</b> hledala tátu. Ten už stál po pás ve vodě a smál se: „Tak tohle jsme potřebovali, ne?“<br><b>(3)</b> <b>Mokří</b> a promrzlí dorazili do kempu. <u>Paní v recepci jim půjčila deky.</u> Večer seděli u ohně ***** ostatními vodáky a vyprávěli, jak se cvakli. Klára byla UNAVENÁ, ale ŠŤASTNÁ.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const SZ = '<br><b>TEXT 2</b><br>Předložka <b>s (se)</b> se pojí se 7. pádem (s kým, s čím).<br>Předložka <b>z (ze)</b> se pojí s 2. pádem (odkud, z čeho).';

const KOCKY = vt('Výchozí text k úlohám 24–27', 'Víte, proč kočky předou• Asi si myslíte, že jen z radosti• Vědci ale zjistili, že kočky předou i ve chvílích, kdy jsou nemocné nebo zraněné. Předení má prý hojivé účinky. Jemné chvění totiž může <b>urychlit</b> hojení kostí. Kočka předením také <b>přivolává</b> mláďata a sama se uklidňuje.<br>Zajímavé je, že velké kočky jako lev nebo tygr příst neumějí. Zato umějí řvát, což zase nedokáže kočka domácí. Vědci, <u>zaujatí</u> tímto rozdílem, zkoumají stavbu <u>kočičího</u> hrdla.');

export const CJN17 = test('cjn17', '17', 'Test nanečisto z češtiny 17', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.3', 'Ve které větě je chyba ve shodě přísudku s podmětem?',
    ['Ženy a muži tancovali.', 'Auta stála v koloně.', 'Mraky se rozplynuly.', 'Kamarádi z Brna přijely.'], 'D',
    'Kamarádi (mužský životný) → <b>přijeli</b>.'),
  mc('2', 'c5.2', `${DOMA}Které tvrzení o TEXTU 1 je pravdivé? (Řeš podle TEXTU 2.)`,
    ['Anafora je v první i ve druhé části.', 'Anafora je v první, nikoli však ve druhé části.', 'Anafora je ve druhé, nikoli však v první části.', 'Anafora není ani v první, ani ve druhé části.'], 'A',
    'První část: <b>doma</b> na začátku tří veršů. Druhá část: <b>nikdo</b> na začátku dvou veršů.'),
  mc('3', 'c5.4', `${DOMA}Které tvrzení odpovídá TEXTU 1?`,
    ['Ve městě se lidé nezastavují.', 'Mluvčí bydlí ve městě a domů nejezdí.', 'Doma je v zimě zima.', 'Pes mluvčího nemá rád.'], 'A',
    '„nikdo se nezastaví“.'),
  mc('4', 'c5.4', `${DOMA}Která možnost nejlépe vystihuje TEXT 1?`,
    ['Jde o neumělecký text, vyplývá z něj: Ve městě je lepší život.', 'Jde o umělecký text, vyplývá z něj: Ve městě je lepší život.', 'Jde o neumělecký text, vyplývá z něj: Mluvčí se nejlépe cítí doma.', 'Jde o umělecký text, vyplývá z něj: Mluvčí se nejlépe cítí doma.'], 'D',
    'Báseň = umělecký text; doma je teplo, voní chleba, čeká máma.'),
  match('5', 'c3.3', 'Přiřaď k tvrzením (5.1–5.3) odpovídající souvětí (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Souvětí ze dvou vět, vedlejší věta vyjadřuje čas.', 'A', '(Kdy?) <b>Než přišla máma</b>.'],
    ['Souvětí ze tří vět, všechny jsou hlavní.', 'B', 'Tři hlavní věty spojené čárkou a spojkou a.'],
    ['Souvětí ze dvou vět, vedlejší věta rozvíjí podstatné jméno.', 'C', 'Kniha (jaká?) <b>kterou jsem dostal</b>.'],
  ], ['Než přišla máma, uklidili jsme.', 'Petr zpíval, Jana hrála na klavír a babička poslouchala.', 'Kniha, kterou jsem dostal, je napínavá.', 'Řekl, že přijde.', 'Bylo teplo, ale foukalo.']),
  multi('6', 'c4.6', `${vt('Výchozí text k úloze 6', 'učitelka · lavička · prodavačka · houska · sousedka · tužka · ručička')}Vypiš tři slova, která označují <b>ženu</b> a vznikla od pojmenování muže příponou <b>-ka</b>.`, ['učitelka', 'prodavačka', 'sousedka'], 3,
    'učitel → <b>učitelka</b>, prodavač → <b>prodavačka</b>, soused → <b>sousedka</b>.'),
  yn('7', 'c6.1', `${SNEZKA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Sněžka leží na hranici s Polskem.', 'A', 'Přímo v textu.'],
    ['Na Sněžce nikdy nesněží v létě.', 'N', 'I v létě tu může sněžit.'],
    ['Na Sněžku vede lanovka z Pece pod Sněžkou.', 'A', 'Přímo v textu.'],
    ['Praděd je vyšší než Sněžka.', 'N', 'Praděd je nižší.'],
  ]),
  mc('8', 'c4.3', `${SNEZKA}Které tvrzení je pravdivé? (Posuzuj třetí část textu.)`,
    ['Výraz hora je nadřazený výrazu Sněžka, nikoli však výrazu Praděd.', 'Výraz Sněžka je podřazený výrazu Praděd.', 'Výraz hora je nadřazený výrazu Praděd, nikoli však výrazu Sněžka.', 'Výraz Sněžka je podřazený výrazu hora a výraz hora je nadřazený výrazu Praděd.'], 'D',
    'Sněžka i Praděd jsou druhy <b>hor</b>.'),
  mc('9', 'c6.2', `${SNEZKA}<b>Informace č. 1:</b> Na Sněžce fouká silný vítr až třistakrát do roka.<br><b>Informace č. 2:</b> Na vrcholu Sněžky stojí kaple.<br>Které tvrzení je pravdivé?`,
    ['Obě informace jsou podány jako zcela jisté.', 'Žádná z informací není podána jako zcela jistá.', 'Na rozdíl od informace č. 1 je informace č. 2 podána jako zcela jistá.', 'Na rozdíl od informace č. 2 je informace č. 1 podána jako zcela jistá.'], 'C',
    'U větru stojí <b>prý</b>.'),
  mc('10', 'c6.5', `${SNEZKA}Které tvrzení o tučně vyznačeném zájmenu <i>který</i> je pravdivé?`,
    ['Už ze tvaru zájmena je jasné, že odkazuje ke slovu výhled.', 'Už ze tvaru zájmena je jasné, že odkazuje ke slovu vrchol.', 'Tvar zájmena nerozhodne, podle smyslu odkazuje ke slovu výhled.', 'Tvar zájmena nerozhodne, podle smyslu odkazuje ke slovu vrchol.'], 'C',
    'Výhled i vrchol jsou mužského rodu, tvar <i>který</i> sedí na obě. Úchvatný je <b>výhled</b>.'),
  multi('11', 'c2.2', `${SNEZKA}Vypiš z druhé části textu tři podstatná jména <b>rodu středního</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['značení', 'počasí', 'létě'], 3,
    '<b>značení</b>, <b>počasí</b>, <b>létě</b> (léto). Pec, lanovka, hodina jsou rodu ženského.'),
  yn('12', 'c1.1', 'Rozhodni o každé větě, zda je zapsána pravopisně správně (ANO), nebo ne (NE).', [
    ['Babička nám uvařila bramborový guláš.', 'A', 'Správně.'],
    ['Na lyžích jsme sjeli celý svah.', 'A', 'lyže – vyjmenované slovo.'],
    ['Mlinář vozil mouku do pekárny.', 'N', 'Správně <b>mlynář</b> (mlýn).'],
    ['Pes vyl a zlobyl celou noc.', 'N', 'Správně <b>zlobil</b>.'],
  ]),
  txt('13.1', 'c2.4', `${vt('Výchozí text k úloze 13', 'Děkuji všem ***** sousedům za pomoc. O ••••• kole snil celý rok.')}Napiš náležitý tvar slova <b>ochotný</b> na první vynechané místo.`, ['ochotným'], 'Sousedům (jakým?) <b>ochotným</b>.'),
  txt('13.2', 'c2.4', `${vt('Výchozí text k úloze 13', 'Děkuji všem ***** sousedům za pomoc. O ••••• kole snil celý rok.')}Napiš náležitý tvar slova <b>nový</b> na druhé vynechané místo.`, ['novém'], 'O (jakém?) <b>novém</b> kole.'),
  ord('14', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Hned druhý den jsme proto s tátou koupili prkna, hřebíky a barvu.',
    'Netrvalo dlouho a do budky se nastěhovaly sýkorky. Na jaře v ní vyvedly šest mláďat.',
    'V zimě jsme si všimli, že na naší zahradě nemají ptáci kde hnízdit.',
    'Pak jsme prkna nařezali podle plánku a stloukli je k sobě.',
    'Nakonec jsme budku natřeli na zeleno a pověsili ji na starou jabloň.',
    'Táta navrhl, že jim vyrobíme ptačí budku.',
  ], 'CFADEB', 'Ptáci nemají kde hnízdit (C) → návrh (F) → nákup (A) → stloukli (D) → natřeli, pověsili (E) → sýkorky (B).'),
  multi('15', 'c1.7', `${vt('Výchozí text k úloze 15', 'O víkendu jsme s Honzou a Petrem hráli na hřišti fotbal. Najednou se přihnala bouřka a začalo strašně pršet. Schovali jsme se pod střechu u šaten, ale stejně jsme byly mokří až na kost. Když přestalo pršet, hřiště bylo plné kaluží. Domu jsme se vrátili celí ušpinění. Mamka se nejdřív zlobyla, ale pak se začala smát. Do večera jsme si sušily boty.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['byli', 'domů', 'zlobila', 'sušili'], 4,
    '<b>byli</b>, <b>sušili</b> (kluci → -li), <b>domů</b>, <b>zlobila</b>.'),
  mc('16', 'c6.6', `${vt('Výchozí text k úloze 16', 'Ve čtvrtek 12. května se na naší škole konal sportovní den. Zúčastnilo se ho přes tři sta žáků. Soutěžilo se v běhu, skoku do dálky a v hodu míčkem. Nejvíc bodů získala třída 7. B, která vyhrála dort. Akce se vydařila, pršet začalo až po skončení.')}Které hodnocení nejlépe odpovídá textu?`,
    ['Napsal jsi zprávu. Uvádíš, kdy a kde se akce konala, co se dělo i jak dopadla.', 'Napsal jsi pozvánku. Chybí ale datum akce.', 'Napsal jsi líčení. Používáš hodně přirovnání.', 'Napsal jsi zprávu, ale chybí v ní, kdy se akce konala.'], 'A',
    'Zpráva: kdy (12. května), kde (škola), co, výsledek. Datum v textu je.'),
  yn('17', 'c6.1', `${KANOE()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Klára seděla v kánoi vzadu.', 'N', 'Vzadu seděl táta.'],
    ['Kánoe se převrhla za druhým jezem.', 'A', 'Přímo v textu.'],
    ['Táta byl po převržení vyděšený.', 'N', 'Smál se.'],
    ['V kempu dostali deky.', 'A', 'Půjčila jim je paní v recepci.'],
  ]),
  txt('18.1', 'c3.2', `${KANOE()}Z prvního podtrženého úseku vypiš <b>příslovečné určení místa</b>.`, ['vzadu'], 'Seděl (kde?) <b>vzadu</b>.'),
  txt('18.2', 'c3.2', `${KANOE()}Z druhého podtrženého úseku vypiš <b>předmět ve 4. pádě</b>.`, ['deky'], 'Půjčila (koho, co?) <b>deky</b>. „Jim“ je předmět ve 3. pádě.'),
  mc('19', 'c1.7', `${KANOE(SZ)}Co patří na vynechaná místa (*****) v TEXTU 1? (Řeš podle TEXTU 2.)`,
    ['Na obě místa patří s.', 'Na obě místa patří z.', 'Na první místo z, na druhé s.', 'Na první místo s, na druhé z.'], 'C',
    'Vynořila se (odkud?) <b>z</b> vody – 2. pád. Seděli (s kým?) <b>s</b> ostatními – 7. pád.'),
  mc('20', 'c6.5', `${KANOE()}Kdo v TEXTU 1 říká: „Tak tohle jsme potřebovali, ne?“`,
    ['Klára', 'táta', 'paní v recepci', 'jiný vodák'], 'B',
    'Táta stál ve vodě a smál se.'),
  mc('21', 'c4.2', `${KANOE()}Ve které dvojici jsou slova <b>antonyma</b>?`,
    ['unavená – vyčerpaná', 'šťastná – spokojená', 'promrzlí – zmrzlí', 'unavená – odpočatá'], 'D',
    'Unavená × <b>odpočatá</b>. Ostatní dvojice jsou synonyma.'),
  mc('22', 'c2.1', `${KANOE()}Které tvrzení o slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['Slovo <i>mokří</i> je příslovce.', 'Slovo <i>hned</i> je příslovce.', 'Slovo <i>hned</i> je spojka.', 'Slovo <i>mokří</i> je podstatné jméno.'], 'B',
    'Hledala (kdy?) <b>hned</b> → příslovce. Mokří je přídavné jméno.'),
  mc('23', 'c3.6', 'Ve kterém souvětí <b>není</b> správně zapsána interpunkce?',
    ['Kdo dřív přijde, ten dřív mele.', 'Nevím, jestli to zvládnu.', 'Moje sestra, která studuje v Brně, přijede v pátek.', 'Protože pršelo zůstali jsme doma.'], 'D',
    'Chybí čárka: Protože pršelo<b>,</b> zůstali jsme doma.'),
  yn('24', 'c6.1', `${KOCKY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Kočky předou jen z radosti.', 'N', 'Předou i nemocné nebo zraněné.'],
    ['Kočka předením přivolává mláďata.', 'A', 'Přímo v textu.'],
    ['Lev umí příst.', 'N', 'Velké kočky příst neumějí.'],
    ['Kočka domácí neumí řvát.', 'A', '„což zase nedokáže kočka domácí“'],
  ]),
  mc('25', 'c3.6', `${KOCKY}Které tvrzení o dvou vynechaných místech (•) v první části textu je pravdivé?`,
    ['Na obě místa patří otazník.', 'Na žádné z míst nepatří otazník.', 'Otazník patří pouze na první místo.', 'Otazník patří pouze na druhé místo.'], 'C',
    '„Víte, proč kočky předou?“ je otázka. „Asi si myslíte, že jen z radosti.“ je oznamovací věta.'),
  mc('26', 'c4.2', `${KOCKY}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova urychlit je zrychlit, synonymem slova přivolává je volá k sobě.', 'Synonymem slova urychlit je zpomalit, synonymem slova přivolává je volá k sobě.', 'Synonymem slova urychlit je zrychlit, synonymem slova přivolává je odhání.', 'Synonymem slova urychlit je zpomalit, synonymem slova přivolává je odhání.'], 'A',
    'Urychlit = <b>zrychlit</b>; přivolávat = <b>volat k sobě</b>.'),
  mc('27', 'c2.4', `${KOCKY}Které tvrzení o přídavných jménech podtržených v textu je pravdivé?`,
    ['Jsou v různém pádě i v různém čísle.', 'Jsou ve stejném pádě i ve stejném čísle.', 'Jsou v různém pádě, ale ve stejném čísle.', 'Jsou ve stejném pádě, ale v různém čísle.'], 'A',
    'Vědci (jací?) <b>zaujatí</b> = 1. pád mn. č. Hrdla (jakého?) <b>kočičího</b> = 2. pád j. č.'),
  mc('28', 'c3.1', '<b>Souvětí:</b> *****, který jsem si koupil v létě, se mi rozbil po týdnu.<br>Kterou možnost je nutné doplnit, aby bylo souvětí gramaticky správné?',
    ['Mobil', 'Mobilu', 'Na mobil', 'S mobilem'], 'A',
    'Co se rozbilo? <b>Mobil</b> – podmět v 1. pádě.'),
  txt('29', 'c4.5', 'Doplň chybějící slovo do ustáleného spojení (1 slovo):<br>Té úloze vůbec nerozumím, je to pro mě španělská *****.', ['vesnice'], 'Španělská <b>vesnice</b> = něco nesrozumitelného.'),
  match('30', 'c2.7', 'Přiřaď k větám (30.1–30.4) odpovídající tvrzení (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Dej mi ten velkej kus.', 'B', '<b>velkej</b> → velký (přídavné jméno).'],
    ['Přijeli jsme se dvouma autobusy.', 'D', '<b>dvouma</b> → dvěma (číslovka).'],
    ['Řekni mi to vodpoledne.', 'F', '<b>vodpoledne</b> → odpoledne (příslovce).'],
    ['Tuhle knížku už sem četl.', 'E', '<b>sem</b> → jsem (sloveso).'],
  ], ['V celku je nespisovná podoba podstatného jména.', 'V celku je nespisovná podoba přídavného jména.', 'V celku je nespisovná podoba zájmena.', 'V celku je nespisovná podoba číslovky.', 'V celku je nespisovná podoba slovesa.', 'V celku je nespisovná podoba příslovce.']),
]);
