// Test nanečisto z češtiny 14. Stejná stavba jako test 2, nové texty a úlohy.
import { match, mc, multi, ord, tbl, test, txt, verse, vt, yn, zsd } from './kit';

const VLAK = vt('Výchozí text k úlohám 3–4', `${verse(`(1) Vlak jede nocí, kola klapou,
za oknem spí celý kraj,
jen lampy u trati se ptají:
„Kam jedeš, kdo tě čeká, vlaku, kam?“

(2) A vlak jim neodpoví,
jen zahouká a jede dál,
tam, kde na nádraží stojí
někdo, kdo by rád nás uviděl.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const KAKAO = vt('Výchozí text k úlohám 7–12', `<b>(1)</b> Čokoláda se vyrábí z kakaových bobů. Kakaovník roste jen v teplých oblastech kolem rovníku, nejvíc v západní Africe. Jeho plody jsou velké, podlouhlé a uvnitř mají třicet až padesát semen, <b>kterým</b> se říká boby.<br><b>(2)</b> Boby se nejprve nechají několik dní kvasit, pak se suší na slunci. Teprve potom získají typickou vůni. V továrně se pražené boby rozdrtí a vznikne hustá hmota. Smícháním s cukrem a mlékem se z ní vyrobí mléčná čokoláda.<br><b>(3)</b> Staří Mayové pili kakao jako hořký nápoj s chilli papričkami. Do Evropy se kakao dostalo v 16. století a teprve tady ho začali lidé sladit.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const PSI = vt('Výchozí text k úlohám 19–23', `<b>(1)</b> Babička Věra si po dědově smrti pořídila z útulku psa. Jmenoval se Bobík, byl malý, chlupatý a měl jedno ucho nahoře a druhé dole. V útulku o něj nikdo nestál, protože byl už starý.<br><b>(2)</b> Bobík se brzy stal babiččiným stínem. Chodil s ní na nákup, do parku i k doktorovi. Když babička večer pletla, ležel jí u nohou a <b>chrápal</b>. „Je to můj nejlepší společník,“ říkávala sousedkám.<br><b>(3)</b> Jednou v zimě babička uklouzla na zledovatělém chodníku a nemohla vstát. Bobík tak dlouho štěkal, až přiběhl soused. Ten zavolal sanitku. Babička si zlomila nohu, ale za měsíc už zase chodila s Bobíkem do parku.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const HLAS = vt('Výchozí text k úlohám 26–28', 'Mnoho lidí nesnáší svůj hlas z nahrávky. Zní jim cize, výš a hůř, než ho znají. Má to jednoduché vysvětlení. Když mluvíme, slyšíme se dvěma cestami: zvuk k nám přichází vzduchem a zároveň přes kosti lebky. Kosti přenášejí hlavně hluboké tóny, a proto se sami slyšíme hlubší. Nahrávka zachytí jen zvuk ze vzduchu, tedy to, jak nás slyší ostatní. Nemusíme se ale bát: ostatní lidé jsou na náš „skutečný“ hlas zvyklí a nic zvláštního na něm neslyší.');

export const CJN14 = test('cjn14', '14', 'Test nanečisto z češtiny 14', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.3', 'Ve které větě je chyba ve shodě přísudku s podmětem?',
    ['Ptáci odletěli na jih.', 'Kytky v zahradě rozkvetly.', 'Chlapci a dívky tančili.', 'Vlci vyli celou noc a ovce se třásli.'], 'D',
    'Ovce (ženský rod) → <b>třásly</b>.'),
  mc('2', 'c2.7', 'Ve které větě je <b>spisovný</b> tvar?',
    ['Přišel s velkejma botama.', 'Mám dva bratry.', 'Lidi se smáli.', 'Viděl jsem to na vlastní voči.'], 'B',
    'A: s velkýma botama → velkými botami, C: lidé se smáli, D: oči.'),
  mc('3', 'c5.4', `${VLAK}Které tvrzení odpovídá výchozímu textu?`,
    ['Vlak jede ve dne.', 'Lampy se vlaku ptají, kam jede.', 'Vlak lampám odpoví, že jede domů.', 'Na nádraží nikdo nečeká.'], 'B',
    '„lampy u trati se ptají: Kam jedeš…“. Vlak neodpoví, na nádraží někdo stojí.'),
  mc('4', 'c2.1', `${VLAK}Které tvrzení o slovech z výchozího textu je pravdivé?`,
    ['Slovo <i>nocí</i> je příslovce.', 'Slovo <i>dál</i> je příslovce.', 'Slovo <i>kdo</i> je spojka.', 'Slovo <i>celý</i> je zájmeno.'], 'B',
    'Jede (kam?) <b>dál</b> → příslovce. Nocí je podstatné jméno, kdo zájmeno.'),
  txt('5.1', 'c4.6', 'Napiš <b>kořen</b> slova <b>podzemní</b>.', ['zem'], 'pod-<b>zem</b>-n-í.'),
  txt('5.2', 'c4.6', 'Napiš <b>příponu</b> slova <b>učitel</b> (bez koncovky).', ['tel', '-tel', 'itel', '-itel'], 'uč-<b>itel</b> / uči-<b>tel</b>.'),
  match('6', 'c2.6', 'Přiřaď k tvrzením (6.1–6.3) odpovídající trojici sloves (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Všechna slovesa jsou ve 2. osobě čísla množného.', 'B', 'vy píšete, vy jste šli, vy budete číst.'],
    ['Všechna slovesa jsou v čase budoucím.', 'E', 'přijdu, budu číst, uvidíme.'],
    ['Všechna slovesa jsou v infinitivu.', 'C', 'psát, číst, jít.'],
  ], ['píšu, čtu, jdu', 'píšete, šli jste, budete číst', 'psát, číst, jít', 'piš, čti, jdi', 'přijdu, budu číst, uvidíme']),
  yn('7', 'c6.1', `${KAKAO}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Kakaovník roste nejvíc v západní Africe.', 'A', 'Přímo v textu.'],
    ['Boby se po sklizni hned praží.', 'N', 'Nejprve kvasí, pak se suší.'],
    ['Mayové pili kakao slazené.', 'N', 'Pili ho hořké s chilli.'],
    ['Kakao začali sladit až Evropané.', 'A', '„teprve tady ho začali lidé sladit“'],
  ]),
  txt('8.1', 'c3.5', `${KAKAO}Napiš spojku, která v souvětí <i>Boby se nejprve nechají několik dní kvasit, pak se suší na slunci</i> může nahradit čárku, aniž se změní význam (1 slovo).`, ['a'], 'Poměr slučovací: <b>a</b> pak se suší.'),
  txt('8.2', 'c3.3', `${KAKAO}Kolik vět obsahuje první souvětí třetí části textu? Napiš číslo.`, ['1', 'jedna'], '<i>Staří Mayové pili kakao jako hořký nápoj s chilli papričkami.</i> – jediné sloveso → <b>1</b> (je to věta jednoduchá).'),
  mc('9', 'c6.4', `${KAKAO}Kam by v textu nejlépe patřila věta <i>Z jednoho stromu se tak ročně získá jen asi kilogram čokolády.</i>?`,
    ['na začátek první části', 'na konec první části', 'na začátek třetí části', 'na konec třetí části'], 'B',
    'Navazuje na plody a semena (boby) na konci první části.'),
  mc('10', 'c6.3', `${KAKAO}Která možnost nejlépe vystihuje téma druhé části textu?`,
    ['kde roste kakaovník', 'jak se z bobů vyrábí čokoláda', 'jak pili kakao Mayové', 'kolik stojí čokoláda'], 'B',
    'Kvašení, sušení, pražení, drcení, míchání.'),
  mc('11', 'c4.3', `${KAKAO}Které tvrzení je pravdivé?`,
    ['Výraz sladkost je nadřazený výrazu čokoláda.', 'Výraz čokoláda je nadřazený výrazu sladkost.', 'Výrazy hořký a sladký jsou synonyma.', 'Výraz plod je podřazený výrazu bob.'], 'A',
    'Čokoláda je druh <b>sladkosti</b>. Hořký × sladký jsou antonyma.'),
  mc('12', 'c2.1', `${KAKAO}Kterým slovním druhem je tučně vyznačené slovo <i>kterým</i>?`,
    ['spojka', 'zájmeno', 'číslovka', 'přídavné jméno'], 'B',
    '<b>který</b> je vztažné zájmeno.'),
  yn('13', 'c3.6', 'Rozhodni o každém souvětí, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Ráno pršelo, ale odpoledne se vyjasnilo.', 'A', 'Před <b>ale</b> čárka.'],
    ['Zeptal se mě, kolik je hodin.', 'A', 'Správně.'],
    ['Přinesl jablka, hrušky, a švestky.', 'N', 'Před <b>a</b> ve výčtu čárka nepatří.'],
    ['Řekl, že nepřijde protože je nemocný.', 'N', 'Chybí čárka: …nepřijde<b>,</b> protože.'],
  ]),
  ord('14', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Celou noc pršelo a ráno byla louka plná kaluží.',
    'Hned vedle něj ležel i malý žabák, asi jeho syn. Oba se vyhřívali na slunci.',
    'Když jsme s Kubou šli ráno do školy, vybrali jsme si cestu přes louku.',
    'U jedné kaluže seděl velký zelený žabák a nehýbal se.',
    'Kuba se k nim sehnul, ale žabáci skočili do vody a byli pryč.',
    'Kvůli nim jsme přišli do školy pozdě, ale stálo to za to.',
  ], 'ACDBEF', 'Pršelo (A) → šli přes louku (C) → žabák (D) → malý žabák vedle (B) → skočili do vody (E) → pozdě do školy (F).'),
  zsd('15', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['Do naší třídy přišla po prázdninách nová spolužačka z Brna.', ['spolužačka'], ['přišla'], 'Kdo přišel? <b>spolužačka</b>.'],
    ['Všechny lavice v učebně fyziky byly natřeny novou barvou.', ['lavice'], ['byly natřeny'], 'Co bylo natřeno? <b>lavice</b>. Přísudek <b>byly natřeny</b>.'],
  ]),
  mc('16', 'c6.7', `${vt('Výchozí text k úloze 16', tbl([['Spoj', 'Odjezd z Brna', 'Příjezd do Prahy', 'Cena'], ['autobus', '7:00', '9:30', '250 Kč'], ['vlak R', '7:15', '10:00', '320 Kč'], ['vlak EC', '8:00', '10:30', '450 Kč']]))}Které tvrzení odpovídá tabulce?`,
    ['Nejrychlejší je vlak R.', 'Autobus i vlak EC jedou stejně dlouho.', 'Nejlevnější je vlak EC.', 'Vlak R přijede do Prahy první.'], 'B',
    'Autobus 7:00–9:30 a EC 8:00–10:30: oba <b>2,5 hodiny</b>. Vlak R jede 2 h 45 min.'),
  mc('17', 'c2.7', 'Ve které větě je chyba v tvaru slova?',
    ['Přišli jsme se dvěma kamarády.', 'Mezi lidmi bylo dusno.', 'Nevěřil jsem svým očím.', 'Hrál si s malejma dětma.'], 'D',
    'Spisovně: s malými dětmi.'),
  multi('18', 'c1.7', `${vt('Výchozí text k úloze 18', 'Minulý týden jsme měli ve škole projektový den. Rozdělily jsme se do skupin a každá skupina zkoumala jinou rostlinu. Naše skupina měla lípu. Zjistili jsme, že lípa je naším národním stromem a že může žít i tysíc let. Pak jsme kreslily plakát a ostatním ho představili. Paní učitelka nás pochválila, že jsme pracovaly skvěle.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru). (Třída je smíšená.)`, ['rozdělili', 'tisíc', 'kreslili', 'pracovali'], 4,
    '<b>rozdělili, kreslili, pracovali</b> (smíšená skupina → -li), <b>tisíc</b>.'),
  yn('19', 'c6.1', `${PSI}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Bobík byl v útulku jako štěně.', 'N', 'Byl už starý.'],
    ['Bobík chodil s babičkou i k lékaři.', 'A', '„do parku i k doktorovi“'],
    ['Sanitku zavolal soused.', 'A', 'Přímo v textu.'],
    ['Babička si zlomila ruku.', 'N', 'Zlomila si nohu.'],
  ]),
  txt('20.1', 'c2.2', `${PSI}Napiš, ve kterém pádě je slovo <i>chodníku</i> ve třetí části textu. Napiš číslo.`, ['6', '6.'], 'Na (kom, čem?) <b>chodníku</b> – 6. pád.'),
  txt('20.2', 'c2.4', `${PSI}Napiš 2. stupeň přídavného jména <b>starý</b>.`, ['starší'], 'starý – <b>starší</b> – nejstarší.'),
  mc('21', 'c6.1', `${PSI}Proč o Bobíka v útulku nikdo nestál?`,
    ['Byl zlý.', 'Byl už starý.', 'Byl moc velký.', 'Neustále štěkal.'], 'B',
    '„nikdo nestál, protože byl už starý“.'),
  mc('22', 'c4.2', `${PSI}Co znamená slovo <i>chrápal</i> v textu?`,
    ['štěkal', 'oddychoval nahlas ve spánku', 'vrčel', 'skákal'], 'B',
    'Chrápat = nahlas oddychovat ve spánku.'),
  mc('23', 'c6.5', `${PSI}Co v textu znamená, že se Bobík stal <i>babiččiným stínem</i>?`,
    ['Bál se slunce.', 'Chodil s babičkou všude.', 'Byl černý.', 'Schovával se před babičkou.'], 'B',
    'Stín je pořád s námi → Bobík chodil s babičkou všude.'),
  mc('24', 'c1.5', 'Ve které možnosti jsou obě slova zapsána pravopisně správně?',
    ['pjena – zjevit', 'mňe – oběť', 'vjezd – sběhnout', 'objet – rozumňe'], 'C',
    'Správně <b>vjezd</b> (v + jezd) a <b>sběhnout</b>. Chyby: pjena → pěna, mňe → mně, rozumňe → rozumně.'),
  multi('25', 'c4.6', `${vt('Výchozí text k úloze 25', 'nádraží · přístav · vodopád · zahrada · podvod · bezvadný · listonoš · rybník · velryba')}Vypiš tři slova, která jsou <b>složená</b> (vznikla spojením dvou slovních základů).`, ['listonoš', 'velryba', 'vodopád'], 3,
    '<b>listonoš</b> (list + nosit), <b>velryba</b> (velká + ryba), <b>vodopád</b> (voda + padat). Bezvadný a podvod mají jen předponu.'),
  yn('26', 'c6.1', `${HLAS}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Svůj hlas slyšíme i přes kosti lebky.', 'A', 'Dvěma cestami: vzduchem a přes kosti.'],
    ['Sami sebe slyšíme vyšší, než ve skutečnosti zníme.', 'N', 'Slyšíme se hlubší.'],
    ['Nahrávka zachytí hlas tak, jak ho slyší ostatní.', 'A', 'Přímo v textu.'],
    ['Ostatním lidem zní náš hlas zvláštně.', 'N', 'Nic zvláštního na něm neslyší.'],
  ]),
  mc('27', 'c3.4', `${HLAS}Jaká je vedlejší věta v souvětí <i>Když mluvíme, slyšíme se dvěma cestami</i>?`,
    ['příslovečná časová', 'příslovečná příčinná', 'předmětná', 'přívlastková'], 'A',
    'Slyšíme se (kdy?) <b>když mluvíme</b> → časová.'),
  mc('28', 'c6.3', `${HLAS}Co je hlavním cílem textu?`,
    ['vysvětlit, proč nám náš hlas z nahrávky zní cize', 'naučit čtenáře zpívat', 'popsat stavbu lebky', 'přesvědčit čtenáře, aby se nenahrával'], 'A',
    'Text vysvětluje příčinu jevu.'),
  mc('29', 'c4.5', 'Co znamená ustálené spojení <i>mít hlavu v oblacích</i>?',
    ['být hodně vysoký', 'být zasněný a nepozorný', 'mít bolest hlavy', 'být velmi chytrý'], 'B',
    'Mít hlavu v oblacích = snít, nevnímat skutečnost.'),
  match('30', 'c5.2', 'Přiřaď k ukázkám (30.1–30.4) básnický prostředek, který obsahují (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Lampy u trati se ptají.', 'B', 'Lampy se ptají jako lidé = zosobnění.'],
    ['Byl silný jako medvěd.', 'A', '<b>jako</b> medvěd = přirovnání.'],
    ['Šel, šel, šel, až došel.', 'D', 'Opakování slova.'],
    ['Pod oknem kvete růže, / na nebi letí čápi, / kdo se moc nebojí, / ten se taky trápí.', 'E', 'Shoda konců veršů (čápi – trápí) = rým.'],
  ], ['přirovnání', 'zosobnění', 'básnický přívlastek', 'opakování slova', 'rým']),
]);
