import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M1B: CzLesson[] = [
  // ───────────────────────── 1.4 ─────────────────────────
  {
    id: '1.4', name: 's-/z-/vz-',
    steps: [
      step('Co s- a z- znamenají', 'Předpona s-, z-, vz-: rozhoduje význam', [
        p('Předpony <b>s-</b> a <b>z-</b> často zní stejně (<i>shořet</i> vyslovíš „zhořet“). Podle sluchu je proto nerozlišíš. Rozhoduje <b>význam</b>, který předpona slovu dává.'),
        box('Předpona s- (se-)', [
          '<b>dolů, shora:</b> seskočit, sjet, sklopit, shodit, spadnout, sestoupit',
          '<b>dohromady:</b> spojit, sjednotit, sejít se, sbalit, sbírat, sečíst, slepit',
          '<b>pryč, z povrchu:</b> smazat, setřít, sloupnout, sříznout',
          '<b>dokončení děje (u některých sloves):</b> shořet, spálit, sklidit úrodu, splatit dluh, shrabat listí',
        ]),
        box('Předpona z- (ze-)', [
          '<b>změna stavu, „stát se nějakým“:</b> zhubnout, zbohatnout, zestárnout, zčervenat, zlepšit, zhoršit, zesílit',
          '<b>sloveso utvořené od přídavného nebo podstatného jména:</b> zpestřit (pestrý), zklidnit (klidný), zveřejnit (veřejný), zpoplatnit (poplatek), zfilmovat (film), zprostředkovat (prostředek)',
          '<b>dokonavá podoba slovesa:</b> zkazit, zničit, zmýlit se, zchladit, zkusit',
        ]),
        box('Předpona vz- (vze-)', ['<b>nahoru:</b> vzlétnout, vztyčit, vzepřít se, vzhůru', '<b>ustálená slova:</b> vzít, vzpomenout, vzdát se, vzdálit, vzácný, vzdělaný, vzájemný, vzduch, vzor, vzkaz']),
        mem(L('1. <b>s-</b> = dolů, dohromady, pryč (sjet, sbalit, smazat).', '2. <b>z-</b> = změna stavu, sloveso od jména (zhubnout, zpestřit, zpoplatnit).', '3. <b>vz-</b> = nahoru a pár ustálených slov (vzít, vzájemný). Nikdy „vs-“.')),
      ], [
        ex('s-, nebo z-', 'Doplň s/z: <i>_pestřit program, _klidnit dech, _klidit úrodu.</i>', [['Je to změna stavu (od přídavného jména), nebo dohromady/dolů/dokončení?', L('pestrý → <b>z</b>pestřit (udělat pestřejším)', 'klidný → <b>z</b>klidnit (udělat klidným)', 'úrodu sebereme dohromady z pole → <b>s</b>klidit')]], 'zpestřit, zklidnit, sklidit'),
      ]),
      step('Dvojice slov', 'Dvojice, které se liší jen předponou', [
        p('V testech stojí vedle sebe věty, které se liší jen <b>s/z</b>. Tyhle dvojice se vyplatí umět nazpaměť:'),
        box('Dvojice', [
          '<b>zhlédnout</b> film, výstavu (shlédnout celé) × <b>shlédnout</b> z věže dolů (podívat se shora)',
          '<b>sklidit</b> úrodu, potlesk × <b>zklidnit</b> se, zklidnit situaci',
          '<b>sjednat</b> schůzku, smlouvu (dohodnout) × <b>zjednat</b> nápravu, pořádek (zařídit)',
          '<b>stěžovat si</b> (naříkat na něco) × <b>ztěžovat</b> (dělat těžším, ztížit)',
          '<b>sběr, sbírka, sbírat</b> (dohromady) × žádné „zbírka“',
          '<b>zprostit</b> viny (zproštěn) × žádné „sprostit“',
          '<b>zpovídat</b> (zpověď) × žádné „spovídat“',
        ]),
        trap('<b>Zhlédl</b> jsem nový film, ale <b>shlédl</b> jsem z věže na město. Film vidíš celý (z-), z věže se díváš dolů (s-).'),
      ], [
        ex('s-, nebo z-', 'Vyber: <i>Po _hlédnutí nového filmu zavládlo v sále _klamání.</i>', [['Co děláš s filmem?', 'Vidíš ho celý → <b>zhlédnutí</b>.'], ['Zklamání = změna stavu (byli jsme zklamaní).', '<b>zklamání</b> (od zklamat).']], 'zhlédnutí, zklamání'),
      ]),
      step('Jak to poznat', 'Postup, který funguje skoro vždy', [
        box('Postup', [
          '<b>1.</b> Najdi slovo <b>bez předpony</b> (hořet, pestrý, klamat).',
          '<b>2.</b> Je slovo utvořené od <b>přídavného</b> nebo <b>podstatného jména</b> (pestrý → zpestřit, poplatek → zpoplatnit)? Pak <b>z-</b>.',
          '<b>3.</b> Jde o pohyb <b>dolů, dohromady</b> nebo <b>pryč</b>? Pak <b>s-</b> (seskočit, sbalit, smazat).',
          '<b>4.</b> Jde o pohyb <b>nahoru</b>, nebo o slovo jako vzít, vzácný? Pak <b>vz-</b>.',
        ]),
        mem(L('1. Od přídavného/podstatného jména → <b>z-</b> (zpoplatnit, zveřejnit, zfilmovat).', '2. Dolů, dohromady, pryč → <b>s-</b> (sjet, sjednotit, smazat).', '3. Když váháš, vybav si <b>příbuzné slovo</b>: sbírka ← sbírat (dohromady).')),
      ], [
        ex('s-, nebo z-', 'Doplň s/z: <i>Úřad _poplatnil parkování. Režisér _filmoval román. Hasiči nestihli, dům _hořel.</i>', [['Od čeho je slovo odvozené?', L('poplatek → <b>z</b>poplatnil', 'film → <b>z</b>filmoval', 'dům úplně dohořel (dokončení) → <b>s</b>hořel')]], 'zpoplatnil, zfilmoval, shořel'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: s-/z-', [
        traps('Pozor, tady se často chybuje', [
          ['zpestřit, zpoplatnit, zprostit', 'Začínají na <b>z-</b>. „Spestřit“ ani „sprostit“ neexistuje.'],
          ['sjednat schůzku × zjednat nápravu', 'Schůzku <b>s</b>jednáš (dohodneš), nápravu <b>z</b>jednáš (zařídíš).'],
          ['shořet, splatit, sklidit', 'Dokončení děje: dům <b>s</b>hořel, dluh <b>s</b>platil, úrodu <b>s</b>klidil.'],
          ['vzájemně, vzdělaný, vzácný', 'Vždy <b>vz-</b>, nikdy „vs-“.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta je zapsána pravopisně správně?', ['Pokud bude zproštěn viny, jistě se vrátí k rodině.', 'Pokud bude sproštěn viny, jistě se vrátí k rodině.', 'Když divadlo zhořelo, uspořádali zbírku.', 'Zjednejte si s námi schůzku a my vám poradíme, jak zplatit dluh.'], 'Pokud bude zproštěn viny, jistě se vrátí k rodině.', L('Slovo <b>zprostit</b> má z-.', 'Ostatní věty mají chybu: shořelo, sbírka, sjednejte, splatit.')),
      mc('Zpáteční cestu jsme si ____ návštěvou hradu.', ['zpestřili', 'spestřili'], 'zpestřili', L('Zpestřit = udělat pestřejším (od pestrý).', 'Píšeme <b>z-</b>.')),
      mc('Po ____ nového filmu zavládlo v sále ____ .', ['zhlédnutí, zklamání', 'shlédnutí, sklamání', 'zhlédnutí, sklamání', 'shlédnutí, zklamání'], 'zhlédnutí, zklamání', L('Film vidíš celý → <b>zhlédnutí</b>.', 'Zklamání je změna stavu → <b>z-</b>.')),
      mc('Autoři dokumentu ____ viníky ekologické havárie.', ['zpovídali', 'spovídali'], 'zpovídali', L('Slovo je příbuzné se <b>zpověď</b>.', 'Píšeme <b>z-</b>.')),
      mc('Včera jsme si ____ schůzku s ředitelem.', ['sjednali', 'zjednali'], 'sjednali', L('Sjednat = dohodnout (schůzku, smlouvu).', 'Zjednat se říká o nápravě nebo pořádku.')),
      mc('Který tvar je správný?', ['vzájemně', 'vsájemně', 'vzájemě'], 'vzájemně', L('Předpona <b>vz-</b> se píše vždy vz-.', 'Příslovce od <b>vzájemný</b> končí na <b>-mně</b>.')),
      mc('Doplň: Obě ženy ____ hlavu.', ['sklopily', 'zklopily'], 'sklopily', L('Sklopit = dát dolů.', 'Pohyb dolů → <b>s-</b>.')),
      mc('Co je správně? Úřad parkování ____ .', ['zpoplatnil', 'spoplatnil'], 'zpoplatnil', L('Slovo je od <b>poplatek</b>.', 'Sloveso od podstatného jména → <b>z-</b>.')),
      mc('Doplň: Po bouřce se počasí ____ .', ['zklidnilo', 'sklidnilo'], 'zklidnilo', L('Počasí se stalo klidným (od klidný).', 'Změna stavu → <b>z-</b>.')),
    ],
    cards: [
      card('Doplň s/z: <b>_hlédnout</b> nový film', 'zhlédnout', 'Vidět celé → z-.'),
      card('Doplň s/z: <b>_hlédnout</b> z rozhledny dolů', 'shlédnout', 'Dívat se shora dolů → s-.'),
      card('Doplň s/z: <b>_klidit</b> úrodu × <b>_klidnit</b> se', 'sklidit × zklidnit', 'Úrodu sebereme dohromady (s-). Zklidnit = stát se klidným (z-).'),
      card('Doplň s/z: <b>_pestřit</b> program', 'zpestřit', 'Od přídavného jména pestrý → z-.'),
      card('Doplň s/z: úřad <b>_poplatnil</b> parkování', 'zpoplatnil', 'Od podstatného jména poplatek → z-.'),
      card('Doplň s/z: <b>_jednat</b> schůzku × <b>_jednat</b> nápravu', 'sjednat schůzku × zjednat nápravu', 'Sjednat = dohodnout. Zjednat = zařídit.'),
      card('Doplň s/z: <b>_platit</b> dluh, divadlo <b>_hořelo</b>', 'splatit, shořelo', 'Dokončení děje u těchto sloves → s-.'),
      card('Doplň s/z: <b>_bírka</b> známek, <b>_běr</b> papíru', 'sbírka, sběr', 'Od sbírat (dohromady) → s-.'),
      card('Doplň s/z: obžalovaný byl <b>_proštěn</b> viny', 'zproštěn', 'Zprostit viny → z-. „Sproštěn“ neexistuje.'),
      card('Doplň s/z: <b>_těžovat</b> si na hluk × <b>_těžovat</b> práci', 'stěžovat si × ztěžovat', 'Stěžovat si = naříkat. Ztěžovat = dělat těžším.'),
      card('Doplň s/z: <b>_hubnout</b>, <b>_bohatnout</b>, <b>_červenat</b>', 'zhubnout, zbohatnout, zčervenat', 'Změna stavu (stát se hubeným, bohatým, červeným) → z-.'),
      card('Doplň s/z: <b>_mazat</b> tabuli, <b>_jet</b> z kopce', 'smazat, sjet', 'Pryč z povrchu, dolů → s-.'),
      card('Doplň: <b>v_ájemný</b>, <b>v_dělaný</b>, <b>v_létnout</b>', 'vzájemný, vzdělaný, vzlétnout', 'Předpona vz-. Nikdy „vs-“.'),
    ],
  },

  // ───────────────────────── 1.5 ─────────────────────────
  {
    id: '1.5', name: 'Skupiny hlásek',
    steps: [
      step('mě / mně', 'mě, nebo mně?', [
        p('Zájmeno <b>já</b> má dva tvary, které zní skoro stejně: <b>mě</b> a <b>mně</b>. Rozhodneš to <b>pádem</b>. Nejrychleji tak, že místo něj dosadíš tvar zájmena <b>ty</b>.'),
        box('Zájmeno já', [
          '<b>mě</b> = 2. a 4. pád: bez <b>mě</b>, vidí <b>mě</b>, poprosil <b>mě</b> (dosadíš: bez <b>tebe</b>, vidí <b>tebe</b>)',
          '<b>mně</b> = 3. a 6. pád: dej to <b>mně</b>, <b>mně</b> se to líbí, o <b>mně</b> (dosadíš: <b>tobě</b>, o <b>tobě</b>)',
        ]),
        mem(L('1. Dosadíš <b>tebe</b> → píšeš <b>mě</b>.', '2. Dosadíš <b>tobě</b> → píšeš <b>mně</b>.')),
        sub('mě/mně uvnitř slov'),
        box('Ve slovech', [
          '<b>mně</b> píšeme, kde v příbuzném slově slyšíme <b>mn</b> nebo <b>men</b>: zapo<b>mně</b>l (zapomenout), vzpo<b>mně</b>l, připo<b>mně</b>l, po<b>mně</b>nka, zapo<b>mně</b>tlivý',
          'příslovce od přídavných jmen na <b>-mný</b>: příje<b>mný</b> → příje<b>mně</b>, skro<b>mný</b> → skro<b>mně</b>, vzáje<b>mný</b> → vzáje<b>mně</b>, je<b>mný</b> → je<b>mně</b>',
          'všude jinde je <b>mě</b>: <b>mě</b>sto, <b>mě</b>síc, z<b>mě</b>na, s<b>mě</b>r, <b>mě</b>kký, zřej<b>mý</b> → zřej<b>mě</b>, ra<b>mě</b>no',
        ]),
      ], [
        ex('mě, mně', 'Doplň: <i>Soused ____ poprosil o pomoc. ____ se to nelíbí.</i> (mě, mně)', [['Dosaď „tebe“ / „tobě“.', L('Soused poprosil <b>tebe</b> → <b>mě</b>', '<b>Tobě</b> se to nelíbí → <b>mně</b>')]], 'mě, mně'),
        ex('příslovce', 'Doplň: <i>Bylo to příje_ překvapení. Zřej_ přijde později.</i>', [['Najdi přídavné jméno.', L('příjemný (-mný) → příje<b>mně</b>', 'zřejmý (-mý) → zřej<b>mě</b>')]], 'příjemně, zřejmě'),
      ]),
      step('bě/bje, pě/pje, vě/vje', 'bě, nebo bje? vě, nebo vje?', [
        p('Skupiny <b>bě, vě, pě</b> a <b>bje, vje, pje</b> zní stejně. <b>je</b> píšeme jen tam, kde se potká <b>předpona ob-, v-</b> se slovem začínajícím na <b>j</b>. Všude jinde je <b>ě</b>.'),
        box('Se je (předpona + j)', [
          '<b>ob + j:</b> objet (ob + jet), objednat, objevit, objasnit, objem, objímat, objetí (od obejmout)',
          '<b>v + j:</b> vjet, vjezd (v + jet), vjem',
        ]),
        box('S ě (žádná předpona + j)', [
          '<b>bě:</b> oběd, běžet, oběť (obětovat, obětí), obě, běda',
          '<b>vě:</b> věc, věta, věřit, vědět, svět, květ, zvěř, věž',
          '<b>pě:</b> pět, pěna, pěkný, pěšky, spěchat, zpěv, opět',
        ]),
        trap('<b>napětí</b> × <b>napjatý</b>. Podstatná jména <b>napětí, vypětí, rozpětí</b> se píšou s <b>ě</b>, ale přídavná jména <b>napjatý, vypjatý, spjatý</b> s <b>je</b>. Tohle se musíš naučit zpaměti.'),
      ], [
        ex('bě/bje', 'Doplň: <i>Za rodinu přinesl velké ob_ti. Dlouhé ob_tí ho dojalo.</i>', [['Je to předpona ob- + slovo na j?', L('oběť: kořen se nedá rozdělit na ob + j → <b>ě</b>: oběti', 'objetí ← obejmout: ob + jmout → <b>je</b>: objetí')]], 'oběti, objetí'),
        ex('pě/pje', 'Doplň: <i>Hrozilo velké nap_tí. Celý zápas byl nap_tý.</i>', [['Podstatné, nebo přídavné jméno?', L('napětí = podstatné jméno → <b>ě</b>', 'napjatý = přídavné jméno → <b>je</b>')]], 'napětí, napjatý'),
      ]),
      step('Dvojí n', 'Jedno n, nebo dvě n?', [
        p('Dvě <b>n</b> píšeme tam, kde se potká <b>slovo, jehož kmen končí na n</b>, s <b>příponou -ný/-ní</b>. Kořen si ověř na původním slově.'),
        box('Dvě n (n z kořene + přípona -ný/-ní)', [
          '<b>kámen</b> → kame<b>nn</b>ý, <b>cena</b> → ce<b>nn</b>ý, <b>seno</b> → se<b>nn</b>ý (senná rýma)',
          '<b>den</b> → de<b>nn</b>í, <b>týden</b> → týde<b>nn</b>í, <b>ráno</b> → ra<b>nn</b>í, <b>koleno</b> → kole<b>nn</b>í',
          '<b>prkno</b> → prke<b>nn</b>ý, <b>zákon</b> → záko<b>nn</b>ý',
        ]),
        box('Jedno n', [
          'přípona <b>-ěný/-ený</b> (z čeho je něco vyrobené): dřevě<b>n</b>ý, hlině<b>n</b>ý, skleně<b>n</b>ý, slamě<b>n</b>ý, vlně<b>n</b>ý, lně<b>n</b>ý, kože<b>n</b>ý, měděný',
          'kořen <b>nekončí na n</b>: zim<b>n</b>í (zima), jar<b>n</b>í (jaro), let<b>n</b>í (léto), sluneč<b>n</b>í (slunce)',
        ]),
        mem(L('1. Slovo na <b>-ěný/-ený</b> (dřevěný, kožený) → <b>jedno n</b>.', '2. Kořen končí na <b>n</b> + přípona -ný/-ní → <b>dvě n</b> (kamenný, denní, cenný).', '3. Ověř si to na základním slově: <b>kámen</b> má n, <b>dřevo</b> ne.')),
      ], [
        ex('dvojí n', 'Doplň n/nn: <i>Postavili kame_ý most. Hlině_é domky stály u cesty.</i>', [['Jaké je základní slovo?', L('kámen (končí na n) + -ný → <b>kamenný</b>', 'hlína + -ěný → <b>hliněné</b> (jedno n)')]], 'kamenný, hliněné'),
      ]),
      step('ú / ů', 'ú, nebo ů?', [
        box('Pravidla', [
          '<b>ú</b> píšeme <b>na začátku slova</b>: úkol, úsek, účet, úterý',
          '<b>ú</b> zůstává i <b>po předponě</b> a ve složeném slově: ne<b>ú</b>spěch, z<b>ú</b>častnit se, bez<b>ú</b>honný, troj<b>ú</b>helník, polo<b>ú</b>tok',
          '<b>ů</b> píšeme <b>uprostřed a na konci</b> slova: dům, stůl, kůň, domů, otcův, bratrův',
          '<b>ú</b> uprostřed slova jen v cizích slovech: múza, skútr, túra',
        ]),
        trap('Pomůcka: když na slovo s ú/ů zkusíš <b>odtrhnout předponu</b> a zbude slovo na <b>ú</b> (účast, úspěch, úhel), píšeš <b>ú</b>: zúčastnit, neúspěch, trojúhelník.'),
      ], [
        ex('ú, ů', 'Doplň ú nebo ů: <i>Z_častnil se soutěže. Doma stál nový d_m. Narýsuj troj_helník.</i>', [['Je ú/ů na začátku kořene (po předponě), nebo uvnitř?', L('z + účastnit → <b>zúčastnil</b>', 'dům: uvnitř slova → <b>ů</b>', 'troj + úhelník → <b>trojúhelník</b>')]], 'zúčastnil, dům, trojúhelník'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: skupiny hlásek', [
        traps('Pozor, tady se často chybuje', [
          ['zapomněl, vzpomněl, pomněnka', 'Všude <b>mně</b> (zapomenout, vzpomenout).'],
          ['příjemně × zřejmě', 'Příjemný → příje<b>mně</b>. Zřejmý → zřej<b>mě</b>.'],
          ['objetí × obětí', '<b>Objetí</b> je od <i>obejmout</i> (bje). <b>Obětí</b> je od <i>oběť</i> (bě).'],
          ['dřevěný × kamenný', '<b>-ěný</b> = jedno n. Kořen na n + <b>-ný</b> = dvě n.'],
          ['zúčastnit, trojúhelník', 'Po předponě a ve složenině zůstává <b>ú</b>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Její láskyplné objetí mě dojalo.', 'Soused mě poprosil, abych mu pomohl.', 'Zapomětlivost nám způsobila potíže.', 'Při nachlazení mu pomohl zázvorový čaj.'], 'Zapomětlivost nám způsobila potíže.', L('Správně <b>zapomnětlivost</b> (od zapomenout → mně).', 'Ostatní tři věty jsou v pořádku.')),
      mc('Hrozilo velké ____ .', ['napětí', 'napjetí'], 'napětí', L('Podstatné jméno napětí se píše s <b>ě</b>.', 'Přídavné jméno je <b>napjatý</b> (je).')),
      mc('Všichni se dívali na ____ most.', ['kamenný', 'kamený', 'kameňný'], 'kamenný', L('Kořen <b>kámen</b> končí na n a přípona je -ný.', 'Píšeme dvě n: kamenný.')),
      mc('Doplň: ____ domky stály na okraji vsi.', ['hliněné', 'hliněnné'], 'hliněné', L('Slovo je od <b>hlína</b> a má příponu <b>-ěný</b>.', 'Je tam jedno n.')),
      mc('Doplň: Vždy ____ , jak se jmenuje.', ['zapomněl', 'zapomnil', 'zapoměl'], 'zapomněl', L('Od <b>zapomenout</b>: slyšíme -men-, píšeme <b>mně</b>.', 'Správně zapomněl.')),
      mc('Který tvar je pravopisně správný?', ['zřejmě', 'zřejmně'], 'zřejmě', L('Příslovce od <b>zřejmý</b> (-mý) je <b>zřejmě</b>.', 'Tvar „zřejmně“ je chyba.')),
      mc('Který tvar je pravopisně správný?', ['příjemně', 'příjemě'], 'příjemně', L('Příslovce od <b>příjemný</b> (-mný) je <b>příjemně</b>.', 'Kde je v přídavném jménu mn, je v příslovci mně.')),
      mc('Kolik pravopisných chyb je ve větě: „Zůčastnil se soutěže a po napjetí svalů odpočíval.“?', ['dvě', 'jedna', 'tři', 'žádná'], 'dvě', L('<b>Zúčastnil</b> (po předponě je ú).', '<b>Napětí</b> je podstatné jméno s ě. Chyby jsou dvě.')),
      mc('Doplň: Vyprávěl o ____ svých předků. (oběť)', ['obětech', 'objetích', 'objetech'], 'obětech', L('Oběť je podstatné jméno, 6. pád množného čísla: o obětech.', 'Objetí je od obejmout.')),
    ],
    cards: [
      card('Doplň: Soused <b>__</b> poprosil o pomoc.', 'mě', 'Poprosil <b>tebe</b> → mě (4. pád).'),
      card('Doplň: <b>__</b> se to nelíbí.', 'Mně', '<b>Tobě</b> se to nelíbí → mně (3. pád).'),
      card('Doplň: Bez <b>__</b> nikam nechoď. Mluvili o <b>__</b>.', 'bez mě, o mně', 'Bez tebe → mě. O tobě → mně.'),
      card('Doplň: <b>zapom_l</b>, <b>vzpom_l</b>, <b>pom_nka</b>', 'zapomněl, vzpomněl, pomněnka', 'Od zapomenout, vzpomenout: slyšíš -men- → mně.'),
      card('Doplň: Mluví <b>příje_</b> a <b>skro_</b>, <b>zřej_</b> přijde.', 'příjemně, skromně, zřejmě', 'příjemný, skromný (-mný) → -mně. zřejmý (-mý) → -mě.'),
      card('Doplň: <b>ob_d</b>, <b>ob_ť</b> × <b>ob_ednat</b>, <b>ob_etí</b>', 'oběd, oběť × objednat, objetí', 'je jen tam, kde je předpona ob- + slovo na j (ob-jednat, obejmout).'),
      card('Doplň: <b>nap_tí</b> × <b>nap_tý</b> zápas', 'napětí × napjatý', 'Podstatné jméno s ě, přídavné jméno s je. Naučit zpaměti.'),
      card('Doplň: <b>v_ezd</b> do garáže, <b>v_et</b> do tunelu', 'vjezd, vjet', 'Předpona v- + jet → vje.'),
      card('Doplň n/nn: <b>kame_ý</b> most, <b>dřevě_ý</b> stůl', 'kamenný × dřevěný', 'kámen má n v kořeni → nn. -ěný → jedno n.'),
      card('Doplň n/nn: <b>ra_í</b> káva, <b>de_í</b> tisk, <b>ce_ý</b> prsten', 'ranní, denní, cenný', 'ráno, den, cena: kořen na n + -ní/-ný → nn.'),
      card('Doplň n/nn: <b>hlině_ý</b> hrnek, <b>kože_á</b> bunda, <b>zim_í</b> bunda', 'hliněný, kožená, zimní', '-ěný/-ený → jedno n. zima nemá v kořeni n.'),
      card('Doplň ú/ů: <b>z_častnit se</b>, <b>d_m</b>, <b>troj_helník</b>', 'zúčastnit se, dům, trojúhelník', 'ú na začátku kořene (účast, úhel) i po předponě. ů uvnitř slova.'),
      card('Doplň: v <b>kapl_</b>, v <b>rakv_</b>', 'v kapli, v rakvi', '6. pád od kaple a rakev. Koncovka -i.'),
    ],
  },

  // ───────────────────────── 1.6 ─────────────────────────
  {
    id: '1.6', name: 'Velká písmena, dohromady a zvlášť',
    steps: [
      step('Hlavní pravidlo', 'Velké písmeno: vlastní jméno × obecné slovo', [
        p('Velké písmeno píšeme vždy <b>na začátku věty</b> a u <b>vlastních jmen</b>. Vlastní jméno pojmenovává <b>jednu konkrétní</b> osobu, místo nebo věc (Eva, Brno, Vltava). Obecné slovo pojmenovává <b>druh</b> (dívka, město, řeka) a píše se malým písmenem.'),
        box('Osoby a zvířata', [
          '<b>jména a příjmení:</b> Jana Nováková, Karel IV., Jan Amos Komenský, Božena Němcová',
          '<b>zvířata:</b> pes Rex, kočka Micka, kůň Šemík',
          '<b>obyvatelé</b> států, měst a krajů: <b>Čech, Slovák, Pražan, Brňan, Evropan, Moravan</b>',
          '<b>přivlastňovací přídavná jména</b> od jmen osob: <b>Petrův</b> sešit, <b>Evina</b> taška, <b>Karlův</b> most, <b>Máchovo</b> jezero',
        ]),
        box('Malým písmenem', [
          '<b>jazyky:</b> čeština, angličtina; <b>mluvit</b> česky, anglicky',
          '<b>přídavná jména na -ský, -cký</b>: český, pražský, evropský, vánoční, velikonoční',
          '<b>dny a měsíce:</b> pondělí, sobota, leden, květen',
          '<b>náboženství a skupiny:</b> křesťan, skaut',
        ]),
        mem(L('1. <b>Čech</b> (člověk) velkým, <b>čeština</b> a <b>český</b> malým.', '2. <b>Petrův</b> (čí? od jména Petr) velkým, <b>pražský</b> (jaký?) malým.', '3. Dny a měsíce malým: v pondělí 3. května.')),
      ], [
        ex('velká písmena', 'Oprav: <i>Můj soused je pražan, mluví Česky a půjčil mi petrovo kolo.</i>', [['Kdo je vlastní jméno, co je jazyk a čí je kolo?', L('obyvatel Prahy → <b>Pražan</b> (velké)', 'mluvit jak? → <b>česky</b> (malé)', 'čí kolo? Petrovo (od jména Petr) → <b>Petrovo</b> (velké)')]], 'Pražan, česky, Petrovo'),
      ]),
      step('Místa', 'Města, státy, hory, řeky a ulice', [
        p('U zeměpisných jmen záleží na tom, o jaký druh jde. Nauč se tyhle čtyři skupiny:'),
        box('1. Města a obce: velká jsou všechna slova kromě předložek', [
          '<b>Mariánské Lázně, Karlovy Vary, Hradec Králové, Nové Město na Moravě, Ústí nad Labem</b>',
          'Totéž platí pro části měst: <b>Malá Strana, Staré Město, Žižkov</b>',
        ]),
        box('2. Státy, hory, řeky, moře, kraje: velké je jen první slovo', [
          '<b>Česká republika, Spojené státy americké, Spojené království</b>',
          '<b>Krušné hory, Český les, Tichý oceán, Severní moře, Středočeský kraj</b>',
          'Další slovo je velké, jen když je samo vlastním jménem: <b>Vysoké Tatry</b> (Tatry), <b>Jižní Amerika</b> (Amerika)',
        ]),
        box('3. Ulice, náměstí, nábřeží', [
          'Velké je první slovo: <b>Václavské náměstí, Národní třída, Karlova ulice</b>',
          'Když stojí na začátku obecné slovo, je malé: <b>náměstí Míru, ulice 28. října, třída Svobody</b>',
          'Když název začíná <b>předložkou</b>, je velká předložka i další slovo: <b>Na Příkopě, U Nádraží, Pod Hradem, V Celnici</b>',
        ]),
        box('4. Obecné slovo před jménem je malé', ['<b>řeka</b> Vltava, <b>hora</b> Sněžka, <b>hrad</b> Karlštejn, <b>město</b> Brno, <b>ostrov</b> Kampa']),
        trap('<b>jižní Čechy</b>, <b>severní Morava</b>, <b>střední Evropa</b> se píšou malým, protože „jižní“ tu jen ukazuje směr. Úřední název je velkým: <b>Jihočeský kraj</b>. Velké je i <b>Jižní Amerika</b>, protože je to jméno světadílu.'),
      ], [
        ex('místa', 'Oprav velká písmena: <i>Bydlíme v ústí nad labem v ulici na příkopě.</i>', [['Jde o město a o ulici s předložkou.', L('město: velká slova kromě předložky → <b>Ústí nad Labem</b>', 'ulice začíná předložkou → <b>Na Příkopě</b>')]], 'Ústí nad Labem, Na Příkopě'),
        ex('místa', 'Vyber: <i>Pojedeme do (jižních / Jižních) Čech, pak do (krušných / Krušných) (hor / Hor).</i>', [['Je to úřední jméno, nebo směr?', L('jižní = směr → <b>jižních</b> Čech', 'pohoří: velké jen první slovo → <b>Krušných hor</b>')]], 'jižních Čech, Krušných hor'),
      ]),
      step('Instituce, svátky, díla', 'Školy, budovy, svátky, knihy a planety', [
        box('Instituce, firmy, stavby: velké jen první slovo (a vlastní jména)', [
          '<b>Národní divadlo, Národní muzeum, Česká televize, Evropská unie, Univerzita Karlova</b>',
          '<b>Základní škola Komenského, Pražský hrad, Staroměstská radnice, Karlův most</b>',
          '<b>Krkonošský národní park, Ministerstvo zdravotnictví České republiky</b>',
        ]),
        box('Svátky a dny v roce', [
          'Velké: <b>Vánoce, Velikonoce, Štědrý den, Nový rok</b> (1. leden), <b>Silvestr, Den matek, Den učitelů</b>',
          'Malé: <b>vánoční</b> stromek, <b>velikonoční</b> pomlázka, přání <b>šťastný nový rok</b> (celý rok, ne svátek)',
          'Malé jsou i historické události: <b>druhá světová válka, sametová revoluce</b>',
        ]),
        box('Knihy, filmy, noviny', ['Velké je jen <b>první slovo</b> a vlastní jména: <b>Malý princ, Babička, Harry Potter a kámen mudrců, Lidové noviny</b>']),
        box('Vesmír', ['Jako <b>vesmírná tělesa</b> velkým: <b>Země</b> obíhá kolem <b>Slunce</b>, <b>Měsíc</b>, <b>Mars</b>, <b>Mléčná dráha</b>', 'V běžném významu malým: kopat do <b>země</b>, ležet na <b>slunci</b>, svítí <b>měsíc</b>']),
        box('Úcta v dopise', ['Když píšeš <b>jednomu</b> člověku, můžeš z úcty psát velkým: <i>Děkuji <b>Vám</b> za <b>Váš</b> dopis. Posílám <b>Ti</b> pozdrav.</i>']),
      ], [
        ex('instituce a svátky', 'Oprav: <i>O vánocích jsme byli v národním divadle a koupili jsme si Vánoční hrnek.</i>', [['Co je svátek, instituce a přídavné jméno?', L('svátek → <b>Vánocích</b>', 'instituce: velké první slovo → <b>Národním divadle</b>', 'přídavné jméno od svátku → <b>vánoční</b> (malé)')]], 'Vánocích, Národním divadle, vánoční'),
      ]),
      step('Dohromady × zvlášť', 'Dohromady, nebo zvlášť?', [
        p('Některá spojení se píšou jako <b>jedno slovo</b>, jiná <b>zvlášť</b>. Často záleží na významu. Pomůže otázka: <b>dá se mezi slova něco vložit?</b> <i>na konec ulice → na <b>samý</b> konec ulice</i> (zvlášť), ale <i>nakonec to dopadlo dobře</i> nic vložit nejde (dohromady).'),
        box('Dvojice podle významu', [
          '<b>nakonec</b> (nakonec to dopadlo) × <b>na konec</b> (došel na konec ulice)',
          '<b>přitom</b> (zároveň: zpíval a přitom tančil) × <b>při tom</b> (při tom zápase jsem byl)',
          '<b>zato</b> (ale: je malý, zato rychlý) × <b>za to</b> (děkuji za to)',
          '<b>s sebou</b> (vzít si s sebou svačinu) × <b>sebou</b> (hodit sebou, trhnout sebou)',
          '<b>najednou</b> (náhle) × <b>na jednou</b> (na jednou stranu)',
        ]),
        box('Vždy dohromady', ['<b>včas, předevčírem, předloni, vloni, dosud, zpaměti, naopak, navíc, nahoru, dopředu, pokaždé, dokonce, zčásti, navždy</b>', 'spojky <b>protože, přestože, jestliže, zatímco, nejen</b> (nejen … ale i)']),
        box('Vždy zvlášť', ['<b>na shledanou, dobrou noc, na rozdíl od, bez ohledu na, v podstatě, ve skutečnosti, i když, a proto, a tak</b>']),
        mem(L('1. <b>včas</b> a <b>nakonec</b> (= konečně) dohromady.', '2. <b>s sebou</b> (vzít s sebou) se píše se dvěma s.', '3. <b>na shledanou</b> se píše zvlášť.')),
      ], [
        ex('dohromady/zvlášť', 'Vyber správně: <i>(Nakonec / Na konec) jsme to stihli. Šli jsme až (nakonec / na konec) ulice. Vezmi si (s sebou / sebou) deštník.</i>', [['Co znamená slovo?', L('„konečně, v závěru“ → <b>Nakonec</b>', '„k místu na konci“ → <b>na konec</b>', '„vzít s sebou“ = mít u sebe → <b>s sebou</b>')]], 'Nakonec, na konec, s sebou'),
      ]),
      step('Čísla slovy', 'Číslovky zapsané slovy a tečka za číslem', [
        box('Číslovky 21–99', [
          '<b>dvacet čtyři</b> (dvě slova) = <b>čtyřiadvacet</b> (jedno slovo)',
          '<b>třicet pět</b> = <b>pětatřicet</b>',
          'Chyba je „čtyři a dvacet“ i „dvacetčtyři“.',
        ]),
        box('Stovky a tisíce: každé slovo zvlášť', ['<b>dvě stě, tři sta, pět set</b>', '<b>čtyři tisíce dvě stě, dva tisíce dvacet šest</b>']),
        box('Dohromady se slovem', ['<b>pětiletý, dvoumetrový, třípatrový, stokorunový</b>', 's číslicí: <b>5letý, 2metrový</b> (bez mezery a pomlčky)']),
        trap('Tečka patří jen za <b>řadovou</b> číslovku (kolikátý?): <b>na 18. straně</b>, <b>3. května</b>. Za základní číslovkou (kolik?) tečka není: <b>v 18 letech</b>, <b>za 5 minut</b>.'),
      ], [
        ex('číslovky', 'Zapiš slovy: 24 (dvěma způsoby) a 4 200.', [['Číslo 24 jako dvě slova.', 'dvacet čtyři'], ['Číslo 24 jako jedno slovo.', 'čtyřiadvacet'], ['Číslo 4 200: každé slovo zvlášť.', 'čtyři tisíce dvě stě']], 'dvacet čtyři, čtyřiadvacet; čtyři tisíce dvě stě'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: velká písmena a dohromady/zvlášť', [
        traps('Pozor, tady se často chybuje', [
          ['Česká republika, Spojené státy americké', 'U státu je velké jen <b>první slovo</b>.'],
          ['Mariánské Lázně, Ústí nad Labem', 'U měst jsou velká <b>všechna slova</b> kromě předložek.'],
          ['Na Příkopě, náměstí Míru', 'Předložka na začátku názvu ulice je velká. Obecné slovo „náměstí“ na začátku je malé.'],
          ['Vánoce × vánoční', 'Svátek velkým, přídavné jméno malým.'],
          ['Petrův × pražský', 'Přivlastňovací od jména velkým, přídavné jméno na -ský malým.'],
          ['s sebou, na shledanou, včas', 'Vzít <b>s sebou</b>, <b>na shledanou</b> zvlášť, <b>včas</b> dohromady.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta je zapsána pravopisně správně?', ['O víkendu jsme vyrazili do jižních Čech.', 'O výkendu jsme vyrazili do jižních Čech.', 'O víkendu jsme vyrazili do Jižních Čech.', 'O výkendu jsme vyrazili do Jižních Čech.'], 'O víkendu jsme vyrazili do jižních Čech.', L('Slovo je <b>víkend</b> (s í) a „jižních“ je tu jen směr, malé j.', 'Tvar „výkend“ je chyba.')),
      mc('Který zápis je správný?', ['Česká republika', 'Česká Republika', 'česká republika', 'Česká repuplika'], 'Česká republika', L('U názvu státu je velké jen první slovo.', 'Česká republika.')),
      mc('Který zápis je správný?', ['vánoční trhy a Vánoce', 'Vánoční trhy a Vánoce', 'Vánoční trhy a vánoce', 'vánoční trhy a vánoce'], 'vánoční trhy a Vánoce', L('Svátek: Vánoce.', 'Přídavné jméno: vánoční.')),
      mc('Který zápis názvu města je správný?', ['Ústí nad Labem', 'Ústí Nad Labem', 'Ústí nad labem', 'ústí nad Labem'], 'Ústí nad Labem', L('U měst jsou velká všechna slova kromě předložek.', 'Předložka nad je malá.')),
      mc('Ve které možnosti je název ulice zapsán správně?', ['Bydlíme v ulici Na Příkopě.', 'Bydlíme v ulici na Příkopě.', 'Bydlíme v ulici na příkopě.', 'Bydlíme v Ulici Na Příkopě.'], 'Bydlíme v ulici Na Příkopě.', L('Název ulice začíná předložkou, proto je velká předložka i další slovo.', 'Slovo „ulice“ před názvem je obecné, malé.')),
      mc('Který zápis je správný?', ['Petrův sešit a český slovník', 'petrův sešit a český slovník', 'Petrův sešit a Český slovník', 'petrův sešit a Český slovník'], 'Petrův sešit a český slovník', L('Petrův (čí? od jména Petr) → velké.', 'Český (jaký?) je přídavné jméno na -ský → malé.')),
      mc('Doplň: ____ jsme to stihli.', ['Nakonec', 'Na konec'], 'Nakonec', L('Jde o „konečně, v závěru“.', 'Je to příslovce, píšeme dohromady.')),
      mc('Doplň: Vezmi si ____ svačinu.', ['s sebou', 'sebou', 'ssebou'], 's sebou', L('Vzít něco <b>s sebou</b> = mít to u sebe.', '<b>Sebou</b> bez s je v „hodit sebou“.')),
      mc('Který zápis je správný?', ['čtyřiadvacet', 'čtyři a dvacet', 'dvacetčtyři'], 'čtyřiadvacet', L('Jedním slovem: čtyřiadvacet.', 'Dvěma slovy: dvacet čtyři.')),
      mc('Která věta není zapsána správně?', ['Na 18. straně knihy je chyba.', 'V 18. minutě jsme začali vyhrávat.', 'V 18. letech jsi podle zákona plnoletý.', 'Na 18. kilometru mu došly síly.'], 'V 18. letech jsi podle zákona plnoletý.', L('Tečka se píše jen za řadovou číslovkou.', 'Správně <b>v 18 letech</b> (kolik let? → bez tečky).')),
    ],
    cards: [
      card('Oprav: <i>Můj děda je pražan a mluví Česky.</i>', 'Pražan, česky', 'Obyvatel města velkým. Jak mluví? česky = malé.'),
      card('Oprav: <i>Půjčil mi petrovo kolo.</i>', 'Petrovo kolo', 'Přivlastňovací přídavné jméno od jména osoby (čí?) se píše velkým.'),
      card('Oprav: <i>Jedeme do Mariánských lázní a do Ústí Nad Labem.</i>', 'Mariánských Lázní, Ústí nad Labem', 'U měst jsou velká všechna slova kromě předložek.'),
      card('Oprav: <i>Česká Republika, Spojené Státy Americké</i>', 'Česká republika, Spojené státy americké', 'U států je velké jen první slovo.'),
      card('Oprav: <i>Sraz je v ulici na příkopě.</i>', 'v ulici Na Příkopě', 'Název ulice začíná předložkou → velká předložka i další slovo.'),
      card('Oprav: <i>Sejdeme se na Náměstí míru a na václavském náměstí.</i>', 'na náměstí Míru, na Václavském náměstí', 'Obecné slovo na začátku malé (náměstí Míru). Jinak velké první slovo.'),
      card('Oprav: <i>Byli jsme v národním divadle a v Krkonošském Národním Parku.</i>', 'v Národním divadle, v Krkonošském národním parku', 'Instituce a parky: velké jen první slovo.'),
      card('Oprav: <i>O vánocích jsme zdobili Vánoční stromek.</i>', 'o Vánocích, vánoční stromek', 'Svátek velkým, přídavné jméno malým.'),
      card('Oprav: <i>Na Štědrý Den jsme mluvili o Druhé světové válce.</i>', 'Štědrý den, druhé světové válce', 'Štědrý den: velké jen první slovo. Historické události malým.'),
      card('Oprav: <i>V Pondělí 3. Května</i>', 'v pondělí 3. května', 'Dny a měsíce se píšou malým.'),
      card('Oprav: <i>Jedeme do Jižních Čech a pak do jižní Ameriky.</i>', 'do jižních Čech, do Jižní Ameriky', 'jižní Čechy = směr (malé). Jižní Amerika = jméno světadílu (velké).'),
      card('Oprav: <i>Čteme knihu Malý Princ.</i>', 'Malý princ', 'U názvů knih a filmů je velké jen první slovo (a vlastní jména).'),
      card('Doplň: Vezmi si <b>(s sebou / sebou)</b> deštník. Hodil <b>(s sebou / sebou)</b> na postel.', 's sebou × sebou', 'Vzít s sebou (mít u sebe). Hodit sebou (sám sebe).'),
      card('Doplň: <b>(Nakonec / Na konec)</b> jsme došli <b>(nakonec / na konec)</b> ulice.', 'Nakonec × na konec', 'Nakonec = konečně. Na konec = k místu na konci.'),
      card('Doplň: Je malý, <b>(zato / za to)</b> rychlý. Děkuji <b>(zato / za to)</b>.', 'zato × za to', 'Zato = ale. Za to = za tu věc.'),
      card('Jak se píše: v čas / včas, na shledanou / nashledanou?', 'včas, na shledanou', 'Včas dohromady, na shledanou zvlášť.'),
      card('Napiš slovy 24 dvěma způsoby.', 'dvacet čtyři, čtyřiadvacet', 'Nikdy „čtyři a dvacet“ ani „dvacetčtyři“.'),
      card('Doplň tečku, kde má být: v 18 letech × na 18 straně', 'v 18 letech × na 18. straně', 'Tečka jen za řadovou číslovkou (kolikátý?).'),
    ],
  },

  // ───────────────────────── 1.7 ─────────────────────────
  {
    id: '1.7', name: 'Oprav 4 chyby',
    steps: [
      step('Jak se úloha řeší', 'Úloha „Najdi slova s pravopisnou chybou“', [
        p('V testu bývá úloha, kde máš ve výchozím textu najít <b>slova s pravopisnou chybou</b> a napsat je správně. Chyby jsou vždycky z látky, kterou už znáš z lekcí 1.1 až 1.6.'),
        box('Co v textu hledat', [
          '<b>i/y</b> v kořenech a koncovkách (třpytivý, s pány, Petrovy)',
          '<b>shoda</b> přísudku s podmětem (ulice byly, děti přišly)',
          '<b>s/z</b> (zpoplatněn, sbírka, shořel)',
          '<b>mě/mně, bě/bje, n/nn</b> (zapomněl, objetí, kamenný)',
          '<b>ú/ů</b> (zúčastnit se, dům)',
          '<b>velká písmena</b> (Ústí nad Labem, vánoční)',
        ]),
        mem(L('1. Čti text <b>dvakrát</b>: jednou celý, podruhé pomalu po slovech.', '2. U každého přísudku v minulém čase najdi <b>podmět</b> a zkontroluj -li/-ly/-la.', '3. U každého i/y po b, l, m, p, s, v, z se zeptej na <b>vyjmenované slovo</b>.', '4. Opravené slovo napiš <b>ve stejném tvaru</b>, v jakém je v textu.')),
        trap('Piš jen slova, u kterých víš, proč jsou špatně. Opravit správné slovo na špatné je taky chyba.'),
      ], [
        ex('najdi chyby', 'V textu najdi dvě chyby: <i>„Ulice byli plné lidí a všichni se zůčastnili oslav.“</i>', [['Najdi podmět přísudku „byli“.', 'Podmět je <b>ulice</b>, ženský rod, množné číslo → <b>byly</b>.'], ['Zkontroluj ostatní slova.', '„zůčastnili“ → po předponě je <b>ú</b>: <b>zúčastnili</b>.']], 'byly, zúčastnili'),
      ]),
      step('Tréninkové texty', 'Procvič si to na krátkých textech', [
        p('Každý text má přesně <b>čtyři</b> chyby. Zkus je najít sám a teprve potom otevři řešení.'),
      ], [
        ex('najdi 4 chyby', '<i>Zítra se zůčastníme závodů. Tři sestry už trénovali celé odpoledne. Poslední kolo proběhne ve Smetanovi ulici. Vítězové dostanou dřevěnný pohár a sbírku knih.</i>', [
          ['Podívej se na přísudky a koncovky.', L('„trénovali“ → podmět <b>sestry</b> je ženský rod → <b>trénovaly</b>', '„Smetanovi ulici“ → <b>ve Smetanově ulici</b>')],
          ['Podívej se na ú/ů a n/nn.', L('„zůčastníme“ → <b>zúčastníme</b> (po předponě ú)', '„dřevěnný“ → <b>dřevěný</b> (-ěný, jedno n)')],
        ], 'zúčastníme, trénovaly, Smetanově, dřevěný'),
        ex('najdi 4 chyby', '<i>Vyprávěl nám o zámecké kaple, kde se kdysi sešly obě předsedkyně a podepsali smlouvu. Zřejmně to byl napjatý okamžik. Hosté na to dlouho vzpomínali a nikdy nezapoměli.</i>', [
          ['Podívej se na koncovky a shodu.', L('„o kaple“ → 6. pád: <b>o kapli</b>', '„předsedkyně … podepsali“ → ženský rod → <b>podepsaly</b>')],
          ['Podívej se na mě/mně.', L('„Zřejmně“ → od zřejmý: <b>zřejmě</b>', '„nezapoměli“ → od zapomenout: <b>nezapomněli</b>')],
        ], 'kapli, podepsaly, zřejmě, nezapomněli'),
        ex('najdi 4 chyby', '<i>Na výlet do mariánských Lázní jsme si vzali sebou svačinu. Cestou jsme viděli visoký komín, ze kterého stoupal dým. Kluci si hráli s míčem a holky se posadili na kamennou zídku.</i>', [
          ['Podívej se na velká písmena a dohromady/zvlášť.', L('„mariánských Lázní“ → u města jsou velká všechna slova: <b>Mariánských</b>', '„sebou svačinu“ → vzít něco <b>s sebou</b>')],
          ['Podívej se na i/y a shodu.', L('„visoký“ → vyjmenované slovo vysoký: <b>vysoký</b>', '„holky se posadili“ → holky jsou ženský rod: <b>posadily</b>')],
        ], 'Mariánských, s sebou, vysoký, posadily'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: celkový přehled', [
        traps('Pozor, tady se často chybuje', [
          ['Najdi podmět', 'Shodu přísudku zkontroluješ jen tak, že najdeš podmět a určíš jeho rod.'],
          ['Zkus příbuzné slovo', 'U <b>i/y</b>, <b>mě/mně</b> a <b>s-/z-</b> pomůže příbuzné slovo: zapomněl ← zapomenout, zpoplatnit ← poplatek.'],
          ['Nepřepisuj, co je dobře', 'Opravit správné slovo na špatné je stejná chyba jako chybu přehlédnout.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Kolik pravopisných chyb je ve větě: „Ulice byli plné lidí, kteří se zůčastnili přehlídky“?', ['dvě', 'jedna', 'tři', 'žádná'], 'dvě', L('<b>Ulice byly</b> (ženský rod) a <b>zúčastnili</b> (po předponě ú).', 'Dvě chyby.')),
      mc('Která úprava odstraní pravopisnou chybu? „Dívky se vrátily domů s napjetím.“', ['napjetím → napětím', 'dívky → dívki', 'vrátily → vrátili', 'domů → domu'], 'napjetím → napětím', L('Podstatné jméno <b>napětí</b> má ě.', 'Ostatní úpravy by chybu vytvořily.')),
      mc('Ve které větě je chyba?', ['Obě herečky ztvárnily své role.', 'Rozzuření sloni porazili ploty.', 'Dvacet žen přišli včas.', 'Několik hostů ještě nepřišlo.'], 'Dvacet žen přišli včas.', L('Po číslovce 20 má přísudek tvar <b>přišlo</b>.', 'Ostatní věty jsou v pořádku.')),
      mc('Ve které větě je chyba?', ['Kupovat zajíce v pytli se nevyplácí.', 'Na stole stál hliněný džbán.', 'Výlet nám zpestřila návštěva mlýna.', 'Poslali jsme pozdrav s Petrovími kamarády.'], 'Poslali jsme pozdrav s Petrovími kamarády.', L('Správně <b>s Petrovými</b> kamarády.', 'V 7. pádě množného čísla je -ými, nikdy „-ími“.')),
      mc('Které slovo je napsané <b>chybně</b>?', ['zapoměl', 'pomněnka', 'zřejmě', 'příjemně'], 'zapoměl', L('Od zapomenout → <b>zapomněl</b>.', 'Ostatní slova jsou správně.')),
      mc('Které slovo je napsané <b>chybně</b>?', ['sprostit viny', 'sbírka známek', 'shořelý dům', 'zpestřit program'], 'sprostit viny', L('Správně <b>zprostit</b> viny.', 'Ostatní tvary jsou správně.')),
      mc('Ve kterém spojení je chyba?', ['v ulici na Příkopě', 'v Ústí nad Labem', 'na Václavském náměstí', 'v Mariánských Lázních'], 'v ulici na Příkopě', L('Ulice začínající předložkou: <b>Na Příkopě</b>.', 'Předložka na začátku názvu je velká.')),
      mc('Ve které větě je chyba?', ['Psi štěkali celou noc.', 'Kuřata pobíhala po dvoře.', 'Auta stáli před domem.', 'Děti si hrály venku.'], 'Auta stáli před domem.', L('Auta jsou střední rod → <b>stála</b>.', 'Ostatní věty jsou správně.')),
    ],
    cards: [
      card('Najdi chybu: <i>Ulice byli plné lidí.</i>', 'byly', 'Podmět ulice = ženský rod, množné číslo → -ly.'),
      card('Najdi chybu: <i>Zůčastnili jsme se závodu.</i>', 'Zúčastnili', 'Po předponě z- zůstává ú (účast).'),
      card('Najdi chybu: <i>Bydlí ve Smetanovi ulici.</i>', 'Smetanově', 'Smetanova ulice (ženský rod) → ve Smetanově.'),
      card('Najdi chybu: <i>Dostal dřevěnný pohár.</i>', 'dřevěný', 'Přípona -ěný → jedno n.'),
      card('Najdi chybu: <i>Předsedkyně podepsali smlouvu.</i>', 'podepsaly', 'Předsedkyně = ženský rod → -ly.'),
      card('Najdi chybu: <i>Zřejmně to byl napjatý okamžik.</i>', 'Zřejmě', 'Od zřejmý (-mý) → zřejmě. Napjatý je správně.'),
      card('Najdi chybu: <i>Nikdy na to nezapoměli.</i>', 'nezapomněli', 'Od zapomenout → mně.'),
      card('Najdi chybu: <i>Několik lidí přišli pozdě.</i>', 'přišlo', 'Po slově několik je přísudek -lo.'),
      card('Najdi chybu: <i>Ten třpitivý sníh nás oslnil.</i>', 'třpytivý', 'Třpytit se je vyjmenované slovo po p.'),
      card('Najdi chybu: <i>Vzal si sebou svačinu.</i>', 's sebou', 'Vzít něco s sebou = mít to u sebe.'),
      card('Jak zkontroluješ shodu přísudku?', 'Najdu podmět a určím jeho rod a číslo.', 'Pak doplním -li (m. živ.), -ly (ž. a m. neživ.), -la (stř.).'),
    ],
  },
];
