// Test nanečisto z češtiny 16. Stejná stavba jako test 4, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const DRAK = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Na kopci nad vsí vítr fičí,
drak v oblacích se točí, kličkuje,
táta drží provázek a křičí:
„Pozor, ať se nám nezamotá!“

(2) A drak jde nahoru jak po másle,
ocasem mává na ptáky,
až nakonec v koruně lípy
zůstane viset – pro straky.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const MAMUT = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Mamut srstnatý žil v době ledové. Byl o něco menší než dnešní slon africký, měl ale hustou srst a malé uši, které ho chránily před mrazem a zimou.<br><b>(2)</b> Mamuti vymřeli asi před deseti tisíci lety. Poslední skupina přežívala na ostrově Wrangel ještě před čtyřmi tisíci lety. Vědci se domnívají, že za vyhynutím mamutů stálo oteplení a lov.<br><b>(3)</b> V Česku je známé naleziště v Předmostí u Přerova, kde lidé z mamutích kostí stavěli obydlí. Některé vědecké týmy se dnes pokoušejí mamuta „vzkřísit“ pomocí slona. Zda se <b>jim</b> to podaří, je zatím nejisté.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const JASMINA = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br><b>(1)</b> V září přišla do třídy nová spolužačka Jasmína. Měla dlouhé černé vlasy a <u>na nose nosila velké kulaté brýle</u>. Byla tichá a o přestávkách si četla.<br><b>(2)</b> Kluci se jí zpočátku posmívali a říkali jí brejlovka. Jasmína se ale nebránila, jen se usmívala.<br><b>(3)</b> Jednou na hodině fyziky nefungoval projektor. Učitel si nevěděl rady. Jasmína se přihlásila, něco <b>zmáčkla</b> a projektor naskočil. <u>Celá třída jí zatleskala.</u><br><b>(4)</b> Od té doby za ní kluci chodí pro radu, kdykoli se jim porouchá mobil. Jasmína je trpělivá a <b>ochotně</b> pomůže každému.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const CHAR = '<br><b>TEXT 2</b><br><b>Vnější charakteristika</b> popisuje, jak člověk vypadá. <b>Vnitřní charakteristika</b> popisuje jeho povahu a vlastnosti.';

const EMAIL = vt('Výchozí text k úlohám 24–27', 'Psaní e-mailu učiteli není těžké. Stačí dodržet pár pravidel. Do předmětu napište, o co jde, například <i>Omluvenka – 8. A</i>. Na začátek patří pozdrav: <i>Dobrý den, paní učitelko</i>. Pak <b>stručně</b> napište, co potřebujete. Na konci se podepište celým jménem a uveďte třídu. Smajlíky a zkratky jako „pls“ si nechte pro kamarády, v e-mailu učiteli totiž nepůsobí zdvořile. Než e-mail odešlete, přečtěte si ho ještě jednou, abyste <b>odhalili</b> chyby.');

export const CJN16 = test('cjn16', '16', 'Test nanečisto z češtiny 16', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.3', 'Ve které větě je chyba ve shodě přísudku s podmětem?',
    ['Sestry a bratr přišli včas.', 'Kuřata pobíhala po dvoře.', 'Lodě kotvili v přístavu.', 'Hrnce stály na sporáku.'], 'C',
    'Lodě (ženský rod) → <b>kotvily</b>.'),
  mc('2', 'c5.4', `${DRAK}Které tvrzení odpovídá výchozímu textu?`,
    ['Drak nakonec uvízl ve stromě.', 'Drak spadl do potoka.', 'Provázek drží maminka.', 'Vítr byl slabý, drak nevzlétl.'], 'A',
    '„v koruně lípy zůstane viset“.'),
  mc('3', 'c4.5', `${DRAK}Co znamená spojení <i>jde nahoru jak po másle</i>?`,
    ['jde pomalu a s potížemi', 'jde snadno, bez potíží', 'klouže dolů', 'je ušpiněný'], 'B',
    'Jde to jako po másle = hladce, bez potíží.'),
  mc('4', 'c2.2', `${DRAK}Ve kterém pádě je slovo <i>oblacích</i> ve výchozím textu?`,
    ['ve 2. pádě', 've 4. pádě', 'v 6. pádě', 'v 7. pádě'], 'C',
    'V (kom, čem?) <b>oblacích</b> – 6. pád.'),
  match('5', 'c3.1', 'Přiřaď k větám (5.1–5.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Psi štěkali a vrčeli.', 'B', 'Psi štěkali a vrčeli – dva přísudky.'],
    ['Ona to nevěděla.', 'C', 'Podmět <b>ona</b> je zájmeno.'],
    ['Večer byl chladný.', 'D', '<b>byl chladný</b> – spona + přídavné jméno.'],
  ], ['Podmět je několikanásobný.', 'Přísudek je několikanásobný.', 'Podmět je vyjádřen zájmenem.', 'Přísudek je jmenný se sponou.', 'Podmět je nevyjádřený.']),
  multi('6', 'c4.6', `${vt('Výchozí text k úloze 6', 'vodník · vodopád · vedoucí · vodovod · provádět · vozík · vůdce')}Vypiš tři slova, která mají <b>stejný kořen jako slovo voda</b>.`, ['vodník', 'vodopád', 'vodovod'], 3,
    '<b>vod</b>-ník, <b>vod</b>-o-pád, <b>vod</b>-o-vod. Provádět, vedoucí a vůdce jsou příbuzné se slovem vést.'),
  yn('7', 'c6.1', `${MAMUT}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Mamut byl větší než dnešní slon africký.', 'N', 'Byl o něco menší.'],
    ['Mamut měl malé uši.', 'A', 'Přímo v textu.'],
    ['Poslední mamuti žili na ostrově Wrangel.', 'A', 'Poslední skupina přežívala na Wrangelu.'],
    ['Vědcům se už podařilo mamuta vzkřísit.', 'N', 'Je to zatím nejisté.'],
  ]),
  multi('8', 'c2.2', `${MAMUT}Vypiš z první části textu tři podstatná jména <b>rodu ženského</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['době', 'srst', 'zimou'], 3,
    '<b>době</b> (doba), <b>srst</b>, <b>zimou</b> (zima). Uši jsou rodu středního (ucho).'),
  mc('9', 'c6.2', `${MAMUT}<b>Informace č. 1:</b> Mamuti vyhynuli kvůli oteplení a lovu.<br><b>Informace č. 2:</b> V Předmostí lidé stavěli obydlí z mamutích kostí.<br>Které tvrzení je pravdivé?`,
    ['Obě informace jsou podány jako zcela jisté.', 'Žádná z informací není podána jako zcela jistá.', 'Na rozdíl od informace č. 1 je informace č. 2 podána jako zcela jistá.', 'Na rozdíl od informace č. 2 je informace č. 1 podána jako zcela jistá.'], 'C',
    'U příčiny vyhynutí stojí <b>vědci se domnívají</b>. O Předmostí text mluví jistě.'),
  mc('10', 'c6.5', `${MAMUT}K čemu odkazuje tučně vyznačené zájmeno <i>jim</i> ve třetí části textu?`,
    ['k mamutům', 'ke slonům', 'k vědeckým týmům', 'k lidem z Předmostí'], 'C',
    'Zda se <b>vědeckým týmům</b> podaří mamuta vzkřísit.'),
  mc('11', 'c4.3', `${MAMUT}Které tvrzení je pravdivé?`,
    ['Výraz savec je nadřazený výrazu mamut.', 'Výraz mamut je nadřazený výrazu savec.', 'Výrazy mamut a slon jsou synonyma.', 'Výraz kost je nadřazený výrazu mamut.'], 'A',
    'Mamut je druh <b>savce</b>.'),
  mc('12', 'c3.6', 'Ve kterém souvětí je správně zapsána interpunkce?',
    ['Myslím že to stihneme.', 'Venku je zima, proto si vezmi bundu.', 'Holka, která sedí u okna je moje sestra.', 'Přišel domů a, hned usnul.'], 'B',
    'A: Myslím<b>,</b> že. C: …u okna<b>,</b> je. D: bez čárky.'),
  yn('13', 'c1.3', 'Rozhodni o každé větě, zda je zapsána pravopisně správně (ANO), nebo ne (NE).', [
    ['Kluci a holky soutěžili v běhu.', 'A', 'Mužský životný + ženský → -li.'],
    ['Stromy v parku rozkvetli.', 'N', 'Stromy (neživotné) → <b>rozkvetly</b>.'],
    ['Koťata spala v košíku.', 'A', 'Střední rod mn. č. → -la.'],
    ['Učitelé a žáci se sešly na hřišti.', 'N', 'Učitelé a žáci → <b>sešli</b>.'],
  ]),
  txt('14.1', 'c2.5', 'Napiš správný tvar číslovky: Přišel s <b>(dva)</b> kamarády.', ['dvěma'], 'S <b>dvěma</b> kamarády.'),
  txt('14.2', 'c2.5', 'Napiš správný tvar číslovky: Zůstal jsem bez <b>(tři)</b> korun.', ['tří'], 'Bez <b>tří</b> korun.'),
  ord('15', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Doma jsme ho vykoupali a dali mu najíst. Byl tak hladový, že snědl celou misku.',
    'Na plakátu byla jeho fotka a pod ní telefon. Majitelka si pro něj přijela ještě ten večer.',
    'Na procházce jsme v křoví uslyšeli tiché kňučení.',
    'Když jsme se podívali blíž, uviděli jsme malého špinavého pejska s obojkem.',
    'Na obojku ale nebylo jméno ani telefon. Vzali jsme ho tedy s sebou domů.',
    'Druhý den jsme šli kolem obchodu a na dveřích visel plakát: Ztratil se pes.',
  ], 'CDEAFB', 'Kňučení (C) → pejsek (D) → obojek bez jména, domů (E) → najíst (A) → plakát (F) → majitelka (B).'),
  multi('16', 'c1.1', `${vt('Výchozí text k úloze 16', 'Na v_letě jsme v_děli b_strou řeku. Na břehu stál starý ml_n a vedle něj seděl dědeček a ch_tal ryby. Ř_kal nám, že tu žije i vydra.')}Napiš správně (celé, ve stejném tvaru) všechna slova, do kterých patří <b>y</b> nebo <b>ý</b>.`, ['výletě', 'bystrou', 'mlýn', 'chytal'], 4,
    '<b>výletě, bystrou, mlýn, chytal</b>. Viděli a říkal se píšou s i/í.'),
  mc('17', 'c6.6', `${vt('Výchozí text k úloze 17', 'Ráno se nad loukou válela mlha hustá jako mléko. Tráva se třpytila rosou a ze stromů kapalo. Někde v dálce zakokrhal kohout. Pomalu vycházelo slunce a barvilo nebe do růžova.')}Který slohový útvar výchozí text představuje?`,
    ['líčení', 'výklad', 'zpráva', 'životopis'], 'A',
    'Text zachycuje dojmy a náladu krajiny, používá přirovnání → <b>líčení</b>.'),
  yn('18', 'c6.1', `${JASMINA()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Jasmína přišla do třídy v září.', 'A', 'První věta.'],
    ['Jasmína se klukům bránila.', 'N', 'Nebránila se, jen se usmívala.'],
    ['Projektor spravil učitel.', 'N', 'Spravila ho Jasmína.'],
    ['Kluci teď chodí za Jasmínou, když se jim porouchá mobil.', 'A', 'Čtvrtá část.'],
  ]),
  txt('19.1', 'c3.2', `${JASMINA()}Z prvního podtrženého úseku vypiš <b>příslovečné určení místa</b>.`, ['na nose'], 'Nosila (kde?) <b>na nose</b>.'),
  txt('19.2', 'c3.2', `${JASMINA()}Z druhého podtrženého úseku vypiš <b>podmět</b>.`, ['třída'], 'Kdo zatleskal? <b>třída</b>.'),
  mc('20', 'c5.4', `${JASMINA(CHAR)}Která věta z TEXTU 1 patří do <b>vnitřní</b> charakteristiky Jasmíny? (Řeš podle TEXTU 2.)`,
    ['Měla dlouhé černé vlasy.', 'Na nose nosila velké kulaté brýle.', 'Jasmína je trpělivá a ochotně pomůže každému.', 'V září přišla do třídy nová spolužačka.'], 'C',
    'Trpělivost a ochota jsou <b>vlastnosti</b> = vnitřní charakteristika.'),
  mc('21', 'c6.5', `${JASMINA()}Ke komu odkazuje slovo <i>jí</i> v podtržené větě třetí části TEXTU 1?`,
    ['k Jasmíně', 'k učiteli', 'k třídě', 'k projektoru'], 'A',
    'Třída zatleskala <b>Jasmíně</b>.'),
  mc('22', 'c4.4', `${JASMINA()}Které slovo z TEXTU 1 je <b>citově zabarvené</b>?`,
    ['brýle', 'brejlovka', 'přestávkách', 'učitel'], 'B',
    '<b>Brejlovka</b> je hanlivá přezdívka.'),
  mc('23', 'c2.1', `${JASMINA()}Které tvrzení o slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['Slovo <i>zmáčkla</i> je přídavné jméno.', 'Slovo <i>ochotně</i> je příslovce.', 'Slovo <i>ochotně</i> je přídavné jméno.', 'Slovo <i>zmáčkla</i> je podstatné jméno.'], 'B',
    'Pomůže (jak?) <b>ochotně</b> → příslovce. Zmáčkla je sloveso.'),
  yn('24', 'c6.1', `${EMAIL}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Do předmětu e-mailu se má napsat, o co jde.', 'A', 'Přímo v textu.'],
    ['E-mail učiteli se má začínat slovem Ahoj.', 'N', 'Pozdrav: Dobrý den.'],
    ['Na konci se máme podepsat celým jménem.', 'A', 'A uvést třídu.'],
    ['Smajlíky jsou v e-mailu učiteli vhodné.', 'N', 'Nepůsobí zdvořile.'],
  ]),
  mc('25', 'c6.6', `${EMAIL}Které tvrzení o výchozím textu je pravdivé?`,
    ['Je to návod, autor se obrací na čtenáře ve 2. osobě čísla množného.', 'Je to vypravování o tom, jak autor psal e-mail.', 'Je to úvaha, autor v ní nic neradí.', 'Je to návod napsaný v 1. osobě čísla jednotného.'], 'A',
    'Rady a výzvy: <b>napište, podepište se, uveďte</b> – 2. os. mn. č.'),
  mc('26', 'c4.2', `${EMAIL}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova stručně je slovo krátce, synonymem slova odhalili je slovo objevili.', 'Synonymem slova stručně je slovo podrobně, synonymem slova odhalili je slovo objevili.', 'Synonymem slova stručně je slovo krátce, synonymem slova odhalili je slovo zakryli.', 'Synonymem slova stručně je slovo podrobně, synonymem slova odhalili je slovo zakryli.'], 'A',
    'Stručně = <b>krátce</b>; odhalit = <b>objevit</b>.'),
  mc('27', 'c3.5', `${EMAIL}Jaký je významový poměr mezi větami v souvětí <i>Smajlíky a zkratky si nechte pro kamarády, v e-mailu učiteli totiž nepůsobí zdvořile</i>?`,
    ['slučovací', 'odporovací', 'příčinný (důvodový)', 'vylučovací'], 'C',
    '<b>totiž</b> uvádí důvod.'),
  mc('28', 'c3.6', 'Ve kterém souvětí je chyba v interpunkci?',
    ['Jestli chceš, můžeme jít spolu.', 'Nevěděla, že už odjel.', 'Ptal se, kdy začíná trénink.', 'Vzal si bundu čepici, a rukavice.'], 'D',
    'Správně: bundu<b>,</b> čepici a rukavice.'),
  txt('29', 'c4.5', 'Doplň chybějící slovo do ustáleného spojení (1 slovo):<br>Celý večer mluvil do *****, nikdo ho neposlouchal.', ['větru'], 'Mluvit do <b>větru</b> = mluvit marně.'),
  match('30', 'c4.1', 'Přiřaď k větám (30.1–30.4) význam slova <b>koruna</b> (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Koruna stromu se ve větru houpala.', 'A', 'Větve a listí stromu.'],
    ['Zaplatil jsem padesát korun.', 'B', 'Peněžní jednotka.'],
    ['Král si nasadil zlatou korunu.', 'C', 'Ozdoba na hlavě panovníka.'],
    ['Zubař mi nasadil na zub korunku a teď už mě nebolí.', 'D', 'Umělá náhrada části zubu.'],
  ], ['větve a listí stromu', 'peněžní jednotka', 'ozdoba na hlavě panovníka', 'umělá náhrada části zubu', 'vrchol hory']),
]);
