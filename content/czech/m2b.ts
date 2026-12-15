import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M2B: CzLesson[] = [
  // ───────────────────────── 2.5 ─────────────────────────
  {
    id: '2.5', name: 'Zájmena a číslovky',
    steps: [
      step('Druhy zájmen', 'Zájmena: co zastupují a jaké jsou druhy', [
        p('<b>Zájmena</b> zastupují jiná slova (podstatná jména a přídavná jména) nebo na ně odkazují. Skloňují se, ale mají vlastní tvary.'),
        box('Devět druhů zájmen', [
          '<b>osobní:</b> já, ty, on, ona, ono, my, vy, oni',
          '<b>zvratné:</b> se, si, sebe, sobě, sebou (týkají se podmětu: <i>Myje se. Koupil si kolo.</i>)',
          '<b>přivlastňovací:</b> můj, tvůj, náš, váš, jeho, její, jejich, svůj',
          '<b>ukazovací:</b> ten, tento, onen, takový, týž, tamten',
          '<b>tázací:</b> kdo? co? jaký? který? čí?',
          '<b>vztažná:</b> který, jenž, jaký, kdo, co, čí (uvozují vedlejší větu)',
          '<b>neurčitá:</b> někdo, něco, některý, nějaký, kdosi, cosi',
          '<b>záporná:</b> nikdo, nic, žádný, ničí, nijaký',
          '<b>vymezovací:</b> každý, všechen, sám, jiný, veškerý',
        ]),
        mem(L('1. <b>Zvratné se/si</b> se vztahuje k podmětu věty.', '2. <b>Tázací</b> zájmeno stojí v otázce, <b>vztažné</b> uvozuje vedlejší větu: <i>Kdo to ví? × Ten, kdo to ví, mlčí.</i>', '3. Zájmena <b>který</b>, <b>jaký</b> a <b>čí</b> mohou být tázací i vztažná. Rozhodni podle věty.')),
        sub('Zájmeno „jenž“'),
        p('<b>Jenž</b> je vztažné zájmeno, které uvozuje vedlejší větu přívlastkovou a odkazuje na podstatné jméno před sebou: <i>Dům, <b>jehož</b> střecha spadla, je prázdný.</i> Tvary: jenž, jehož, jemuž, jejž, němž, jímž, jejichž, jíž.'),
      ], [
        ex('druh zájmena', 'Urči druh zájmena „sobě“ ve větě „Koupil sobě nové boty“.', [['Vztahuje se k podmětu?', 'Ano, k tomu, kdo koupil.'], ['Je to tvar zájmena <b>se/si/sebe</b>?', 'Ano, 3. pád od sebe.']], 'zvratné zájmeno'),
        ex('druh zájmena', 'Urči druh zájmena „jehož“ ve větě „Muž, jehož auto stálo před domem, zazvonil.“', [['Uvozuje vedlejší větu?', 'Ano.'], ['Odkazuje na slovo muž?', 'Ano.']], 'vztažné zájmeno'),
      ]),
      step('Tvary zájmen', 'Zájmena po předložce a zvláštní tvary', [
        p('Osobní zájmena mají několik tvarů. Hlavně se mění <b>po předložce</b>: místo „jeho, jemu, ji“ stojí <b>něho, němu, ni</b>.'),
        box('Tvary po předložce (n-)', [
          '<b>on:</b> bez <b>něho</b>, k <b>němu</b>, o <b>něm</b>, s <b>ním</b> (ne „s jím“)',
          '<b>ona:</b> bez <b>ní</b>, k <b>ní</b>, o <b>ní</b>, s <b>ní</b>; ale: vidím <b>ji</b>, dal jsem <b>jí</b>',
          '<b>oni:</b> pro <b>ně</b>, k <b>nim</b>, o <b>nich</b>, s <b>nimi</b>; ale: vidím <b>je</b>, dal jsem <b>jim</b>',
        ]),
        box('Mě × mně a ti × tě', [
          '<b>mě</b> (2. a 4. pád): vidí <b>mě</b>, bez <b>mě</b>',
          '<b>mně</b> (3. a 6. pád): dal <b>mně</b>, o <b>mně</b>',
          '<b>tě</b> (4. pád): vidím <b>tě</b> · <b>ti</b> (3. pád): dám <b>ti</b>',
        ]),
        trap('<b>Jí</b> a <b>ji</b>: <i>Vidím <b>ji</b></i> (4. pád, koho?), <i>dám <b>jí</b> knihu</i> (3. pád, komu?). A pozor: <b>jí</b> je i sloveso jíst: <i>Pes jí maso.</i>'),
        trap('<b>Ně</b> a <b>nich</b> se píše jen po předložce: <i>pro <b>ně</b></i> (4. pád od oni), <i>o <b>nich</b></i>. Bez předložky je <b>je</b>: <i>vidím <b>je</b></i>.'),
      ], [
        ex('tvar zájmena', 'Doplň tvar zájmena „on“: „Šla jsem k ___ pro radu.“', [['Je tu předložka?', 'Ano, k.'], ['Po předložce se objeví n-.', '3. pád od on po předložce: <b>němu</b>.']], 'němu'),
      ]),
      step('Číslovky', 'Číslovky: druhy a skloňování', [
        p('<b>Číslovky</b> říkají, <b>kolik</b> něčeho je, v jakém <b>pořadí</b> něco je nebo kolikrát se něco děje.'),
        box('Druhy číslovek', [
          '<b>základní:</b> jeden, dva, tři, deset, sto, tisíc (kolik?)',
          '<b>řadové:</b> první, druhý, třetí, desátý (kolikátý?)',
          '<b>násobné:</b> dvakrát, třikrát, dvojí, trojí, dvojnásobný (kolikrát? kolikerý?)',
          '<b>druhové:</b> dvoje, troje, čtvery (kolikery? — dvoje boty, troje dveře)',
          '<b>neurčité:</b> několik, mnoho, málo, kolik, tolik, pár (neurčitý počet)',
        ]),
        box('Dva, dvě, oba, obě', [
          '<b>dva</b> (m.), <b>dvě</b> (ž., stř.): dva muži, dvě ženy, dvě auta',
          '<b>2. pád:</b> dvou · <b>3. pád:</b> dvěma · <b>7. pád:</b> dvěma',
          '<b>oba</b> (m. a stř.), <b>obě</b> (ž., stř.): oba bratři, obě sestry',
          '<b>2. a 6. pád:</b> obou · <b>3. a 7. pád:</b> oběma',
        ]),
        box('Tři, čtyři, pět a víc', [
          '<b>tři:</b> tří, třem, tři, o třech, se třemi',
          '<b>čtyři:</b> čtyř, čtyřem, čtyři, o čtyřech, se čtyřmi',
          '<b>pět a víc:</b> pěti, pěti, pět, o pěti, s pěti',
        ]),
        trap('<b>Několik</b> je neurčitá číslovka a po ní následuje <b>2. pád množného čísla</b>: několik <b>lidí</b>, několik <b>měsíců</b>. Podmět ve větě má pak <b>sloveso ve středním rodu</b>: <i>Několik lidí <b>přišlo</b>.</i> Totéž u <b>kolik, tolik, mnoho, málo, pět…</b>.'),
      ], [
        ex('skloňování', 'Doplň tvar: „Mluvila jsem s ___ (oba) bratry.“', [['7. pád, mužský rod, množné číslo.', '<b>oběma</b>']], 'oběma'),
        ex('druh číslovky', 'Urči druh číslovky „několik“ ve větě „Několik žáků přišlo pozdě.“', [['Říká přesný počet?', 'Ne.']], 'neurčitá číslovka'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: zájmena a číslovky', [
        traps('Pozor, chyták (zájmena a číslovky)', [
          ['se', 'Zvratné zájmeno (<i>myje se</i>), předložka (<i>se sestrou</i>) nebo součást slovesa (<i>bojí se</i>). Zkus, jestli jde dosadit „s“.'],
          ['ně × je × jí × ji', '<b>Ně</b> je tvar po předložce (<i>pro ně</i>). <b>Je</b> bez předložky (<i>vidím je</i>). <b>Jí</b> je 3. pád (<i>dám jí</i>) a také sloveso (<i>jí maso</i>). <b>Ji</b> je 4. pád (<i>vidím ji</i>).'],
          ['jejichž × jehož × jíž', 'To jsou tvary vztažného zájmena <b>jenž</b>. Ptej se: co to uvozuje? Vedlejší větu s odkazem na předchozí slovo.'],
          ['čí × který × jaký', 'Mohou být tázací (otázka) i vztažná (vedlejší věta). Podívej se, jestli je za nimi vedlejší věta.'],
          ['kolik, mnoho, několik', 'Neurčité číslovky. Po nich je podstatné jméno ve 2. pádě. <i>Přišlo několik lidí.</i> (střední rod!)'],
          ['oba × obě × obou × oběma', '<b>Oba</b> = mužský (a střední) rod, <b>obě</b> = ženský a střední. <b>Obou</b> = 2. a 6. pád, <b>oběma</b> = 3. a 7. pád.'],
          ['dvě × dva × dvou × dvěma', '<b>Dva</b> pro mužský, <b>dvě</b> pro ženský a střední. 2. a 6. pád <b>dvou</b>, 3. a 7. pád <b>dvěma</b>.'],
          ['jeden, jedna, jedno', 'Tvary čísla <b>1</b> se skloňují jako zájmeno <b>ten</b>: jednoho, jednomu, jedním.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Jaký druh zájmena je slovo „se“ ve větě „Sestra se umyla“?', ['zvratné', 'osobní', 'ukazovací', 'neurčité'], 'zvratné', L('Vztahuje se k podmětu (sestra).', 'Je to <b>zvratné</b> zájmeno.')),
      mc('Jaký druh zájmena je slovo „kterou“ ve větě „Kniha, kterou čtu, je dobrá“?', ['vztažné', 'tázací', 'ukazovací', 'záporné'], 'vztažné', L('Uvozuje vedlejší větu a odkazuje na slovo kniha.', 'Je to vztažné zájmeno.')),
      mc('Které slovo je záporné zájmeno?', ['nikdo', 'někdo', 'každý', 'tento'], 'nikdo', L('Záporná zájmena: nikdo, nic, žádný, ničí.', 'Ostatní jsou neurčité, vymezovací nebo ukazovací.')),
      mc('Které slovo je řadová číslovka?', ['třetí', 'tři', 'třikrát', 'trojí'], 'třetí', L('Odpovídá na otázku kolikátý?', 'Je to řadová číslovka.')),
      mc('Doplň správný tvar: „Mluvil jsem s ___ kamarády.“', ['oběma', 'obou', 'oba', 'obě'], 'oběma', L('7. pád mužského rodu množného čísla.', 'Správně: <b>s oběma kamarády</b>.')),
      mc('Jaké slovo je „jejichž“ ve větě „Lidé, jejichž dům stojí u řeky, jsou milí“?', ['vztažné zájmeno', 'osobní zájmeno', 'číslovka', 'přídavné jméno'], 'vztažné zájmeno', L('Je to tvar zájmena <b>jenž</b>.', 'Uvozuje vedlejší větu.')),
      mc('Které slovo je neurčitá číslovka?', ['několik', 'pět', 'pátý', 'dvojí'], 'několik', L('Neříká přesný počet.', 'Je to neurčitá číslovka.')),
      mc('Doplň správný tvar zájmena „on“: „Šel jsem k ___ pro radu.“', ['němu', 'jemu', 'jeho', 'ho'], 'němu', L('Po předložce k se objeví <b>n-</b>.', 'Správně: <b>k němu</b>.')),
    ],
    cards: [
      card('Druhy zájmen', 'osobní, zvratné, přivlastňovací, ukazovací, tázací, vztažná, neurčitá, záporná, vymezovací', 'Devět druhů.'),
      card('Zvratné zájmeno', 'se, si, sebe, sobě, sebou', 'Vztahuje se k podmětu: myje se.'),
      card('Zájmeno „jenž“ – tvary', 'jehož, jemuž, jejž, němž, jímž, jejichž, jíž', 'Je vztažné.'),
      card('Zájmena po předložce', 'k němu, bez něho, o něm, s ním; pro ně, o nich', 'Místo j- je n-.'),
      card('Jí × ji', 'jí = 3. pád (dám jí) nebo sloveso jíst; ji = 4. pád (vidím ji)', 'Podle otázky komu? × koho?'),
      card('Mě × mně', 'mě = 2. a 4. pád, mně = 3. a 6. pád', 'Vidí mě. Dal mně. O mně.'),
      card('Druhy číslovek', 'základní, řadové, násobné, druhové, neurčité', 'pět, pátý, pětkrát, patery, několik.'),
      card('Dva × dvě; oba × obě', 'dva, oba = mužský; dvě, obě = ženský a střední', 'Dva muži, dvě ženy.'),
      card('Dva a oba: 2., 3., 6., 7. pád', 'dvou, dvěma, o dvou, s dvěma; obou, oběma, o obou, s oběma', '2. a 6. pád končí -ou, 3. a 7. -ěma.'),
      card('Shoda po „několik“', 'Sloveso ve středním rodu: Několik lidí přišlo', 'Platí i pro kolik, tolik, mnoho, málo, pět.'),
    ],
  },

  // ───────────────────────── 2.6 ─────────────────────────
  {
    id: '2.6', name: 'Slovesa',
    steps: [
      step('Slovesné kategorie', 'Osoba, číslo, čas, způsob, rod a vid', [
        p('Sloveso říká, <b>co kdo dělá</b> nebo <b>co se s ním děje</b>. Ve slovesném tvaru poznáš šest věcí: osobu, číslo, čas, způsob, rod a vid.'),
        box('Osoba a číslo', [
          '<b>1. osoba:</b> já čtu, my čteme',
          '<b>2. osoba:</b> ty čteš, vy čtete',
          '<b>3. osoba:</b> on čte, oni čtou',
        ]),
        box('Čas', [
          '<b>přítomný:</b> čtu, píšeš, jde',
          '<b>minulý:</b> četl jsem, psal, šla',
          '<b>budoucí:</b> budu číst, napíšu (dokonavé: v přítomném tvaru, ale budoucí význam), půjdu',
        ]),
        box('Způsob', [
          '<b>oznamovací:</b> čtu, četl jsem, budu číst',
          '<b>rozkazovací:</b> čti! čtěte! pojď! pojďme!',
          '<b>podmiňovací:</b> četl bych, četla bys, četli bychom',
        ]),
        box('Rod a vid', [
          '<b>činný rod:</b> Pes ohlodal kost. Podmět dělá děj.',
          '<b>trpný rod:</b> Kost byla ohlodána psem. Děj se děje s podmětem.',
          '<b>nedokonavý vid:</b> psát, číst, dělat (děj trvá)',
          '<b>dokonavý vid:</b> napsat, přečíst, udělat (děj je dokončen)',
        ]),
        mem(L('1. <b>Dokonavé</b> sloveso nemá budoucí čas se slovem <b>budu</b>: ne „budu napsat“, ale <b>napíšu</b>.', '2. Nedokonavé sloveso má budoucí čas se slovem <b>budu</b>: budu psát.', '3. Slovesný rod: činný (já píšu) × trpný (je psán).')),
      ], [
        ex('slovesný tvar', 'Urči osobu, číslo a čas: „přijdeme“.', [['Kdo koná?', 'My → 1. osoba množného čísla.'], ['Co se stane?', 'Děj teprve nastane: <b>budoucí čas</b>, dokonavé sloveso.']], '1. osoba, množné číslo, budoucí čas'),
        ex('vid', 'Urči vid slovesa „napsat“.', [['Je děj dokončen?', 'Ano, <b>dokonavý</b>.']], 'dokonavý vid'),
      ]),
      step('Časování', 'Časování: koncovky, vzory a tvary', [
        p('Sloveso se <b>časuje</b>. Podle koncovky 3. osoby jednotného čísla se řadí do <b>vzorů</b>:'),
        box('Vzory časování', [
          '<b>nese</b> (-e): nese, nesu, nesou · <b>peče</b>: peče, peču, pečou · <b>bere</b>',
          '<b>tiskne</b> (-ne): tiskne, tisknu, tisknou',
          '<b>mine</b> (-ne): mine, minu, minou',
          '<b>kryje</b> (-je): kryje, kryju, kryjí',
          '<b>sází</b> (-í): sází, sázím, sázejí',
          '<b>trpí</b> (-í): trpí, trpím, trpí',
          '<b>dělá</b> (-á): dělá, dělám, dělají',
        ]),
        trap('<b>Oni</b> se časuje u různých vzorů jinak: <b>nesou, tisknou, kryjí, trpí, dělají</b>. Cermat se v testech ptal na správný tvar: „<i>Co tyto učitelky ___ (dělat) v pátek?</i>“ → <b>dělají</b>. Podle koncovky vzoru (-í, -ou, -ejí, -í).'),
        sub('Příčestí a shoda'),
        p('V minulém čase se používá <b>příčestí</b> a pomocné sloveso <b>být</b>: <i>přišel jsem</i>, <i>přišli jste</i>. U <b>3. osoby</b> pomocné sloveso nestojí: <i>přišel, přišla, přišlo, přišli, přišly, přišla</i>.'),
        box('Shoda příčestí s podmětem', [
          '<b>muži přišli</b> (mužský životný → -i)',
          '<b>stoly byly</b> (mužský neživotný → -y)',
          '<b>ženy přišly</b> (ženský → -y)',
          '<b>města byla</b> (střední → -a)',
          '<b>děti přišly</b> (děti jsou ženský rod, množné číslo → -y)',
        ]),
        trap('<b>Několik lidí přišlo</b> (ne přišli!), <b>pět žáků napsalo</b>. Po číslovkách pět a víc se přísudek dává do <b>středního rodu</b>. Ale u <b>dva, tři, čtyři</b> stojí přísudek v množném čísle: <i>Dva žáci přišli.</i>'),
      ], [
        ex('časování', 'Napiš 3. osobu množného čísla od slova „trpět“.', [['Vzor: trpí.', '<b>trpí</b> (jedn. i množné: on trpí, oni trpí)']], 'trpí'),
        ex('shoda', 'Doplň: „Kolik žáků ___ (přijít)?“', [['Po kolik používáme střední rod.', '<b>přišlo</b>']], 'přišlo'),
      ]),
      step('Slovesný tvar složený', 'Složené tvary, trpný rod a podmiňovací způsob', [
        p('Slovesný tvar může být <b>jednoduchý</b> (jedno slovo: čte, jdu) nebo <b>složený</b> (víc slov: <i>budu číst, četl jsem, četl bych</i>).'),
        box('Složené tvary', [
          '<b>budoucí čas:</b> budu psát, budeš číst, bude spát (jen u nedokonavých sloves)',
          '<b>minulý čas:</b> psal jsem, psala jsi, psal (3. osoba bez „je“)',
          '<b>podmiňovací:</b> psal bych, psal bys, psal by, psali bychom, psali byste, psali by',
          '<b>trpný rod:</b> je psán, byl napsán, bude napsán',
        ]),
        trap('<b>Bych, bys, by, bychom, byste</b> jsou tvary pomocného slovesa <b>být</b> v podmiňovacím způsobu. <b>Aby</b> je spojka + by: <i>Přišel, aby pomohl.</i> A pozor na <b>by</b> a <b>bi</b>: ne „bi“, ne „bysme“, ale <b>bychom</b>.'),
        trap('Slovo <b>se</b> je u sloves <b>zvratné</b>: <i>bojí se, směje se</i> je součást slovesa. U trpného rodu je „se“ ve stylu <i>Dům se staví</i> (zvratné trpné).'),
      ], [
        ex('slovesný tvar', 'Kolik slov má složený tvar „byl bych čekal“?', [['Pomocné sloveso: byl, bych.', 'Plus významové sloveso čekal.'], ['Počet slov: 3.', '']], 'tři slova'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: slovesa', [
        traps('Pozor, chyták (slovesa)', [
          ['Jsou × se × byl', '<b>Jsem, jsi, jsme, jste</b> jsou tvary slovesa <b>být</b>. <b>Se</b> je zvratné zájmeno. Nezaměňuj je.'],
          ['Vid', '<b>Dokonavé</b> sloveso odpovídá na otázku <i>co udělat?</i> (napsat), <b>nedokonavé</b> na <i>co dělat?</i> (psát). Např. <b>kopat × kopnout</b>.'],
          ['Rozkazovací způsob', '<b>Čti, jdi, pojď, buď</b>. Pozor na tvary od <b>jít</b> (jdi, pojď) a <b>být</b> (buď).'],
          ['Oznamovací × rozkazovací', 'Rozkazovací jsou např. <b>běž, pojď, buď</b>. Tvary <b>běží, přijde, je</b> jsou oznamovací.'],
          ['Slovesný rod', 'Trpný rod: <b>je postaven, byl napsán</b>. Zvratné <b>se</b> není trpný rod, např. <i>Dům se staví</i> bývá zvratné trpné.'],
          ['Shoda přísudku', 'Zapomnětlivost a roztržitost (podmět ženského rodu) → <b>způsobily</b>. Několik lidí → <b>přišlo</b>. Pět žáků → <b>napsalo</b>. Děti → <b>přišly</b>.'],
          ['3. osoba množného čísla', 'Koncovka podle vzoru: <b>nesou, tisknou, kryjí, trpí, dělají</b>. Nezaměň s -ej (hovorové).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která slovesná forma je v budoucím čase?', ['budeme psát', 'píšeme', 'psali jsme', 'pište'], 'budeme psát', L('Budoucí čas nedokonavého slovesa: budu + infinitiv.', 'Správně: <b>budeme psát</b>.')),
      mc('Které sloveso je dokonavé?', ['napsat', 'psát', 'píšu', 'psal'], 'napsat', L('Dokonavé: co udělat?', 'Je to <b>napsat</b>.')),
      mc('Který tvar je rozkazovací způsob?', ['piš', 'píšu', 'psal', 'napíše'], 'piš', L('Rozkazovací: piš! pište!', 'Správně: <b>piš</b>.')),
      mc('Ve které větě je sloveso v trpném rodě?', ['Dům byl postaven.', 'Dům stojí.', 'Postavím dům.', 'Dům postavili.'], 'Dům byl postaven.', L('Podmět dům je ten, s kým se něco dělá.', 'Správně: <b>byl postaven</b>.')),
      mc('Doplň správně: „Kluci včera ___ domů.“', ['šli', 'šly', 'šla', 'šlo'], 'šli', L('Podmět <b>kluci</b> je mužský rod životný.', 'Správně: <b>šli</b>.')),
      mc('Který tvar je podmiňovací způsob?', ['já bych šel', 'já jdu', 'jdi', 'šel jsem'], 'já bych šel', L('Podmiňovací způsob má tvar <b>bych, bys, by</b> + příčestí.', 'Správně: <b>bych šel</b>.')),
      mc('Který tvar je 3. osoba množného čísla slovesa „psát“?', ['píší', 'píšu', 'píšeš', 'píše'], 'píší', L('Oni píší.', 'Správně: <b>píší</b>.')),
      mc('Doplň správně: „Kolik žáků ___ do školy?“', ['přišlo', 'přišli', 'přišly', 'přišla'], 'přišlo', L('Po slově kolik je přísudek ve středním rodu.', 'Správně: <b>přišlo</b>.')),
    ],
    cards: [
      card('Co poznáš ve slovesném tvaru?', 'osobu, číslo, čas, způsob, rod, vid', 'čtu: 1. os., jedn. č., přítomný, oznamovací, činný, nedok.'),
      card('Tři způsoby', 'oznamovací, rozkazovací, podmiňovací', 'čte × čti × četl by.'),
      card('Dokonavý × nedokonavý vid', 'dokonavý: co udělat? (napsat); nedokonavý: co dělat? (psát)', 'Dokonavé nemá „budu + infinitiv“.'),
      card('Činný × trpný rod', 'činný: pes kousl; trpný: byl kousnut psem', 'Trpný rod: být + příčestí trpné.'),
      card('Podmiňovací způsob', 'bych, bys, by, bychom, byste, by + příčestí', 'psal bych, psali bychom.'),
      card('Shoda příčestí', 'm. živ. -i, m. neživ. -y, ž. -y, stř. -a', 'muži přišli, stoly byly, ženy přišly, města byla.'),
      card('Několik / pět žáků – přísudek', 've středním rodu: několik lidí přišlo', 'Po dva, tři, čtyři: dva žáci přišli.'),
      card('3. osoba množného čísla', 'nesou, tisknou, kryjí, trpí, dělají', 'Podle vzoru slovesa.'),
      card('Rozkazovací způsob od jít, být, psát', 'jdi / pojď, buď, piš', 'Pojďme, buďte, pište.'),
      card('Je „se“ vždy zájmeno?', 'Ne: zvratné zájmeno, předložka (se sestrou), součást slovesa (bojí se)', 'Záleží na větě.'),
    ],
  },

  // ───────────────────────── 2.7 ─────────────────────────
  {
    id: '2.7', name: 'Spisovné tvary',
    steps: [
      step('Spisovné a nespisovné', 'Spisovný jazyk a nespisovné tvary', [
        p('<b>Spisovný jazyk</b> je správná, kultivovaná podoba češtiny. Používá se ve škole, v testech a v úředních textech. <b>Nespisovné</b> (obecně české) tvary se objevují v běžné mluvě.'),
        box('Nejčastější nespisovné tvary', [
          '<b>-ej</b> místo <b>-ý</b>: <i>velkej</i> → <b>velký</b>, <i>nějakej</i> → <b>nějaký</b>',
          '<b>-ejch, -ejm</b> místo <b>-ých, -ým</b>: <i>malejch</i> → <b>malých</b>',
          '<b>-ama</b> místo <b>-y</b>: <i>s kamarádama</i> → <b>s kamarády</b>, <i>s koňma</i> → <b>s koňmi</b>',
          '<b>v-</b> na začátku: <i>vokno</i> → <b>okno</b>, <i>votec</i> → <b>otec</b>',
          '<b>sme, bysme</b> místo <b>jsme, bychom</b>',
          '<b>í</b> místo <b>é</b>: <i>mlíko</i> → <b>mléko</b>, <i>dobrí</i> → <b>dobré</b>',
        ]),
        mem(L('1. Když píšeš, vyber vždy tvar, který zná <b>slovník spisovné češtiny</b>.', '2. Nespisovný tvar se často pozná podle zvláštní koncovky (-ej, -ma, -ejch).', '3. Spisovně bývá <b>bychom, jsme, chceme</b>, nespisovně <b>bysme, sme, chcem</b>.')),
      ], [
        ex('spisovné', 'Přepiš spisovně: „Ňáký malej kluk šel s kamarádama.“', [['Nespisovné tvary: ňáký, malej, kamarádama.', 'nějaký, malý, kamarády']], 'Nějaký malý kluk šel s kamarády.'),
      ]),
      step('Spisovný tvar slova', 'Úloha „napište správný spisovný tvar“', [
        p('V testech Cermatu dostaneš větu s <b>jedním slovem v závorce</b>. Ty ho máš <b>vložit ve správném tvaru</b> (pád, číslo, rod). Postup:'),
        mem(L('1. Zjisti, jaký <b>slovní druh</b> je slovo v závorce.', '2. Najdi <b>slovo, na které se vztahuje</b> (podstatné jméno, předložka, sloveso).', '3. Urči <b>pád, číslo a rod</b>.', '4. Použij správnou <b>koncovku</b> podle vzoru.')),
        box('Příklady z testů (cvičné věty)', [
          '<b>oba</b> → <i>Mluvila jsem s oběma</i> chlapci. (7. pád)',
          '<b>nabízený</b> → <i>Koupil jsem nabízenou</i> knihu. (4. pád, ženský rod)',
          '<b>zaměřený</b> → <i>Pracujeme na projektu zaměřeném</i> na mládež. (6. pád)',
          '<b>kolega</b> → <i>Mluvíme o kolezích</i>. (6. pád množného čísla)',
          '<b>pracující</b> → <i>Pomáhal jsem pracujícímu</i> člověku. (3. pád)',
          '<b>zvyklý</b> → <i>Dal jsem to zvyklému</i> hostu. (3. pád)',
          '<b>podezřelý</b> → <i>Šel k podezřelému</i> muži. (3. pád)',
          '<b>pořádaný</b> → <i>O pořádaném</i> festivalu se mluví. (6. pád)',
        ]),
        trap('Tvar <b>kolega</b> se skloňuje <b>jako předseda</b>, ale 6. pád množného čísla je <b>o kolezích</b> (ne o kolegách). Kolega je mužský rod životný: kolegové, kolegů, kolegům.'),
        trap('Přídavná jména <b>pracující, představující</b> a podobná se skloňují <b>jako jarní</b>: pracujícího, pracujícímu, pracujícím. Pozor na <b>-ího</b> (ne „-ýho“). V ženském rodě: <b>pracující, pracující, pracující</b> (stejný tvar).'),
      ], [
        ex('spisovný tvar', 'Doplň slovo „zvyklý“: „Dal jsem to ___ hostu.“ (3. pád)', [['3. pád, mužský rod: koncovka -ému.', '<b>zvyklému</b>']], 'zvyklému'),
        ex('spisovný tvar', 'Doplň slovo „nabízený“: „Koupili jsme ___ knihu.“', [['4. pád, ženský rod: koncovka -ou.', '<b>nabízenou</b>']], 'nabízenou'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: spisovnost a správný tvar', [
        traps('Pozor, chyták (spisovnost)', [
          ['oba → obou', '2. a 6. pád = <b>obou</b>, 3. a 7. pád = <b>oběma</b>. Nikdy ne „oběmi“, „obouch“.'],
          ['kolega → kolezích', 'Ne „kolegách“.'],
          ['nabízený, zaměřený, pořádaný', 'Přídavná jména typu mladý. Koncovky: -ého, -ému, -ém, -ým (m.); -ou (ž., 4. a 7. pád); -é (ž., 2. pád).'],
          ['pracující, představující', 'Skloňují se jako jarní: -ího, -ímu, -ím. Ženský rod se nemění.'],
          ['Dvouch? Dvěma?', 'Spisovně <b>dvou</b> (2., 6. pád), <b>dvěma</b> (3., 7. pád). „Dvouch“ neexistuje.'],
          ['-ejch, -ej, -ma', 'Nespisovné koncovky; v testu je poznáš jako chybu.'],
          ['sme, bysme, chcem', 'Spisovně: <b>jsme, bychom, chceme</b>.'],
          ['mlíko, vokno', 'Spisovně: <b>mléko, okno</b>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Které z následujících slov je spisovné?', ['malý', 'malej', 'malýmu', 'malejch'], 'malý', L('Nespisovné koncovky: -ej, -ýmu, -ejch.', 'Spisovně: <b>malý</b>.')),
      mc('Který tvar je spisovný?', ['s kamarády', 's kamarádama', 's kamarádoma', 's kamarádema'], 's kamarády', L('Nespisovná koncovka -ama.', 'Správně: <b>s kamarády</b>.')),
      mc('Které spojení je spisovné?', ['jsme byli', 'sme byli', 'jsem byli', 'jse byli'], 'jsme byli', L('Pomocné sloveso <b>být</b> v 1. osobě množného čísla.', 'Správně: <b>jsme</b>.')),
      mc('Jaký je 6. pád množného čísla slova „kolega“?', ['o kolezích', 'o kolegách', 'o kolegech', 'o kolegích'], 'o kolezích', L('Kolega je mužský rod životný.', 'Správně: <b>o kolezích</b>.')),
      mc('Doplň správný tvar: „Dal jsem to ___ muži.“ (podezřelý)', ['podezřelému', 'podezřelého', 'podezřelým', 'podezřelý'], 'podezřelému', L('3. pád, mužský rod.', 'Správně: <b>podezřelému</b>.')),
      mc('Doplň správný tvar: „Koupili jsme ___ knihu.“ (nabízený)', ['nabízenou', 'nabízená', 'nabízené', 'nabízeným'], 'nabízenou', L('4. pád, ženský rod: koncovka -ou.', 'Správně: <b>nabízenou</b>.')),
      mc('Které slovo je nespisovné?', ['ňákej', 'nějaký', 'některý', 'jakýsi'], 'ňákej', L('Spisovně: nějaký.', 'Nespisovné je <b>ňákej</b>.')),
      mc('Doplň správný tvar: „O ___ festivalu se mluví.“ (pořádaný)', ['pořádaném', 'pořádaný', 'pořádaným', 'pořádanému'], 'pořádaném', L('6. pád, mužský rod: koncovka -ém.', 'Správně: <b>o pořádaném festivalu</b>.')),
    ],
    cards: [
      card('Spisovné × nespisovné: velký, malý', 'velký, malý (ne velkej, malej)', 'Nespisovná koncovka -ej.'),
      card('Spisovně: s kamarády', 'ne s kamarádama', 'Koncovku -ama nepiš.'),
      card('Spisovně: jsme, bychom, chceme', 'ne sme, bysme, chcem', ''),
      card('Spisovně: okno, otec, mléko', 'ne vokno, votec, mlíko', ''),
      card('Oba – pády', 'oba, obou, oběma, obou, obě, o obou, s oběma', '2. a 6. = obou, 3. a 7. = oběma.'),
      card('Kolega – 6. pád množného čísla', 'o kolezích', 'Ne o kolegách.'),
      card('Dva – pády', 'dva/dvě, dvou, dvěma, dva/dvě, o dvou, s dvěma', ''),
      card('Pracující, představující – skloňování', 'pracujícího, pracujícímu, pracujícím', 'Jako jarní. Ženský rod se nemění.'),
      card('Nabízený, zaměřený, pořádaný – koncovky', 'm. 3. pád -ému, m. 6. pád -ém, ž. 4. pád -ou, ž. 7. pád -ou', 'Jako mladý.'),
      card('Jak vyberu správný tvar do věty?', 'slovní druh → vztažné slovo → pád, číslo, rod → koncovka podle vzoru', 'Čtyři kroky.'),
    ],
  },
];
