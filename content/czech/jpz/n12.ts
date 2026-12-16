// Test nanečisto z češtiny 12. Stejná stavba jako vstupní test, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn, zsd } from './kit';

const ZIMA = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Sníh padá tiše do ulic,
na lampy, střechy, na plot,
a děti s nosem na skle
počítají vločky zas a znovu.

(2) Dědeček z půdy sáně nese,
babička peče cukroví,
a co si kočka o tom myslí,
to nám nikdo nepoví.

(3) Až ráno svět bude celý bílý,
vyrazíme ven za ním,
dva sněhuláky postavíme,
třetího pro babičku přivedem.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const ZOO = vt('Výchozí text k úlohám 8–13', `<b>(1)</b> Pražská zoo byla otevřena v roce 1931. Dnes v jejích pavilonech a velkoplošných výbězích žije přes pět tisíc zvířat a ročně ji navštíví asi jeden a půl milionu lidí. Patří tak k nejnavštěvovanějším místům v Praze. Některé průvodce ji dokonce řadí mezi nejlepší zoo na světě.<br><b>(2)</b> Zoo se proslavila hlavně chovem koní Převalského. Tito divocí koně ve volné přírodě úplně vyhynuli. Díky chovu v zajetí je ale bylo možné vrátit do Mongolska, odkud pocházejí. Pražská zoo k tomu přispěla tím, že tam koně dopravila letadlem.<br><b>(3)</b> V roce 2002 zasáhla zoo velká povodeň. Zahynulo přes sto zvířat, mezi nimi i slon Kadir. Lachtan Gaston povodeň přežil, voda ho odnesla až do Německa. Tam ho našli, ale zemřel při převozu zpět. Zoo se z povodně vzpamatovávala několik let, pomáhali jí i dobrovolníci z celé republiky. Myslím, že dnes je hezčí než kdy dřív.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const BABICKA = vt('Výchozí text k úlohám 19–23', `<b>(1)</b> Každou neděli jezdila Anička k babičce na vesnici. Babička bydlela v malém domku se zahradou, kde pěstovala jahody, rybíz a dýně. Anička jí pomáhala plít záhony, i když ji to moc nebavilo.<br><b>(2)</b> Jednou babička řekla: „Letos uděláme dýňovou polévku. Ale tu největší dýni necháme na soutěž.“ <u>Anička se nadšeně zasmála.</u> Celé léto pak dýni zalévala a hlídala.<br><b>(3)</b> V září odvezli dýni na soutěž do sousední vesnice. Vážila čtyřicet kilogramů. Vyhrála však dýně pana Nováka, která měla o deset kilogramů víc. Anička byla smutná, ale babička ji objala: „Nevadí. <u>Příští rok tu jeho dýni porazíme.</u>“<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const SVETLO = vt('Výchozí text k úlohám 26–28', 'Ve městech dnes v noci skoro není vidět hvězdy. Může za to světelné znečištění: pouliční lampy, reklamy a osvětlené budovy <b>vyzařují</b> světlo i do oblohy. Ruší tím nejen astronomy. Noční světlo mate ptáky, kteří se v noci řídí podle hvězd, a láká hmyz, který pak u lamp hyne. Lidem zhoršuje spánek. Řešení přitom není složité: stačí lampy, které svítí jen dolů, a v noci <b>zbytečné</b> osvětlení vypínat. Některé obce to už dělají.');

export const CJN12 = test('cjn12', '12', 'Test nanečisto z češtiny 12', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.2', 'Ve které větě je pravopisná chyba v koncovce?',
    ['Na zahradě rostly vysoké slunečnice.', 'Kluci hráli fotbal na hřišti.', 'Ve skříni visely dědovy kabáty.', 'Malý psy štěkali na pošťáka.'], 'D',
    'Správně <b>Malí psi štěkali</b> (životné, mn. č.).'),
  mc('2', 'c5.4', `${ZIMA}Které tvrzení odpovídá výchozímu textu?`,
    ['Děti se dívají z okna na padající sníh.', 'Babička nese z půdy sáně.', 'Kočka řekne, co si o sněhu myslí.', 'Děti postaví jen jednoho sněhuláka.'], 'A',
    '„děti s nosem na skle počítají vločky“. Sáně nese dědeček, sněhuláky budou tři.'),
  mc('3', 'c2.5', `${ZIMA}Které tvrzení o slovech ze třetí části textu je pravdivé?`,
    ['Slovo <i>dva</i> je zájmeno.', 'Slovo <i>třetího</i> je číslovka.', 'Slovo <i>ním</i> je číslovka.', 'Slovo <i>celý</i> je zájmeno.'], 'B',
    '<b>Třetího</b> = číslovka řadová. Dva je číslovka, ním zájmeno, celý přídavné jméno.'),
  mc('4', 'c5.1', `${ZIMA}Ve které části textu se rýmuje <b>druhý a čtvrtý verš</b>?`,
    ['jen v první části', 'jen ve druhé části', 'v první i ve třetí části', 've všech třech částech'], 'B',
    'cukroví – nepoví. V první části plot – znovu, ve třetí ním – přivedem se nerýmují.'),
  zsd('5', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['Za domem se už několik dní toulá hladový černý pes.', ['pes'], ['se toulá', 'toulá se'], 'Kdo se toulá? <b>pes</b>. Přísudek i se zvratným <b>se</b>.'],
    ['Pozvánky na školní ples rozdávaly dívky z deváté třídy.', ['dívky'], ['rozdávaly'], 'Kdo rozdával? <b>dívky</b> (pozvánky jsou předmět). Přísudek <b>rozdávaly</b>.'],
  ]),
  match('6', 'c2.6', 'Přiřaď k jednotlivým tvrzením (6.1–6.3) odpovídající trojici sloves (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Všechna slovesa jsou v rozkazovacím způsobu.', 'C', 'Rozkazovací způsob: <b>pište, vstaň, jezte</b>.'],
    ['Všechna slovesa jsou v podmiňovacím způsobu.', 'A', '<b>by</b> + příčestí.'],
    ['Všechna slovesa jsou v čase minulém.', 'D', 'šel jsem, psala, dělali.'],
  ], ['přišel bys, uvařila by, šli bychom', 'pojď, uklidit, píše', 'pište, vstaň, jezte', 'šel jsem, psala, dělali', 'půjdu, budeš psát, uvidí']),
  txt('7.1', 'c2.7', 'Napiš spisovný tvar: Viděl jsem to na vlastní <b>voči</b>.', ['oči'], 'Spisovně <b>oči</b>.'),
  txt('7.2', 'c2.7', 'Napiš spisovný tvar: Půjčil jsem si kolo od <b>bráchy</b> (= od bratra, spisovně).', ['bratra'], 'Brácha je hovorové, spisovně <b>bratra</b>.'),
  yn('8', 'c6.1', `${ZOO}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Pražská zoo byla otevřena před rokem 1950.', 'A', 'V roce 1931.'],
    ['Kůň Převalského pochází z Mongolska.', 'A', '„vrátit do Mongolska, odkud pocházejí“'],
    ['Lachtan Gaston přežil povodeň i převoz zpět do Prahy.', 'N', 'Zemřel při převozu.'],
    ['Pražskou zoo navštíví ročně přes dva miliony lidí.', 'N', 'Asi jeden a půl milionu.'],
  ]),
  multi('9', 'c4.6', `${ZOO}Vypiš z textu dvě slova <b>složená</b> (vzniklá spojením dvou slov). Piš je ve tvaru, v jakém jsou v textu.`, ['velkoplošných', 'dobrovolníci'], 2,
    '<b>velkoplošných</b> (velká + plocha), <b>dobrovolníci</b> (dobrá + vůle).'),
  mc('10', 'c4.6', `${ZOO}Které slovo z textu má <b>předponu</b>?`,
    ['koně', 'vyhynuli', 'letadlem', 'slon'], 'B',
    '<b>vy</b>-hynuli.'),
  mc('11', 'c6.2', `${ZOO}Která věta z textu vyjadřuje <b>názor</b>, nikoli fakt?`,
    ['Pražská zoo byla otevřena v roce 1931.', 'V roce 2002 zasáhla zoo velká povodeň.', 'Myslím, že dnes je hezčí než kdy dřív.', 'Zahynulo přes sto zvířat.'], 'C',
    '<b>Myslím, že…</b> uvádí názor autora.'),
  mc('12', 'c4.1', `${ZOO}Co znamená slovo <i>vyhynuli</i> v druhé části textu?`,
    ['utekli', 'přestali úplně existovat', 'onemocněli', 'zestárli'], 'B',
    'Vyhynout = úplně zmizet ze světa.'),
  mc('13', 'c6.3', `${ZOO}Která možnost nejlépe vystihuje téma druhé části textu?`,
    ['povodeň v pražské zoo', 'návrat koní Převalského do přírody', 'počet návštěvníků zoo', 'život slona Kadira'], 'B',
    'Druhá část mluví o koních Převalského a jejich návratu do Mongolska.'),
  yn('14', 'c3.6', 'Rozhodni o každém souvětí, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Kdybys chtěl, mohl bys jet s námi.', 'A', 'Vedlejší věta je oddělena čárkou.'],
    ['Nevím proč, se tak zlobí.', 'N', 'Správně: <b>Nevím, proč se tak zlobí.</b>'],
    ['Pes, kterého jsme našli, je už doma.', 'A', 'Vložená vedlejší věta je oddělena z obou stran.'],
    ['Šli jsme do lesa a nasbírali jsme hříbky, a jahody.', 'N', 'Před <b>a</b> v několikanásobném členu čárka nepatří.'],
  ]),
  ord('15', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Ve stanici nás čekal pan Svoboda, který tam pracuje jako ošetřovatel.',
    'Na konci nám dovolil krmit ježka, který měl zlomenou nožičku. Až se uzdraví, pustí ho zpět do přírody.',
    'Minulý týden jsme s třídou navštívili záchrannou stanici pro zvířata.',
    'Nejdřív nám ukázal sovu, kterou přivezli s poraněným křídlem.',
    'Vysvětlil nám, že do stanice vozí lidé zraněná nebo osiřelá zvířata.',
    'Pak jsme šli k výběhu s mladými srnami. Jejich matky prý srazilo auto.',
  ], 'CAEDFB', 'Návštěva (C) → pan Svoboda (A) → vysvětlil (E) → nejdřív sova (D) → pak srny (F) → na konci ježek (B).'),
  mc('16', 'c3.6', 'Ve kterém souvětí je chyba v interpunkci?',
    ['Zavolej mi, až přijedeš.', 'Ten film, o kterém jsi mluvil, jsem už viděl.', 'Nevěděla jsem, jestli mám počkat, nebo odejít.', 'Když jsme přišli ke škole zvonilo.'], 'D',
    '…ke škole<b>,</b> zvonilo.'),
  mc('17', 'c6.6', `${vt('Výchozí text k úloze 17', 'Vážená paní ředitelko, obracím se na Vás s prosbou o uvolnění z vyučování na dny 3. a 4. března. Naše rodina se účastní pohřbu v Ostravě. Zameškané učivo si doplním. Děkuji za pochopení. S pozdravem Jan Malý, 8. B')}Který slohový útvar výchozí text představuje?`,
    ['žádost', 'pozvánka', 'vypravování', 'popis'], 'A',
    'Pisatel o něco úředně žádá: <b>žádost</b>.'),
  multi('18', 'c1.7', `${vt('Výchozí text k úloze 18', 'O víkendu jsme byly s tátou a bratrem na ryby. Celé ráno jsme seděli u rybníka a čekali. Táta chytil kapra, já jen malou plotíčku. Bratr nechytil nic, a tak se celou cestu domu mračil. Doma jsme rybu upekly a snědli k večeři. Mamka říkala, že to byla nejlepší ryba, jakou kdy jedla, i když měla moc kostý.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['byli', 'domů', 'upekli', 'kostí'], 4,
    '<b>byli</b> (s tátou a bratrem), <b>domů</b>, <b>upekli</b>, <b>kostí</b>.'),
  yn('19', 'c6.1', `${BABICKA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Anička jezdila k babičce každou neděli.', 'A', 'První věta.'],
    ['Aničku plení záhonů bavilo.', 'N', '„moc ji to nebavilo“'],
    ['Dýně pana Nováka vážila padesát kilogramů.', 'A', '40 + 10 = 50 kg.'],
    ['Babičina dýně v soutěži vyhrála.', 'N', 'Vyhrála dýně pana Nováka.'],
  ]),
  txt('20.1', 'c3.2', `${BABICKA}Z prvního podtrženého úseku vypiš <b>příslovečné určení způsobu</b>.`, ['nadšeně'], 'Zasmála se (jak?) <b>nadšeně</b>.'),
  txt('20.2', 'c3.2', `${BABICKA}Z druhého podtrženého úseku vypiš <b>předmět</b> (jen podstatné jméno).`, ['dýni'], 'Porazíme (koho, co?) <b>dýni</b>.'),
  mc('21', 'c6.5', `${BABICKA}Ke komu odkazuje slovo <i>jeho</i> ve třetí části textu?`,
    ['k Aničce', 'k babičce', 'k panu Novákovi', 'k dědečkovi'], 'C',
    '„jeho dýni“ = dýni pana Nováka.'),
  mc('22', 'c3.5', `${BABICKA}Jaký je významový poměr mezi větami v souvětí <i>Anička byla smutná, ale babička ji objala</i>?`,
    ['slučovací', 'odporovací', 'vylučovací', 'důsledkový'], 'B',
    '<b>ale</b> = odporovací.'),
  mc('23', 'c5.3', `${BABICKA}Které tvrzení o výchozím textu je pravdivé?`,
    ['Jde o pohádku, protože v ní vystupuje babička.', 'Jde o krátké vyprávění ze všedního života.', 'Jde o báseň s pravidelným rýmem.', 'Jde o zprávu z novin.'], 'B',
    'Próza, příběh ze života, žádná kouzla → povídka / vyprávění.'),
  mc('24', 'c1.1', 'Ve které možnosti jsou všechna slova zapsána pravopisně správně?',
    ['zvykat, výskat, výt', 'zvikat, vískat, vít', 'zvykat, vískat, výt', 'zvikat, výskat, vít'], 'A',
    '<b>zvykat, výskat, výt</b> – vše vyjmenovaná slova po v.'),
  multi('25', 'c2.7', `${vt('Výchozí text k úloze 25', 'Včera jsme byli s kamarádkami v kině. Film byl dobrej, ale lidé kolem pořád šustili sáčkama. Domů sme šli pěšky.')}Vypiš z textu tři slova, která <b>nejsou spisovná</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['dobrej', 'sáčkama', 'sme'], 3,
    '<b>dobrej</b> → dobrý, <b>sáčkama</b> → sáčky, <b>sme</b> → jsme.'),
  yn('26', 'c6.1', `${SVETLO}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Světelné znečištění vadí i ptákům.', 'A', 'Mate ptáky, kteří se řídí podle hvězd.'],
    ['Hmyz noční světlo odpuzuje.', 'N', 'Hmyz světlo láká.'],
    ['Lampy svítící jen dolů pomáhají snížit světelné znečištění.', 'A', 'Je to jedno z řešení.'],
    ['Všechny obce už v noci vypínají osvětlení.', 'N', 'Jen některé obce.'],
  ]),
  mc('27', 'c4.2', `${SVETLO}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova vyzařují je slovo vysílají, antonymem slova zbytečné je slovo potřebné.', 'Synonymem slova vyzařují je slovo pohlcují, antonymem slova zbytečné je slovo potřebné.', 'Synonymem slova vyzařují je slovo vysílají, antonymem slova zbytečné je slovo nadbytečné.', 'Synonymem slova vyzařují je slovo pohlcují, antonymem slova zbytečné je slovo nadbytečné.'], 'A',
    'Vyzařují = <b>vysílají</b>; zbytečné × <b>potřebné</b>.'),
  mc('28', 'c6.3', `${SVETLO}Co je hlavním cílem textu?`,
    ['vysvětlit, co je světelné znečištění a jak ho omezit', 'pozvat čtenáře na pozorování hvězd', 'popsat, jak se vyrábí pouliční lampy', 'pobavit čtenáře příběhem o ptácích'], 'A',
    'Text vysvětluje problém a nabízí řešení.'),
  mc('29', 'c2.2', 'Ve které možnosti je podstatné jméno ve <b>3. pádě</b>?',
    ['Bez kamaráda nepůjdu.', 'Poděkovala jsem kamarádovi.', 'Viděl jsem kamaráda.', 'Šel jsem s kamarádem.'], 'B',
    'Komu? <b>kamarádovi</b> – 3. pád.'),
  match('30', 'c5.2', 'Přiřaď k ukázkám (30.1–30.4) básnický prostředek, který obsahují (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Oči měla modré jako nebe.', 'A', '<b>jako</b> nebe = přirovnání.'],
    ['Vítr si zpívá v korunách stromů.', 'B', 'Vítr zpívá jako člověk = zosobnění.'],
    ['Tichý, tichý, tichý je les.', 'D', 'Slovo se opakuje = opakování.'],
    ['Zlaté slunce za horou.', 'C', '<b>Zlaté</b> slunce = básnický přívlastek.'],
  ], ['přirovnání', 'zosobnění', 'básnický přívlastek', 'opakování slova', 'rým']),
]);
