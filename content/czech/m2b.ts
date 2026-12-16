import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M2B: CzLesson[] = [
  // ───────────────────────── 2.5 ─────────────────────────
  {
    id: '2.5', name: 'Zájmena a číslovky',
    steps: [
      step('Druhy zájmen', 'Zájmena: co zastupují a jaké jsou druhy', [
        p('<b>Zájmena</b> zastupují jiná slova (podstatná jména a přídavná jména) nebo na ně odkazují. Skloňují se, ale mají vlastní tvary.'),
        box('Sedm druhů zájmen', [
          '<b>osobní:</b> já, ty, on, ona, ono, my, vy, oni a <b>zvratné se, si, sebe, sobě, sebou</b> (vztahuje se k podmětu: <i>Myje se. Koupil si kolo.</i>)',
          '<b>přivlastňovací:</b> můj, tvůj, jeho, její, náš, váš, jejich a <b>zvratné svůj</b>',
          '<b>ukazovací:</b> ten, tento, onen, takový, týž, tentýž, sám',
          '<b>tázací:</b> kdo? co? jaký? který? čí?',
          '<b>vztažná:</b> kdo, co, jaký, který, čí, jenž (uvozují vedlejší větu)',
          '<b>neurčitá:</b> někdo, něco, nějaký, některý, něčí, kdosi, kdokoli, každý, všechen',
          '<b>záporná:</b> nikdo, nic, nijaký, žádný, ničí',
        ]),
        mem(L('1. <b>Zvratné se/si/sebe</b> se vztahuje k podmětu věty.', '2. <b>Tázací</b> zájmeno stojí v otázce, <b>vztažné</b> uvozuje vedlejší větu: <i>Kdo to ví? × Ten, kdo to ví, mlčí.</i>', '3. Zájmena <b>který</b>, <b>jaký</b> a <b>čí</b> mohou být tázací i vztažná. Rozhodni podle věty.')),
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
          '<b>násobné:</b> dvakrát, třikrát, desetkrát, dvojnásobný (kolikrát?)',
          '<b>druhové:</b> dvojí, trojí, čtverý (kolikerý? dvojí chléb = dva druhy) a u pomnožných jmen dvoje, troje (dvoje dveře, troje kalhoty)',
          '<b>neurčité:</b> několik, mnoho, málo, kolik, tolik, pár (neurčitý počet)',
        ]),
        box('Dva, dvě, oba, obě', [
          '<b>dva</b> (m.), <b>dvě</b> (ž., stř.): dva muži, dvě ženy, dvě auta',
          '<b>2. pád:</b> dvou · <b>3. pád:</b> dvěma · <b>7. pád:</b> dvěma',
          '<b>oba</b> (jen mužský rod), <b>obě</b> (ženský a střední rod): oba bratři, obě sestry, obě okna',
          '<b>2. a 6. pád:</b> obou · <b>3. a 7. pád:</b> oběma',
        ]),
        box('Tři, čtyři, pět a víc', [
          '<b>tři:</b> tří, třem, tři, o třech, se třemi',
          '<b>čtyři:</b> čtyř, čtyřem, čtyři, o čtyřech, se čtyřmi',
          '<b>pět a víc:</b> pěti, pěti, pět, o pěti, s pěti',
        ]),
      ], [
        ex('skloňování', 'Doplň tvar: „Mluvila jsem s ___ (oba) bratry.“', [['7. pád, mužský rod, množné číslo.', '<b>oběma</b>']], 'oběma'),
        ex('druh číslovky', 'Urči druh číslovky „několik“ ve větě „Několik žáků přišlo pozdě.“', [['Říká přesný počet?', 'Ne.']], 'neurčitá číslovka'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: zájmena a číslovky', [
        traps('Pozor, tady se často chybuje', [
          ['oba × obě', '<b>Oba</b> jen s mužským rodem, <b>obě</b> se ženským i středním (obě okna). Ve 2. a 6. pádě je <b>obou</b>, ve 3. a 7. <b>oběma</b>.'],
          ['dva × dvě', '<b>Dva</b> je mužský rod, <b>dvě</b> ženský a střední. Ve 2. a 6. pádě <b>dvou</b>, ve 3. a 7. <b>dvěma</b>.'],
          ['několik, mnoho, málo', 'Za nimi je 2. pád: <i>několik lidí</i>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Jaký druh zájmena je slovo „se“ ve větě „Sestra se umyla“?', ['osobní (zvratné)', 'přivlastňovací', 'ukazovací', 'neurčité'], 'osobní (zvratné)', L('Umyla koho? sebe. Vztahuje se k podmětu (sestra).', 'Je to <b>osobní zvratné</b> zájmeno.')),
      mc('Jaký druh zájmena je slovo „kterou“ ve větě „Kniha, kterou čtu, je dobrá“?', ['vztažné', 'tázací', 'ukazovací', 'záporné'], 'vztažné', L('Uvozuje vedlejší větu a odkazuje na slovo kniha.', 'Je to vztažné zájmeno.')),
      mc('Které slovo je záporné zájmeno?', ['nikdo', 'někdo', 'každý', 'tento'], 'nikdo', L('Záporná zájmena: nikdo, nic, žádný, ničí.', 'Někdo a každý jsou neurčitá, tento je ukazovací.')),
      mc('Které slovo je řadová číslovka?', ['třetí', 'tři', 'třikrát', 'trojí'], 'třetí', L('Odpovídá na otázku kolikátý?', 'Je to řadová číslovka.')),
      mc('Doplň správný tvar: „Mluvil jsem s ___ kamarády.“', ['oběma', 'obou', 'oba', 'obě'], 'oběma', L('7. pád mužského rodu množného čísla.', 'Správně: <b>s oběma kamarády</b>.')),
      mc('Jaké slovo je „jejichž“ ve větě „Lidé, jejichž dům stojí u řeky, jsou milí“?', ['vztažné zájmeno', 'osobní zájmeno', 'číslovka', 'přídavné jméno'], 'vztažné zájmeno', L('Je to tvar zájmena <b>jenž</b>.', 'Uvozuje vedlejší větu.')),
      mc('Které slovo je neurčitá číslovka?', ['několik', 'pět', 'pátý', 'dvojí'], 'několik', L('Neříká přesný počet.', 'Je to neurčitá číslovka.')),
      mc('Doplň správný tvar zájmena „on“: „Šel jsem k ___ pro radu.“', ['němu', 'jemu', 'jeho', 'ho'], 'němu', L('Po předložce k se objeví <b>n-</b>.', 'Správně: <b>k němu</b>.')),
    ],
    cards: [
      card('Urči druh zájmena: <i>Kniha, <b>kterou</b> čtu, je dobrá.</i>', 'vztažné', 'Uvozuje vedlejší větu a odkazuje na slovo kniha.'),
      card('Urči druh zájmena: <i><b>Který</b> autobus jede do centra?</i>', 'tázací', 'Stojí v otázce.'),
      card('Urči druh zájmena: <b>nikdo, nic, žádný</b>', 'záporná', 'Popírají existenci.'),
      card('Urči druh zájmena: <b>někdo, nějaký, každý</b>', 'neurčitá', 'Neříkají přesně, o koho nebo o co jde.'),
      card('Urči druh zájmena: <i>Vzal si <b>svůj</b> batoh.</i>', 'přivlastňovací (zvratné)', 'Svůj odkazuje k podmětu: batoh patří tomu, kdo si ho vzal.'),
      card('Doplň: Šla jsem k <b>___</b> (on) pro radu.', 'k němu', 'Po předložce má zájmeno on tvar s n-: k němu, bez něho, s ním.'),
      card('Doplň ji/jí: Vidím <b>__</b>. Dám <b>__</b> knihu.', 'Vidím ji. Dám jí knihu.', 'Koho? ji (4. pád). Komu? jí (3. pád).'),
      card('Doplň: Mluvil jsem s <b>___</b> (oba) kamarády.', 's oběma', '3. a 7. pád: oběma. 2. a 6. pád: obou.'),
      card('Doplň oba/obě: <b>__</b> bratři, <b>__</b> sestry, <b>__</b> okna', 'oba bratři, obě sestry, obě okna', 'Oba jen u mužského rodu. Obě u ženského i středního.'),
      card('Doplň: bez <b>___</b> (dva) dětí, se <b>___</b> (dva) psy', 'bez dvou, se dvěma', '2. a 6. pád: dvou. 3. a 7. pád: dvěma.'),
      card('Urči druh číslovky: <b>pátý, pětkrát, dvojí, několik</b>', 'řadová, násobná, druhová, neurčitá', 'Kolikátý? Kolikrát? Kolikerý? Neurčitý počet.'),
      card('Doplň: Několik žáků <b>přišl_</b>.', 'přišlo', 'Po neurčité číslovce několik je přísudek ve středním rodě jednotného čísla.'),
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
        sub('Příčestí a shoda'),
        p('V minulém čase se používá <b>příčestí</b> a pomocné sloveso <b>být</b>: <i>přišel jsem</i>, <i>přišli jste</i>. U <b>3. osoby</b> pomocné sloveso nestojí: <i>přišel, přišla, přišlo, přišli, přišly, přišla</i>.'),
        box('Shoda příčestí s podmětem', [
          '<b>muži přišli</b> (mužský životný → -i)',
          '<b>stoly byly</b> (mužský neživotný → -y)',
          '<b>ženy přišly</b> (ženský → -y)',
          '<b>města byla</b> (střední → -a)',
          '<b>děti přišly</b> (děti jsou ženský rod, množné číslo → -y)',
        ]),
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
        trap('Spisovně je <b>bychom</b> a <b>abychom</b>, ne „bysme“ a „abysme“. Pomocné tvary: já bych, ty bys, on by, my bychom, vy byste, oni by.'),
      ], [
        ex('slovesný tvar', 'Kolik slov má složený tvar „byl bych čekal“?', [['Pomocné sloveso: byl, bych.', 'Plus významové sloveso čekal.'], ['Počet slov: 3.', '']], 'tři slova'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: slovesa', [
        traps('Pozor, tady se často chybuje', [
          ['vid', '<b>Dokonavé</b> sloveso odpovídá na otázku <i>co udělat?</i> (napsat). <b>Nedokonavé</b> na <i>co dělat?</i> (psát).'],
          ['rozkazovací způsob', '<b>Čti, jdi, pojď, buď</b>. Tvary <b>čte, jde, bude</b> jsou oznamovací.'],
          ['trpný rod', 'Poznáš ho podle <b>být</b> + tvar na <b>-n/-t</b>: <i>je postaven, byl napsán</i>.'],
          ['3. osoba množného čísla', 'Tvar závisí na vzoru: <b>nesou, tisknou, kryjí, trpí, dělají</b>.'],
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
      card('Urči osobu, číslo a čas: <b>přijdeme</b>', '1. osoba, množné číslo, budoucí čas', 'Dokonavé sloveso v přítomném tvaru má budoucí význam.'),
      card('Urči způsob: <b>čti</b>, <b>čte</b>, <b>četl by</b>', 'rozkazovací, oznamovací, podmiňovací', 'Rozkaz, sdělení, podmínka nebo přání.'),
      card('Urči vid: <b>psát × napsat</b>', 'nedokonavý × dokonavý', 'Co dělat? psát. Co udělat? napsat.'),
      card('Je správně „budu napsat“?', 'Ne, správně je napíšu', 'Dokonavé sloveso netvoří budoucí čas s budu. Budu psát (nedokonavé) je správně.'),
      card('Činný, nebo trpný rod? <i>Dům byl postaven loni.</i>', 'trpný', 'být + tvar na -n/-t (postaven). Činný: Postavili dům loni.'),
      card('Utvoř rozkazovací způsob: <b>jít, být, psát</b>', 'jdi, buď, piš', 'Množné číslo: jděte, buďte, pište.'),
      card('Utvoř 3. osobu mn. č.: <b>nést, tisknout, krýt, trpět, dělat</b>', 'nesou, tisknou, kryjí, trpí, dělají', 'Tvar se řídí vzorem slovesa.'),
      card('Doplň spisovně: My <b>by___</b> přišli.', 'bychom', 'Ne „bysme“. Také abychom, kdybychom.'),
      card('Doplň: Kluci <b>šl_</b>, holky <b>šl_</b>, auta <b>jel_</b>.', 'šli, šly, jela', 'Mužský životný -li, ženský -ly, střední -la.'),
      card('Kolik slov má přísudek: <b>byl bych přišel</b>?', 'tři', 'Složený slovesný tvar (podmiňovací způsob minulý) je jeden přísudek.'),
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
                    '<b>v-</b> na začátku: <i>vokno</i> → <b>okno</b>, <i>votec</i> → <b>otec</b>',
          '<b>sme, bysme</b> místo <b>jsme, bychom</b>',
          '<b>í/ý</b> místo <b>é</b>: <i>mlíko</i> → <b>mléko</b>, <i>polívka</i> → <b>polévka</b>, <i>dobrý auto</i> → <b>dobré auto</b>',
          '<b>-ma</b> místo <b>-mi</b>: <i>s kamarádama</i> → <b>s kamarády</b>, <i>s holkama</i> → <b>s holkami</b>',
        ]),
        mem(L('1. Nespisovný tvar se často pozná podle koncovky <b>-ej, -ejch, -ama</b>.', '2. Spisovně <b>bychom, jsme, chceme</b>, nespisovně <b>bysme, sme, chcem</b>.', '3. Výjimka: <b>rukama, nohama, očima, ušima</b> jsou spisovné tvary (s oběma rukama, vlastníma očima).')),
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
          '<b>unavený</b> → <i>Pomohl jsem unavenému</i> turistovi. (3. pád)',
          '<b>podezřelý</b> → <i>Šel k podezřelému</i> muži. (3. pád)',
          '<b>pořádaný</b> → <i>O pořádaném</i> festivalu se mluví. (6. pád)',
        ]),
      ], [
        ex('spisovný tvar', 'Doplň slovo „unavený“: „Pomohl jsem ___ turistovi.“', [['Komu? 3. pád, mužský rod: koncovka -ému.', '<b>unavenému</b>']], 'unavenému'),
        ex('spisovný tvar', 'Doplň slovo „nabízený“: „Koupili jsme ___ knihu.“', [['4. pád, ženský rod: koncovka -ou.', '<b>nabízenou</b>']], 'nabízenou'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: spisovnost a správný tvar', [
        traps('Pozor, tady se často chybuje', [
          ['nespisovné → spisovné', 'Spisovně: <b>jsme</b> (ne sme), <b>bychom</b> (ne bysme), <b>chceme</b> (ne chcem), <b>mléko</b> (ne mlíko), <b>okno</b> (ne vokno).'],
          ['dobrého, dobrému', 'Spisovně <b>-ého, -ému</b>, ne „dobrýho, dobrýmu“.'],
          ['dvou, dvěma', 'Spisovně <b>dvou</b> (2., 6. pád) a <b>dvěma</b> (3., 7. pád). Tvar „dvouch“ neexistuje.'],
          ['pracující, představující', 'Skloňují se jako <b>jarní</b>: pracujícího, pracujícímu.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Které z následujících slov je spisovné?', ['malý', 'malej', 'malýmu', 'malejch'], 'malý', L('Nespisovné koncovky: -ej, -ýmu, -ejch.', 'Spisovně: <b>malý</b>.')),
      mc('Který tvar je spisovný?', ['s kamarády', 's kamarádama', 's kamarádoma', 's kamarádema'], 's kamarády', L('Nespisovná koncovka -ama.', 'Správně: <b>s kamarády</b>.')),
      mc('Které spojení je spisovné?', ['jsme byli', 'sme byli', 'jsem byli', 'jse byli'], 'jsme byli', L('Pomocné sloveso <b>být</b> v 1. osobě množného čísla.', 'Správně: <b>jsme</b>.')),
      mc('Jaký je 6. pád množného čísla slova „kolega“?', ['o kolezích', 'o kolegách', 'o kolegech', 'o kolegích'], 'o kolezích', L('Kolega je mužský rod životný.', 'Správně: <b>o kolezích</b>.')),
      mc('Doplň správný tvar: „Policista šel k ___ muži.“ (podezřelý)', ['podezřelému', 'podezřelého', 'podezřelým', 'podezřelý'], 'podezřelému', L('3. pád, mužský rod.', 'Správně: <b>podezřelému</b>.')),
      mc('Doplň správný tvar: „Koupili jsme ___ knihu.“ (nabízený)', ['nabízenou', 'nabízená', 'nabízené', 'nabízeným'], 'nabízenou', L('4. pád, ženský rod: koncovka -ou.', 'Správně: <b>nabízenou</b>.')),
      mc('Které slovo je nespisovné?', ['ňákej', 'nějaký', 'některý', 'jakýsi'], 'ňákej', L('Spisovně: nějaký.', 'Nespisovné je <b>ňákej</b>.')),
      mc('Doplň správný tvar: „O ___ festivalu se mluví.“ (pořádaný)', ['pořádaném', 'pořádaný', 'pořádaným', 'pořádanému'], 'pořádaném', L('6. pád, mužský rod: koncovka -ém.', 'Správně: <b>o pořádaném festivalu</b>.')),
    ],
    cards: [
      card('Přepiš spisovně: <i>velkej dům</i>', 'velký dům', 'Koncovka -ej je nespisovná.'),
      card('Přepiš spisovně: <i>s kamarádama</i>', 's kamarády', 'Koncovka -ama je nespisovná (vzor pán: s pány).'),
      card('Přepiš spisovně: <i>my sme to chtěli</i>', 'my jsme to chtěli', 'Spisovně jsme, jste.'),
      card('Přepiš spisovně: <i>udělali bysme to</i>', 'udělali bychom to', 'Spisovně bychom, abychom, kdybychom.'),
      card('Přepiš spisovně: <i>vokno, mlíko, polívka</i>', 'okno, mléko, polévka', 'Nespisovné je v- na začátku a í místo é.'),
      card('Je spisovné: <i>tleskal oběma rukama</i>?', 'Ano', 'Rukama, nohama, očima, ušima jsou spisovné tvary.'),
      card('Doplň: Mluvíme o <b>(kolega)</b> v množném čísle.', 'o kolezích', 'Ne „o kolegách“. Podobně o sluzích.'),
      card('Doplň: Pomohl jsem <b>(unavený)</b> turistovi.', 'unavenému', '3. pád mužského rodu: -ému (ne -ýmu).'),
      card('Doplň: Koupili jsme <b>(nabízený)</b> knihu.', 'nabízenou', '4. pád ženského rodu: -ou.'),
      card('Doplň: Pracujeme na projektu <b>(zaměřený)</b> na mládež.', 'zaměřeném', '6. pád mužského rodu: -ém.'),
      card('Doplň: Podal ruku <b>(pracující)</b> muži.', 'pracujícímu', 'Pracující se skloňuje jako jarní: -ímu.'),
      card('Doplň: Jdu tam se <b>(dva)</b> kamarády. Bez <b>(dva)</b> knih.', 'se dvěma, bez dvou', 'Ne „dvouma“ ani „dvouch“.'),
    ],
  },
];
