// Test nanečisto z češtiny 13. Stejná stavba jako test 1, nové texty a úlohy.
import { match, mc, multi, ord, tbl, test, txt, verse, vt, yn, zsd } from './kit';

const MORE = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Poprvé jsem viděl moře,
modré, velké, bez konce,
vlny běžely mi k nohám
jako psi, co vítají.

(2) Táta řekl: „Tak co, synku?“
Já jen stál a nevěděl,
co se říká, když je člověk
malý jako zrnko písku.

(3) Večer jsem si do kapsy
schoval mušli bílou,
abych doma v zimě slyšel,
jak moře šumí.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const HRADY = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Hrad Bouzov na Olomoucku vypadá jako z pohádky. Ne náhodou: natáčela se tu řada filmových pohádek. Hrad vznikl ve 14. století, svou dnešní podobu ale získal až na začátku 20. století. Tehdy ho nechal přestavět řád německých rytířů.<br><b>(2)</b> Přestavba trvala dvanáct let. Architekt chtěl, aby hrad vypadal jako ze středověkých obrázků. Přidal proto věže, cimbuří a padací most. Uvnitř však zavedl elektřinu, ústřední topení i výtah, což byla na tehdejší dobu velká vymoženost a mnohé hosty to překvapilo.<br><b>(3)</b> Dnes Bouzov ročně navštíví přes sto tisíc lidí. Nejoblíbenější je prohlídka, při níž se návštěvníci dostanou do hradní kuchyně a zbrojnice.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const TRENINK = vt('Výchozí text k úlohám 19–24', `<b>(1)</b> Marek hrál hokej od šesti let. Trénoval čtyřikrát týdně, jezdil na zápasy a sbíral medaile. Letos ho ale hokej přestal bavit. Na trénink chodil <b>pozdě</b> a doma se vymlouval na bolest hlavy.<br><b>(2)</b> Jednou ho po tréninku zastavil trenér. „Marku, něco se děje. Hraješ, jako by tě to nebavilo.“ Marek chvíli mlčel a pak přiznal, že by radši chodil na šachy.<br><b>(3)</b> Čekal, že se trenér rozzlobí. <u>Ten se ale jen usmál.</u> „Víš, já jsem taky v tvém věku chtěl hrát na kytaru. Táta mi to nedovolil a dodnes toho lituju. <u>Zkus to, hokej ti neuteče.</u>“<br><b>(4)</b> Doma Marek s obavami všechno řekl rodičům. K jeho <b>úžasu</b> mu táta podal ruku: „Hlavně ať tě to baví.“<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const SOL = vt('Výchozí text k úlohám 25–28', 'Sůl patří k nejstarším kořením. Ve středověku byla tak drahá, že se jí říkalo bílé zlato. Kudy se vozila, tudy vedly obchodní stezky. Jedna z nich, Zlatá stezka, spojovala Pasov s Prachaticemi.<br>Dnes je sůl levná a jíme jí <b>příliš mnoho</b>. Lékaři doporučují nejvýše pět gramů denně, to je asi jedna čajová lžička. Většina lidí ale sní dvakrát víc. Nejvíc soli přitom nesypeme ze slánky, ale je skrytá v pečivu, uzeninách a sýrech. Kdo chce jíst zdravěji, měl by číst údaje na obalech.');

export const CJN13 = test('cjn13', '13', 'Test nanečisto z češtiny 13', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.1', 'Ve které možnosti je slovo zapsáno <b>s pravopisnou chybou</b>?',
    ['slyšet', 'zlobyvý', 'pýchavka', 'mlýnek'], 'B',
    'Správně <b>zlobivý</b> – přípona -ivý.'),
  mc('2', 'c5.4', `${MORE}Které tvrzení odpovídá výchozímu textu?`,
    ['Mluvčí viděl moře už mnohokrát.', 'Mluvčí se cítil u moře velmi malý.', 'Táta zakázal brát si mušle domů.', 'Mluvčí si odvezl domů kamínek.'], 'B',
    '„malý jako zrnko písku“. Moře viděl poprvé, odvezl si mušli.'),
  mc('3', 'c5.4', `${MORE}Proč si mluvčí schoval mušli?`,
    ['Chtěl ji prodat.', 'Chtěl ji dát tátovi.', 'Chtěl si doma připomínat moře.', 'Mušle se mu nelíbila.'], 'C',
    '„abych doma v zimě slyšel, jak moře šumí“.'),
  mc('4', 'c5.3', `${MORE}Které tvrzení o výchozím textu je pravdivé?`,
    ['Jde o lyrickou báseň, ve které mluvčí vyjadřuje své pocity.', 'Jde o bajku, ve které vystupují zvířata.', 'Jde o pohádku psanou v próze.', 'Jde o drama psané v dialozích.'], 'A',
    'Verše a pocity mluvčího → <b>lyrika</b>.'),
  match('5', 'c2.6', 'Přiřaď k větám (5.1–5.3) tvrzení o podtrženém slovese (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Zítra <u>pojedeme</u> k babičce.', 'D', 'Pojedeme = budoucí čas, 1. osoba mn. č.'],
    ['<u>Zavři</u> prosím okno.', 'A', 'Rozkazovací způsob.'],
    ['Kdybych měl čas, <u>pomohl bych</u> ti.', 'B', 'Podmiňovací způsob.'],
  ], ['Sloveso je v rozkazovacím způsobu.', 'Sloveso je v podmiňovacím způsobu.', 'Sloveso je v čase minulém.', 'Sloveso je v čase budoucím.', 'Sloveso je v infinitivu.']),
  multi('6', 'c2.7', `${vt('Výchozí text k úloze 6', 'S Pavlem sme se potkali na nádraží. Měl novej batoh a v ruce držel lístky. Vlak už stál na koleji, tak jsme rychle naskočili a sedli si k voknu.')}Vypiš z textu tři slova, která <b>nejsou spisovná</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['sme', 'novej', 'voknu'], 3,
    '<b>sme</b> → jsme, <b>novej</b> → nový, <b>voknu</b> → oknu.'),
  yn('7', 'c6.1', `${HRADY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Hrad Bouzov vznikl ve 14. století.', 'A', 'Přímo v textu.'],
    ['Dnešní podobu získal hrad ve středověku.', 'N', 'Až na začátku 20. století.'],
    ['Při přestavbě dostal hrad výtah.', 'A', 'Elektřinu, topení i výtah.'],
    ['Hrad ročně navštíví přes milion lidí.', 'N', 'Přes sto tisíc.'],
  ]),
  multi('8', 'c4.6', `${HRADY}Vypiš z druhé části textu dvě slova, která mají <b>předponu pře-</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['přestavba', 'překvapilo'], 2,
    '<b>pře</b>-stavba, <b>pře</b>-kvapilo. Pozor: <i>přidal</i> má předponu při-.'),
  mc('9', 'c4.2', `${HRADY}Které slovo je v kontextu textu <b>synonymem</b> slova <i>vymoženost</i>?`,
    ['výmluva', 'novinka', 'chyba', 'zbytečnost'], 'B',
    'Vymoženost = něco nového a užitečného, <b>novinka</b>.'),
  mc('10', 'c3.4', `${HRADY}Jaká je vedlejší věta v souvětí <i>Architekt chtěl, aby hrad vypadal jako ze středověkých obrázků</i>?`,
    ['podmětná', 'předmětná', 'přívlastková', 'příslovečná místní'], 'B',
    'Chtěl (co?) <b>aby hrad vypadal…</b> → předmětná.'),
  mc('11', 'c4.3', `${HRADY}Které tvrzení je pravdivé?`,
    ['Výraz stavba je nadřazený výrazu hrad.', 'Výraz věž je nadřazený výrazu hrad.', 'Výraz hrad je podřazený výrazu věž.', 'Výrazy hrad a zámek jsou antonyma.'], 'A',
    'Hrad je druh <b>stavby</b>. Věž je část hradu.'),
  zsd('12', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['V létě se na zahradě u babičky scházejí všichni bratranci a sestřenice.', ['bratranci a sestřenice', 'bratranci, sestřenice', 'bratranci sestřenice'], ['se scházejí', 'scházejí se'], 'Kdo se schází? <b>bratranci a sestřenice</b> (několikanásobný podmět).'],
    ['Nový trenér našeho týmu je bývalý reprezentant.', ['trenér'], ['je reprezentant'], 'Podmět <b>trenér</b>, přísudek se sponou <b>je reprezentant</b>.'],
  ]),
  yn('13', 'c3.6', 'Rozhodni o každém souvětí, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Psala mi, že dorazí až zítra.', 'A', 'Správně.'],
    ['Až skončí film půjdeme spát.', 'N', 'Chybí čárka: …film<b>,</b> půjdeme.'],
    ['Koupili jsme chleba, mléko a máslo.', 'A', 'Před <b>a</b> ve výčtu se čárka nepíše.'],
    ['Kluk, který sedí v první lavici je můj bratr.', 'N', 'Chybí čárka: …lavici<b>,</b> je.'],
  ]),
  txt('14.1', 'c2.7', 'Napiš spisovný tvar: Hráli jsme si s <b>dětma</b>.', ['dětmi'], 'S <b>dětmi</b>.'),
  txt('14.2', 'c2.7', 'Napiš spisovný tvar: Dneska jsem nemoh přijít (napiš spisovně podtržené sloveso <b>nemoh</b>).', ['nemohl'], 'Spisovně <b>nemohl</b>.'),
  ord('15', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Zjistila, že tam ztratila klíče od bytu. Teď nemohla domů.',
    'Zavolala tedy mámě, která byla v práci. Ta slíbila, že hned přijede.',
    'Lenka se vracela ze školy a u domu sáhla do kapsy batohu.',
    'Kapsa byla prázdná a na dně byla malá díra.',
    'Než máma dorazila, sedla si Lenka na schody a dělala úkoly.',
    'Když máma konečně přijela, Lenka už měla hotovou matematiku i češtinu.',
  ], 'CDABEF', 'Sáhla do kapsy (C) → prázdná, díra (D) → ztratila klíče (A) → zavolala mámě (B) → čekala (E) → máma přijela (F).'),
  mc('16', 'c3.6', 'Ve kterém souvětí je správně zapsána interpunkce?',
    ['Nevím, kdy přijede ani kde bude spát.', 'Kdo chce, může jít s námi.', 'Až se vrátíš zavolej mi.', 'Pes který štěkal, utekl.'], 'B',
    'A: …přijede<b>,</b> ani. C: …vrátíš<b>,</b> zavolej. D: Pes<b>,</b> který štěkal, utekl.'),
  mc('17', 'c6.7', `${vt('Výchozí text k úloze 17', tbl([['Kroužek', 'Den', 'Čas', 'Cena za pololetí'], ['Florbal', 'pondělí', '15:00–16:30', '900 Kč'], ['Robotika', 'úterý', '14:30–16:00', '1 200 Kč'], ['Keramika', 'středa', '15:00–16:30', '1 100 Kč'], ['Šachy', 'čtvrtek', '14:00–15:00', '600 Kč']]))}Které tvrzení odpovídá tabulce?`,
    ['Nejdražší je keramika.', 'Florbal a keramika začínají ve stejný čas.', 'Šachy trvají hodinu a půl.', 'Robotika je ve středu.'], 'B',
    'Oba začínají v <b>15:00</b>. Nejdražší je robotika, šachy trvají hodinu.'),
  multi('18', 'c1.7', `${vt('Výchozí text k úloze 18', 'Naše třída vyhrála školní soutěž ve sběru papíru. Celkem jsme nasbíraly přes tři sta kilogramů. Nejvýc přinesl Tomáš, který s tátou objel celou vesnici. Jako odměnu jsme dostali výlet do aquaparku. Všichni se už těšíme, jen Jirka se bojí tobogánu. Paní učitelka mu slýbila, že ho nebude nutit. Kluci sy z něj ale stejně dělají legraci.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['nasbírali', 'nejvíc', 'slíbila', 'si'], 4,
    '<b>nasbírali</b> (třída = chlapci i dívky), <b>nejvíc</b>, <b>slíbila</b>, <b>si</b>.'),
  yn('19', 'c6.1', `${TRENINK}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Marek hrál hokej od šesti let.', 'A', 'První věta.'],
    ['Marka opravdu bolela hlava.', 'N', 'Vymlouval se na bolest hlavy.'],
    ['Trenér se na Marka rozzlobil.', 'N', 'Jen se usmál.'],
    ['Trenér v mládí nemohl hrát na kytaru.', 'A', 'Táta mu to nedovolil.'],
  ]),
  txt('20.1', 'c3.2', `${TRENINK}Z prvního podtrženého úseku vypiš <b>podmět</b>.`, ['ten'], 'Kdo se usmál? <b>Ten</b> (trenér).'),
  txt('20.2', 'c3.2', `${TRENINK}Z druhého podtrženého úseku vypiš <b>předmět ve 3. pádě</b>.`, ['ti'], 'Neuteče (komu?) <b>ti</b>.'),
  mc('21', 'c2.4', `${TRENINK}Které tvrzení o slově <i>pozdě</i> v první části textu je pravdivé?`,
    ['Je to přídavné jméno, 2. stupeň je pozdnější.', 'Je to příslovce, 2. stupeň je později.', 'Je to příslovce, 2. stupeň je pozdější.', 'Je to přídavné jméno, 2. stupeň je později.'], 'B',
    'Chodil (kdy?) <b>pozdě</b> → příslovce: pozdě – později – nejpozději.'),
  mc('22', 'c6.1', `${TRENINK}Jak reagoval Markův táta na jeho rozhodnutí?`,
    ['Rozzlobil se.', 'Byl zklamaný, ale souhlasil.', 'Podpořil ho, což Marka překvapilo.', 'Zakázal mu chodit na šachy.'], 'C',
    '„K jeho úžasu mu táta podal ruku: Hlavně ať tě to baví.“'),
  mc('23', 'c2.1', `${TRENINK}Kterým slovním druhem je slovo <i>úžasu</i> v textu?`,
    ['přídavné jméno', 'příslovce', 'podstatné jméno', 'citoslovce'], 'C',
    'K jeho (čemu?) <b>úžasu</b> → podstatné jméno (úžas).'),
  mc('24', 'c6.5', `${TRENINK}Ke komu odkazuje slovo <i>Ten</i> ve třetí části textu?`,
    ['k Markovi', 'k trenérovi', 'k Markovu tátovi', 'k trenérovu tátovi'], 'B',
    'Marek čekal, že se trenér rozzlobí. <b>Ten</b> (trenér) se ale usmál.'),
  yn('25', 'c6.1', `${SOL}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Ve středověku byla sůl drahá.', 'A', 'Říkalo se jí bílé zlato.'],
    ['Zlatá stezka spojovala Pasov s Prachaticemi.', 'A', 'Přímo v textu.'],
    ['Lékaři doporučují jíst denně aspoň deset gramů soli.', 'N', 'Nejvýše pět gramů.'],
    ['Nejvíc soli sníme ze slánky.', 'N', 'Nejvíc je skryté v pečivu, uzeninách, sýrech.'],
  ]),
  mc('26', 'c3.6', `${SOL}Ve kterém souvětí z textu je čárka před spojkou <i>ale</i>?`,
    ['Dnes je sůl levná a jíme jí příliš mnoho.', 'Nejvíc soli přitom nesypeme ze slánky, ale je skrytá v pečivu.', 'Kdo chce jíst zdravěji, měl by číst údaje na obalech.', 'Kudy se vozila, tudy vedly obchodní stezky.'], 'B',
    'Před odporovací spojkou <b>ale</b> se čárka píše vždy.'),
  mc('27', 'c2.4', `${SOL}Které tvrzení o spojení <i>příliš mnoho</i> z textu je pravdivé?`,
    ['Obě slova jsou příslovce.', 'Obě slova jsou přídavná jména.', 'První slovo je příslovce, druhé číslovka.', 'První slovo je číslovka, druhé příslovce.'], 'C',
    '<b>Příliš</b> je příslovce, <b>mnoho</b> je neurčitá číslovka.'),
  mc('28', 'c6.3', `${SOL}Co je hlavním cílem druhé části textu?`,
    ['upozornit, že jíme příliš mnoho soli', 'popsat Zlatou stezku', 'pozvat čtenáře do Prachatic', 'vysvětlit, jak se sůl těží'], 'A',
    'Druhá část mluví o tom, kolik soli jíme a jak to změnit.'),
  mc('29', 'c1.1', 'Ve které větě je pravopisná chyba?',
    ['Na louce se pásly krávy.', 'Mlynář mlel obilí.', 'Pes vyl na měsíc.', 'Zbitečně jsme spěchali.'], 'D',
    'Správně <b>zbytečně</b> (zbytek – vyjmenované slovo být).'),
  match('30', 'c2.2', 'Přiřaď k podtrženým podstatným jménům (30.1–30.4) jejich pád (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Čekali jsme na <u>autobus</u>.', 'D', 'Na koho, co? = 4. pád.'],
    ['Šli jsme podél <u>řeky</u>.', 'B', 'Podél čeho? = 2. pád.'],
    ['Hovořili jsme o <u>knize</u>.', 'E', 'O kom, o čem? = 6. pád.'],
    ['Psali jsme <u>tužkou</u>.', 'F', 'Kým, čím? = 7. pád.'],
  ], ['1. pád', '2. pád', '3. pád', '4. pád', '6. pád', '7. pád']),
]);
