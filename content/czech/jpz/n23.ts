// Test nanečisto z češtiny 23. Stejná stavba jako test 3, nové texty a úlohy.
import { match, mc, multi, ord, tbl, test, txt, verse, vt, yn, zsd } from './kit';

const AUTOBUS = vt('Výchozí text k úlohám 1–3', `${verse(`Ranní autobus je plný spánku,
lidé v něm kývají hlavou,
řidič zívá, rádio šumí
a okna jsou zamlžená.

Jen malá holka u okna
kreslí prstem do páry
slunce, dům a kočku
a usmívá se na svět.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const BAZEN = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Městský bazén v Lipové po dvou letech oprav znovu otevírá. Má nový padesátimetrový bazén, dětská brouzdaliště a saunu.<br><b>(2)</b> Rekonstrukce stála 120 milionů korun. Podle radnice by se měla zvýšit návštěvnost, odhaduje se až na dvě stě tisíc lidí <b>ročně</b>.<br><b>(3)</b> ${tbl([['Vstupné', '1 hodina', '3 hodiny'], ['dospělí', '80 Kč', '180 Kč'], ['děti do 15 let', '50 Kč', '110 Kč'], ['senioři', '60 Kč', '130 Kč']])}<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const VASEK = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br><b>(1)</b> Vašek se na písemku z matematiky vůbec neučil. Celý víkend hrál hry. <u>V pondělí ráno seděl v lavici bledý.</u><br><b>(2)</b> Paní učitelka rozdala zadání. Vašek se díval na příklady a nerozuměl ani jednomu. Soused Jirka mu pošeptal: „Chceš vědět výsledky? Mám je hotový.“ Vašek ale zavrtěl hlavou.<br><b>(3)</b> Odevzdal skoro prázdný papír. Odpoledne přišel za paní učitelkou a přiznal, že se neučil. <u>Učitelka mu nabídla opravný termín.</u> Vašek se celý týden učil a opravnou písemku napsal na dvojku.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const FRAZ = '<br><b>TEXT 2</b><br><b>Mít okno</b> – na chvíli si nemoci na nic vzpomenout.<br><b>Vzít rozum do hrsti</b> – začít se chovat rozumně.<br><b>Mít vítr</b> – bát se.';

const PTACI = vt('Výchozí text k úlohám 25–28', 'Každý podzim odlétají miliony ptáků z Evropy do Afriky. Některé druhy urazí přes deset tisíc kilometrů. Jak se ptáci orientují? Vědci zjistili, že <b>jim</b> pomáhá slunce, hvězdy i magnetické pole Země. Mladí ptáci často letí poprvé sami, bez rodičů, a přesto cestu najdou. Rorýsi dokonce letí celou cestu bez přistání: <b>jedí</b> i spí v letu. Na jaře se ptáci vracejí, aby vyvedli mláďata tam, kde se sami vylíhli.');

export const CJN23 = test('cjn23', '23', 'Test nanečisto z češtiny 23', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c5.4', `${AUTOBUS}Které tvrzení odpovídá výchozímu textu?`,
    ['Holčička kreslí do zamlženého okna.', 'Řidič zpívá s rádiem.', 'Všichni v autobusu se smějí.', 'Holčička spí.'], 'A',
    '„kreslí prstem do páry“ na okně.'),
  mc('2', 'c5.1', `${AUTOBUS}Kolik veršů má výchozí text?`,
    ['4', '6', '8', '10'], 'C',
    'Dvě sloky po čtyřech verších = <b>8</b>.'),
  mc('3', 'c4.1', `${AUTOBUS}Co znamená, že autobus je <i>plný spánku</i>?`,
    ['V autobusu jsou postele.', 'Lidé v autobusu jsou ospalí.', 'Autobus stojí v garáži.', 'Autobus jede v noci prázdný.'], 'B',
    'Lidé kývají hlavou, řidič zívá → jsou ospalí.'),
  mc('4', 'c1.4', 'Ve které možnosti jsou všechna slova zapsána pravopisně správně?',
    ['shodit, zvlhnout, vzplanout', 'zhodit, svlhnout, vzplanout', 'shodit, svlhnout, splanout', 'zhodit, zvlhnout, splanout'], 'A',
    '<b>shodit</b> (dolů), <b>zvlhnout</b> (změna stavu), <b>vzplanout</b> (nahoru, vzhůru).'),
  txt('5.1', 'c4.6', 'Napiš <b>předponu</b> slova <b>zamlžená</b>.', ['za', 'za-'], '<b>za</b>-mlž-en-á.'),
  txt('5.2', 'c4.6', 'Utvoř od slova <b>jaro</b> přídavné jméno (1. pád jednotného čísla, rod mužský).', ['jarní'], 'jaro → <b>jarní</b>.'),
  match('6', 'c2.6', 'Přiřaď k tvrzením (6.1–6.3) odpovídající trojici sloves (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Všechna slovesa jsou nedokonavá (děj probíhá).', 'A', 'psát, nést, hrát.'],
    ['Všechna slovesa jsou ve 2. osobě čísla jednotného.', 'B', 'ty píšeš, jdeš, budeš hrát.'],
    ['Všechna slovesa jsou v rozkazovacím způsobu.', 'C', 'pojď, sedni, napiš.'],
  ], ['psát, nést, hrát', 'píšeš, jdeš, budeš hrát', 'pojď, sedni, napiš', 'napsat, donést, vyhrát', 'píšeme, jdeme, hrajeme']),
  yn('7', 'c6.1', `${BAZEN}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Bazén se opravoval dva roky.', 'A', 'Po dvou letech oprav.'],
    ['Nový bazén je dlouhý 25 metrů.', 'N', 'Je padesátimetrový.'],
    ['Rekonstrukce stála 120 milionů korun.', 'A', 'Přímo v textu.'],
    ['Je jisté, že bazén ročně navštíví 200 000 lidí.', 'N', 'Je to jen odhad.'],
  ]),
  mc('8', 'c2.1', `${BAZEN}Kterým slovním druhem je tučně vyznačené slovo <i>ročně</i>?`,
    ['přídavné jméno', 'příslovce', 'číslovka', 'podstatné jméno'], 'B',
    'Navštíví (jak často?) <b>ročně</b> → příslovce.'),
  mc('9', 'c6.7', `${BAZEN}Maminka a její dvanáctiletý syn jdou do bazénu na 3 hodiny. Kolik zaplatí?`,
    ['290 Kč', '260 Kč', '230 Kč', '360 Kč'], 'A',
    '180 + 110 = <b>290 Kč</b>.'),
  mc('10', 'c6.3', `${BAZEN}Co je hlavním cílem textu?`,
    ['informovat o znovuotevření bazénu', 'vyprávět příběh o plavání', 'přesvědčit radnici, aby bazén opravila', 'popsat, jak se plave kraul'], 'A',
    'Text informuje o otevření, vybavení a vstupném.'),
  txt('11.1', 'c2.5', `${BAZEN}Napiš slovy číslovku z věty <i>Rekonstrukce stála 120 milionů korun</i>.`, ['sto dvacet', 'stodvacet'], '<b>sto dvacet</b> milionů.'),
  txt('11.2', 'c2.2', `${BAZEN}Napiš slovo <i>brouzdaliště</i> ve 2. pádě čísla množného (bez koho, čeho?).`, ['brouzdališť'], 'Bez <b>brouzdališť</b> (vzor moře).'),
  yn('12', 'c3.6', 'Rozhodni o každém souvětí, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Kdo se bojí, nesmí do lesa.', 'A', 'Správně.'],
    ['Venku pršelo ale my jsme šli ven.', 'N', 'Chybí čárka před <b>ale</b>.'],
    ['Řekl, že přijde a, že přinese dort.', 'N', 'Správně: …přijde a že přinese…'],
    ['Šli jsme do kina a potom na pizzu.', 'A', 'Věta jednoduchá, bez čárky.'],
  ]),
  zsd('13', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['Na podzim odlétají vlaštovky do teplých krajin.', ['vlaštovky'], ['odlétají'], 'Kdo odlétá? <b>vlaštovky</b>.'],
    ['Tvůj nápad s výletem byl skvělý.', ['nápad'], ['byl skvělý'], 'Podmět <b>nápad</b>, přísudek <b>byl skvělý</b>.'],
  ]),
  ord('14', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Když jsme přijeli, babička už čekala u branky.',
    'Večer jsme všichni seděli u stolu a jedli husu. Babička byla šťastná.',
    'Na babiččiny osmdesáté narozeniny jsme jí připravili překvapení.',
    'Pozvali jsme všechny příbuzné a tajně jsme se domluvili, že přijedeme v neděli.',
    'Babička si myslela, že přijedeme jen my čtyři.',
    'Když uviděla dalších dvacet lidí, rozplakala se dojetím.',
  ], 'CDEAFB', 'Překvapení (C) → pozvali příbuzné (D) → babička čekala jen 4 (E) → u branky (A) → dvacet lidí (F) → večer u stolu (B).'),
  mc('15', 'c3.6', 'Ve kterém souvětí je chyba v interpunkci?',
    ['Zavolej, až budeš doma.', 'Nevěděla, co si obléct.', 'Můj děda, který je hasič, má narozeniny.', 'Když jsi hotový můžeš jít.'], 'D',
    '…hotový<b>,</b> můžeš jít.'),
  mc('16', 'c6.6', `${vt('Výchozí text k úloze 16', 'Narodil jsem se 3. května 2011 v Kolíně. Od roku 2017 chodím do ZŠ Komenského. Rád hraju na kytaru a chodím do skautu. Mluvím anglicky a trochu německy. Chtěl bych studovat gymnázium.')}Který slohový útvar výchozí text představuje?`,
    ['životopis', 'vypravování', 'popis předmětu', 'zpráva'], 'A',
    'Údaje o narození, škole, zájmech → <b>životopis</b>.'),
  multi('17', 'c1.7', `${vt('Výchozí text k úloze 17', 'Na Vánoce jsme byli u babičky na horách. Celý den sňežilo, takže jsme si s bratrem postavily obrovského sněhuláka. Babička nám upekla vánočku a dědeček nás svezl na sáňkách. Večer jsme zdobili stromeček a zpívaly koledy. Pod stromečkem jsem našel nové lyže a bratr dalekohled. Všichni jsme byly moc spokojení.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru). (Vypravěč je chlapec.)`, ['sněžilo', 'postavili', 'zpívali', 'byli'], 4,
    '<b>sněžilo</b>; <b>postavili, zpívali, byli</b> – chlapec s bratrem, rodina → -li.'),
  yn('18', 'c6.1', `${VASEK()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Vašek se o víkendu učil.', 'N', 'Hrál hry.'],
    ['Jirka chtěl Vaškovi prozradit výsledky.', 'A', 'Pošeptal mu nabídku.'],
    ['Vašek výsledky od Jirky opsal.', 'N', 'Zavrtěl hlavou.'],
    ['Opravnou písemku napsal Vašek na dvojku.', 'A', 'Přímo v textu.'],
  ]),
  txt('19.1', 'c3.2', `${VASEK()}Z prvního podtrženého úseku vypiš <b>příslovečné určení místa</b>.`, ['v lavici'], 'Seděl (kde?) <b>v lavici</b>.'),
  txt('19.2', 'c3.2', `${VASEK()}Z druhého podtrženého úseku vypiš <b>předmět ve 4. pádě</b> (jen podstatné jméno).`, ['termín'], 'Nabídla (koho, co?) <b>termín</b>.'),
  mc('20', 'c4.5', `${VASEK(FRAZ)}Které spojení z TEXTU 2 nejlépe vystihuje Vaška ve třetí části TEXTU 1?`,
    ['mít okno', 'vzít rozum do hrsti', 'mít vítr', 'žádné z nich'], 'B',
    'Přiznal se a celý týden se učil = začal se chovat rozumně.'),
  mc('21', 'c4.1', `${VASEK()}Co v TEXTU 1 znamená, že Vašek <i>zavrtěl hlavou</i>?`,
    ['souhlasil', 'odmítl', 'usnul', 'zamyslel se'], 'B',
    'Zavrtět hlavou = dát najevo ne.'),
  mc('22', 'c6.5', `${VASEK()}Ke komu odkazuje slovo <i>mu</i> ve druhém podtrženém úseku?`,
    ['k Jirkovi', 'k Vaškovi', 'k řediteli', 'k tatínkovi'], 'B',
    'Učitelka nabídla termín <b>Vaškovi</b>.'),
  mc('23', 'c2.7', `${VASEK()}Které slovo z Jirkovy přímé řeči <b>není spisovné</b>?`,
    ['Chceš', 'vědět', 'výsledky', 'hotový'], 'D',
    'Spisovně: mám je <b>hotové</b>.'),
  multi('24', 'c4.6', `${vt('Výchozí text k úloze 24', 'pisatel · pes · psík · podpis · pasák · nápis · písek')}Vypiš tři slova, která mají <b>stejný kořen jako slovo psát</b>.`, ['pisatel', 'podpis', 'nápis'], 3,
    '<b>pis</b>-atel, pod-<b>pis</b>, ná-<b>pis</b>. Psík je od slova pes.'),
  yn('25', 'c6.1', `${PTACI}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Některé druhy ptáků urazí přes deset tisíc kilometrů.', 'A', 'Přímo v textu.'],
    ['Mladí ptáci letí vždy s rodiči.', 'N', 'Často letí sami.'],
    ['Rorýsi spí v letu.', 'A', 'Jedí i spí v letu.'],
    ['Ptáci se orientují jen podle slunce.', 'N', 'I podle hvězd a magnetického pole.'],
  ]),
  mc('26', 'c3.4', `${PTACI}Jaká je vedlejší věta <i>kde se sami vylíhli</i> v posledním souvětí textu?`,
    ['příslovečná místní', 'příslovečná časová', 'předmětná', 'podmětná'], 'A',
    'Kde? <b>tam, kde se vylíhli</b> → místní.'),
  mc('27', 'c2.6', `${PTACI}Které tvrzení o tučně vyznačeném slovese <i>jedí</i> je pravdivé?`,
    ['Je ve 3. osobě čísla množného, v čase přítomném.', 'Je ve 3. osobě čísla jednotného, v čase přítomném.', 'Je ve 3. osobě čísla množného, v čase minulém.', 'Je v rozkazovacím způsobu.'], 'A',
    'Rorýsi (oni) <b>jedí</b> – 3. os. mn. č., přítomný čas.'),
  mc('28', 'c6.5', `${PTACI}K čemu odkazuje tučně vyznačené zájmeno <i>jim</i>?`,
    ['k vědcům', 'k ptákům', 'k hvězdám', 'k rodičům'], 'B',
    'Slunce a hvězdy pomáhají <b>ptákům</b>.'),
  mc('29', 'c1.4', 'Ve které větě je pravopisná chyba?',
    ['Zvedl se silný vítr.', 'Kluci seběhli z kopce.', 'Petr shodil vázu ze stolu.', 'Pták zvlétl na strom.'], 'D',
    'Správně <b>vzlétl</b> (nahoru → vz-).'),
  match('30', 'c2.2', 'Přiřaď k podtrženým podstatným jménům (30.1–30.4) jejich pád (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Daroval jsem knihu <u>kamarádce</u>.', 'C', 'Komu? = 3. pád.'],
    ['Bez <u>čepice</u> nechoď ven.', 'B', 'Bez koho, čeho? = 2. pád.'],
    ['Nemluv o <u>škole</u>.', 'E', 'O kom, o čem? = 6. pád.'],
    ['<u>Petře</u>, pojď sem!', 'D', 'Oslovení = 5. pád.'],
  ], ['1. pád', '2. pád', '3. pád', '5. pád', '6. pád', '7. pád']),
]);
