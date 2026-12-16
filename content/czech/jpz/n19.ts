// Test nanečisto z češtiny 19. Stejná stavba jako test 7, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const VANOCE = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Za oknem sněží potichu,
na stole hoří svíčky,
babička peče vánočku
a voní celá kuchyň.

(2) Táta nese stromeček
zelený jako jaro,
my věšíme na větve
skleněné ozdoby.

(3) A když se večer setmí,
zvoneček tiše cinká,
pod stromkem čeká překvapení
a v očích svítí hvězdy.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const DUHA = vt('Výchozí text k úlohám 6–10', `<b>(1)</b> Duha je optický jev. Vzniká, když sluneční světlo prochází kapkami vody. Každá z nich funguje jako malý hranol: paprsek se v ní <b>láme</b> a rozkládá na barvy.<br><b>(2)</b> Aby člověk duhu uviděl, musí mít slunce za zády a déšť před sebou. Proto duhu nejčastěji vidíme ráno nebo pozdě odpoledne, kdy je slunce nízko nad obzorem. Duha má sedm barev, od červené nahoře po fialovou dole.<br><b>(3)</b> Někdy se nad první duhou objeví ještě druhá, slabší. <b>Ta</b> má barvy seřazené opačně.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const DENIK = vt('Výchozí text k úlohám 18–23', `<b>Pondělí 4. srpna</b><br>Dneska byl můj první den na brigádě v cukrárně. Musela jsem vstát už v šest. Šéfová paní Horáková mi ukázala, jak se plní věnečky. Moc mi to nešlo, polovina krému skončila na mé zástěře. <u>Odpoledne jsem obsluhovala zákazníky u pultu.</u> Jeden pán si objednal dvacet kremrolí a pak zjistil, že nemá peníze. <u>Šéfová se jen zasmála a peníze mu půjčila.</u> Večer mě bolely nohy, ale těším se na zítřek.<br><b>Úterý 5. srpna</b><br>Dnes už mi věnečky šly líp. Ten pán přinesl peníze a jako poděkování nám dal krabici bonbonů.`);

const KOLOBEZKY = vt('Výchozí text k úlohám 25–28', 'Elektrické koloběžky jsou ve městech stále oblíbenější. Jsou rychlé, nehlučné a dají se snadno půjčit přes mobil. Přesto se o nich vedou spory. Lidé si stěžují, že koloběžky stojí <b>pohozené</b> na chodnících a překážejí chodcům. Některá města proto zavedla pravidla, kde se smějí parkovat. Za porušení hrozí pokuta. Myslím si, že koloběžky do měst patří, ale jezdci by měli být <b>ohleduplnější</b>. Rozumná pravidla pomohou chodcům i jezdcům.');

export const CJN19 = test('cjn19', '19', 'Test nanečisto z češtiny 19', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.1', 'Ve které větě je pravopisná chyba?',
    ['Na poli rostlo obilí.', 'Pes se vyvaloval v trávě.', 'Ten film byl nudný a zdlouhavý.', 'Ve škole jsme se učili o netopírech.'], 'D',
    'Správně <b>netopýrech</b> (netopýr – vyjmenované slovo).'),
  mc('2', 'c5.4', `${VANOCE}Které tvrzení odpovídá výchozímu textu?`,
    ['Stromeček nese táta.', 'Vánočku peče maminka.', 'Venku prší.', 'Ozdoby jsou ze dřeva.'], 'A',
    '„Táta nese stromeček“. Peče babička, sněží, ozdoby jsou skleněné.'),
  mc('3', 'c2.4', `${VANOCE}Které slovo z výchozího textu je <b>přídavné jméno</b>?`,
    ['potichu', 'skleněné', 'věšíme', 'tiše'], 'B',
    'Ozdoby (jaké?) <b>skleněné</b>.'),
  mc('4', 'c5.2', `${VANOCE}Ve kterém verši je <b>přirovnání</b>?`,
    ['na stole hoří svíčky', 'zelený jako jaro', 'a voní celá kuchyň', 'zvoneček tiše cinká'], 'B',
    'Zelený <b>jako</b> jaro.'),
  match('5', 'c3.4', 'Přiřaď k souvětím (5.1–5.3) druh vedlejší věty (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Nevím, kdo to udělal.', 'B', 'Nevím (co?) <b>kdo to udělal</b>.'],
    ['Kdo lže, ten krade.', 'A', 'Kdo krade? <b>Kdo lže</b> – podmětná.'],
    ['Bydlíme tam, kde končí město.', 'D', 'Kde? <b>kde končí město</b>.'],
  ], ['podmětná', 'předmětná', 'přívlastková', 'příslovečná místní', 'příslovečná časová']),
  yn('6', 'c6.1', `${DUHA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Duha vzniká, když světlo prochází kapkami vody.', 'A', 'Přímo v textu.'],
    ['Duhu uvidíme, když máme slunce před sebou.', 'N', 'Slunce musí být za zády.'],
    ['Červená barva je v duze nahoře.', 'A', 'Od červené nahoře.'],
    ['Druhá duha je výraznější než první.', 'N', 'Je slabší.'],
  ]),
  mc('7', 'c6.5', `${DUHA}K čemu odkazuje tučně vyznačené zájmeno <i>Ta</i> ve třetí části textu?`,
    ['k první duze', 'ke druhé duze', 'k barvě', 'ke kapce'], 'B',
    'Druhá, slabší duha má barvy opačně.'),
  mc('8', 'c2.6', `${DUHA}Které tvrzení o tučně vyznačeném slovese <i>láme</i> je pravdivé?`,
    ['Je ve 3. osobě čísla jednotného, v čase přítomném.', 'Je ve 3. osobě čísla množného, v čase přítomném.', 'Je ve 3. osobě čísla jednotného, v čase minulém.', 'Je v rozkazovacím způsobu.'], 'A',
    'Paprsek (on) se <b>láme</b> – 3. os. j. č., přítomný čas.'),
  mc('9', 'c4.3', `${DUHA}Které tvrzení je pravdivé?`,
    ['Výraz barva je nadřazený výrazu fialová.', 'Výraz fialová je nadřazený výrazu barva.', 'Výrazy červená a fialová jsou synonyma.', 'Výraz duha je podřazený výrazu kapka.'], 'A',
    'Fialová je druh <b>barvy</b>.'),
  multi('10', 'c2.2', `${DUHA}Vypiš z první části textu tři podstatná jména <b>rodu mužského</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['jev', 'hranol', 'paprsek'], 3,
    '<b>jev</b>, <b>hranol</b>, <b>paprsek</b>. Světlo je rodu středního, duha, kapka, voda, barva ženského.'),
  yn('11', 'c1.5', 'Rozhodni o každém slově, zda je zapsáno pravopisně správně (ANO), nebo ne (NE).', [
    ['objem', 'A', 'ob + jem.'],
    ['dvjeře', 'N', 'Správně <b>dveře</b>.'],
    ['mňoukat', 'A', 'Správně.'],
    ['zapoměl', 'N', 'Správně <b>zapomněl</b>.'],
  ]),
  txt('12', 'c4.5', 'Doplň chybějící slovo do ustáleného spojení (1 slovo):<br>Petr je nešikovný, má obě ruce *****.', ['levé'], 'Mít obě ruce <b>levé</b> = být nešikovný.'),
  ord('13', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'U výběhu se žirafami se ale zastavil a nechtěl jít dál.',
    'Nakonec jsme u žiraf strávili celou hodinu. Na lvy už nezbyl čas.',
    'V sobotu jsem vzal malého bráchu Tondu do zoo.',
    'Celou cestu tramvají mluvil jen o lvech. Těšil se, že uvidí, jak řvou.',
    '„Ony jsou tak vysoké! Jak dosáhnou na listy?“ ptal se a nespouštěl z nich oči.',
    'Ošetřovatel mu ukázal, jak žirafy omotávají jazyk kolem větví.',
  ], 'CDAEFB', 'Zoo (C) → o lvech (D) → u žiraf se zastavil (A) → otázka (E) → ošetřovatel (F) → hodina u žiraf (B).'),
  mc('14', 'c6.6', `${vt('Výchozí text k úloze 14', 'Prodám dětské kolo, velikost 24", modré, 18 převodů, málo používané. Cena 2 500 Kč. Volejte na 603 111 222, nejlépe po 17. hodině.')}Který slohový útvar výchozí text představuje?`,
    ['inzerát', 'vypravování', 'výklad', 'popis osoby'], 'A',
    'Krátká nabídka s cenou a kontaktem = <b>inzerát</b>.'),
  mc('15', 'c3.3', 'Která z možností je <b>věta jednoduchá</b>?',
    ['Ráno vstal, umyl se a odešel do školy.', 'Když přišel, sedl si.', 'Vím, že to zvládneš.', 'Pršelo, ale my jsme šli ven.'], 'A',
    'Jeden podmět a několikanásobný přísudek (vstal, umyl se, odešel) → věta jednoduchá.'),
  multi('16', 'c1.7', `${vt('Výchozí text k úloze 16', 'Ve středu jsme měli s třídou exkurzi do čokoládovny. Průvodkyně nám ukázala, jak se čokoláda vyrábí. Nejvíc nás bavilo ochutnávání. Pavel snědl tolik pralinek, že mu pak bilo špatně. Holky si kupovaly čokoládové srdíčka pro maminky. Na zpáteční cestě jsme zpívali a vyprávěly si vtipy. Byl to nejlepší letošní výlet. Příští rok chceme jet zas, tentokrát do pyvovaru na limonády.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['bylo', 'čokoládová', 'vyprávěli', 'pivovaru'], 4,
    '<b>bylo</b> (být), <b>čokoládová</b> srdíčka (střední rod), <b>vyprávěli</b> (smíšená třída), <b>pivovaru</b>.'),
  txt('17.1', 'c4.6', 'Napiš <b>příponu</b> slova <b>pekař</b> (bez koncovky).', ['ař', '-ař'], 'pek-<b>ař</b>.'),
  txt('17.2', 'c4.6', 'Napiš <b>předponu</b> slova <b>odjezd</b>.', ['od', 'od-'], '<b>od</b>-jezd.'),
  yn('18', 'c6.1', `${DENIK}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Pisatelka má brigádu v cukrárně.', 'A', 'První věta.'],
    ['První den jí plnění věnečků šlo skvěle.', 'N', 'Moc jí to nešlo.'],
    ['Pán si objednal dvacet kremrolí.', 'A', 'Přímo v textu.'],
    ['Pán peníze nikdy nevrátil.', 'N', 'V úterý je přinesl.'],
  ]),
  multi('19', 'c3.2', `${DENIK}Z prvního podtrženého úseku vypiš <b>příslovečné určení času</b> a <b>předmět</b> (jen podstatné jméno), z druhého <b>podmět</b>.`, ['odpoledne', 'zákazníky', 'šéfová'], 3,
    '(Kdy?) <b>odpoledne</b>; obsluhovala (koho?) <b>zákazníky</b>; kdo se zasmál? <b>šéfová</b>.'),
  mc('20', 'c4.2', `${DENIK}Které slovo je v kontextu textu <b>synonymem</b> slova <i>zákazníky</i>?`,
    ['prodavače', 'kupující', 'kuchaře', 'sousedy'], 'B',
    'Zákazníci = <b>kupující</b>.'),
  mc('21', 'c6.5', `${DENIK}Ke komu odkazuje slovo <i>mu</i> ve druhém podtrženém úseku?`,
    ['k pisatelce', 'k paní Horákové', 'k pánovi, který neměl peníze', 'k cukráři'], 'C',
    'Šéfová půjčila peníze <b>pánovi</b>.'),
  mc('22', 'c2.3', `${DENIK}Které podstatné jméno z textu je <b>vlastní jméno</b>?`,
    ['cukrárně', 'Horáková', 'zástěře', 'srpna'], 'B',
    '<b>Horáková</b> je příjmení = vlastní jméno.'),
  mc('23', 'c5.3', `${DENIK}Který útvar výchozí text představuje?`,
    ['deník', 'dopis', 'zpráva', 'pohádka'], 'A',
    'Záznamy podle dnů, psané v 1. osobě → <b>deník</b>.'),
  mc('24', 'c3.6', 'Ve kterém souvětí je správně zapsána interpunkce?',
    ['Kdyby nepršelo šli bychom ven.', 'Nevím, jestli mám jít, nebo zůstat.', 'Ten pes, co štěká je náš.', 'Řekla že, přijde.'], 'B',
    'A: …nepršelo<b>,</b> šli. C: …štěká<b>,</b> je. D: Řekla<b>,</b> že přijde.'),
  yn('25', 'c6.1', `${KOLOBEZKY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Koloběžky se dají půjčit přes mobil.', 'A', 'Přímo v textu.'],
    ['Elektrické koloběžky jsou hlučné.', 'N', 'Jsou nehlučné.'],
    ['Všechna města koloběžky zakázala.', 'N', 'Některá zavedla pravidla.'],
    ['Za porušení pravidel může hrozit pokuta.', 'A', 'Přímo v textu.'],
  ]),
  mc('26', 'c3.5', `${KOLOBEZKY}Jaký je významový poměr mezi větami v souvětí <i>Koloběžky do měst patří, ale jezdci by měli být ohleduplnější</i>?`,
    ['slučovací', 'odporovací', 'vylučovací', 'důsledkový'], 'B',
    '<b>ale</b> = odporovací.'),
  mc('27', 'c4.2', `${KOLOBEZKY}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova pohozené je odhozené, antonymem slova ohleduplnější je bezohlednější.', 'Synonymem slova pohozené je uklizené, antonymem slova ohleduplnější je bezohlednější.', 'Synonymem slova pohozené je odhozené, antonymem slova ohleduplnější je slušnější.', 'Synonymem slova pohozené je uklizené, antonymem slova ohleduplnější je slušnější.'], 'A',
    'Pohozené = <b>odhozené</b>; ohleduplnější × <b>bezohlednější</b>.'),
  mc('28', 'c6.3', `${KOLOBEZKY}Jaký postoj má autor ke koloběžkám?`,
    ['Chce je ve městech úplně zakázat.', 'Do měst podle něj patří, ale jezdci se mají chovat ohleduplněji.', 'Nic mu na nich nevadí.', 'Myslí si, že jsou příliš drahé.'], 'B',
    '„koloběžky do měst patří, ale jezdci by měli být ohleduplnější“.'),
  txt('29.1', 'c2.4', 'Napiš 2. stupeň přídavného jména <b>vysoký</b>.', ['vyšší'], 'vysoký – <b>vyšší</b> – nejvyšší.'),
  txt('29.2', 'c2.2', 'Napiš 7. pád množného čísla slova <b>ruka</b> (část těla).', ['rukama'], 'S <b>rukama</b> (dvojné číslo).'),
  match('30', 'c4.6', 'Přiřaď ke slovům (30.1–30.4) způsob, jakým vznikla (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['nadpis', 'A', 'psát + předpona <b>nad-</b>.'],
    ['zubař', 'B', 'zub + přípona <b>-ař</b>.'],
    ['dalekohled', 'C', 'daleko + hledět = <b>skládání</b>.'],
    ['ČT', 'D', 'Česká televize = <b>zkratka</b>.'],
  ], ['odvozování předponou', 'odvozování příponou', 'skládání', 'zkratka', 'přejímání z cizího jazyka']),
]);
