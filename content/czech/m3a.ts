import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M3A: CzLesson[] = [
  // ───────────────────────── 3.1 ─────────────────────────
  {
    id: '3.1', name: 'Základní skladební dvojice',
    steps: [
      step('Podmět a přísudek', 'Podmět a přísudek: základ každé věty', [
        p('Každá věta má <b>základní skladební dvojici</b>: <b>podmět</b> (o kom nebo o čem se mluví) a <b>přísudek</b> (co se o něm říká). Právě tyhle dvě části Cermat často zkouší: máš je <b>vypsat</b> ze dvou vět.'),
        box('Jak je najdeš', [
          '<b>1. krok:</b> najdi <b>přísudek</b> = sloveso v určitém tvaru (<i>čte, přišel jsem, budu psát</i>)',
          '<b>2. krok:</b> zeptej se <b>kdo? co?</b> + přísudek → to je <b>podmět</b>',
          '<b>3. krok:</b> zkontroluj, že podmět je v <b>1. pádě</b>',
        ]),
        box('Příklady', [
          '<i>Dcera čte knihu.</i> → přísudek <b>čte</b>, podmět <b>dcera</b> (kdo čte?)',
          '<i>Včera zazvonil na dveře soused.</i> → přísudek <b>zazvonil</b>, podmět <b>soused</b>',
          '<i>Přišli jsme pozdě.</i> → přísudek <b>přišli jsme</b>, podmět <b>(my)</b> nevyjádřený',
        ]),
        mem(L('1. Podmět je vždy v <b>1. pádě</b> (kdo? co?).', '2. Podmět nemusí stát na začátku věty: <i>Zazvonil <b>soused</b>.</i>', '3. Oslovení (5. pád) <b>není</b> podmět: <i>Petře, pojď sem!</i>')),
      ], [
        ex('základní dvojice', 'Najdi podmět a přísudek: „Večer přijel z Prahy strýc.“', [['Přísudek je sloveso.', '<b>přijel</b>'], ['Kdo přijel?', '<b>strýc</b>']], 'podmět: strýc, přísudek: přijel'),
        ex('základní dvojice', 'Najdi podmět a přísudek: „Dolů se kutálela červená koule.“', [['Přísudek: co se dělo?', '<b>se kutálela</b>'], ['Co se kutálelo?', '<b>koule</b>']], 'podmět: koule, přísudek: se kutálela'),
      ]),
      step('Druhy podmětu', 'Druhy podmětu', [
        p('Podmět může být <b>vyjádřený</b> (je ve větě), <b>nevyjádřený</b> (poznáš ho jen z tvaru slovesa), <b>několikanásobný</b> (dva a víc podmětů) nebo <b>všeobecný</b> (kdokoli).'),
        box('Druhy podmětu', [
          '<b>vyjádřený:</b> <i>Žáci čtou.</i> (podmět žáci)',
          '<b>nevyjádřený:</b> <i>Čteme knihu.</i> (podmět my, z koncovky -me)',
          '<b>několikanásobný:</b> <i>Anna a Petr přišli.</i> (podmět Anna a Petr)',
          '<b>všeobecný:</b> <i>Říká se, že…</i>, <i>Dnes se hodně sportuje.</i>',
        ]),
        box('Věta bez podmětu (bezpodmětá)', [
          '<i>Prší.</i> <i>Sněží.</i> <i>Je zima.</i> <i>Bylo mi smutno.</i> <i>Zdá se mi, že…</i>',
          'Sloveso je vždy ve <b>3. osobě jednotného čísla</b>, ale nemáš na koho se zeptat kdo?',
        ]),
      ], [
        ex('druh podmětu', 'Jaký je podmět ve větě „Zítra odjedeme na hory“?', [['Je ve větě slovo „my“?', 'Ne, poznáme ho z koncovky -me.'], ['Je podmět vyjádřený?', 'Ne.']], 'nevyjádřený (my)'),
        ex('druh podmětu', 'Jaký je podmět ve větě „Anna a Petr přišli včas“?', [['Kolik podmětů?', 'Dva: Anna a Petr.']], 'několikanásobný'),
      ]),
      step('Druhy přísudku', 'Druhy přísudku', [
        p('<b>Přísudek</b> je <b>slovesný</b> (jedno sloveso nebo složený tvar) nebo <b>jmenný se sponou</b> (sloveso být + jméno).'),
        box('Slovesný přísudek', [
          '<b>jednoduchý:</b> <i>Pes štěká.</i> (štěká)',
          '<b>složený tvar:</b> <i>Budeme číst. Přišli jsme. Šel bych.</i> (budeme číst, přišli jsme, šel bych)',
          '<b>složený přísudek:</b> pomocné sloveso + infinitiv: <i>Chci jít domů. Musí odejít. Začal číst.</i> (chci jít, musí odejít, začal číst)',
        ]),
        box('Jmenný přísudek se sponou', [
          '<b>je + podstatné jméno:</b> <i>Praha je město.</i> (je město)',
          '<b>je + přídavné jméno:</b> <i>Pes je věrný.</i> (je věrný)',
          '<b>stal se, zůstal, bylo + jméno:</b> <i>Stala se lékařkou. Zůstal klidný.</i>',
        ]),
        mem(L('1. Přísudek může být víc slov: <b>budu psát, přišel jsem, chci jít, je věrný</b>.', '2. Ve slovesném přísudku je <b>vždy určité sloveso</b> (osoba + číslo).', '3. Samotný <b>infinitiv</b> (jít, psát) bez určitého slovesa přísudek není.')),
        trap('<b>Chci jít domů</b>: obě slovesa patří k <b>jednomu</b> přísudku (chci jít). Je to jedna věta, ne dvě.'),
      ], [
        ex('druh přísudku', 'Najdi přísudek: „Musím ještě napsat úkol.“', [['Sloveso v určitém tvaru: musím.', 'Spolu s infinitivem napsat tvoří složený přísudek.']], 'musím napsat'),
        ex('druh přísudku', 'Najdi přísudek: „Naše město je malé a staré.“', [['Co se říká o městě?', 'je malé a staré']], 'je malé a staré (jmenný se sponou)'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: základní skladební dvojice', [
        traps('Pozor, tady se často chybuje', [
          ['podmět není na začátku', '<i>Za oknem zpíval kos.</i> Podmět je <b>kos</b>. Najdi nejdřív sloveso a zeptej se <b>kdo? co?</b>'],
          ['nevyjádřený podmět', '<i>Šli jsme domů.</i> Slovo „my“ ve větě není, ale poznáš ho podle slovesa <b>jsme</b>.'],
          ['několikanásobný podmět', '<i>Zapomnětlivost a roztržitost způsobily potíže.</i> Podmět jsou obě slova.'],
          ['složený přísudek', '<b>Chci jít</b>, <b>budu číst</b>: do přísudku patří všechna slovesa.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Najdi podmět: „Včera zazvonil na dveře soused.“', ['soused', 'Včera', 'zazvonil', 'dveře'], 'soused', L('Kdo zazvonil? soused.', 'Podmět je v 1. pádě.'), 'L'),
      mc('Najdi přísudek: „Pes je věrný.“', ['je věrný', 'je', 'věrný', 'Pes'], 'je věrný', L('Je to přísudek jmenný se sponou.', 'Skládá se z <b>je</b> a <b>věrný</b>.'), 'S'),
      mc('Jaká je věta „Prší.“?', ['věta bez podmětu', 'věta s vyjádřeným podmětem', 'věta s nevyjádřeným podmětem', 'věta s několikanásobným podmětem'], 'věta bez podmětu', L('Nemáš koho se zeptat kdo? co?', 'Je to věta bezpodmětá.'), 'S'),
      mc('Najdi podmět: „Zapomnětlivost a roztržitost způsobily velké potíže.“', ['zapomnětlivost a roztržitost', 'potíže', 'způsobily', 'velké'], 'zapomnětlivost a roztržitost', L('Kdo nebo co způsobilo potíže?', 'Podmět je několikanásobný.'), 'S'),
      mc('Který je podmět ve větě „Přišli jsme pozdě“?', ['(my), nevyjádřený', 'jsme', 'pozdě', 'přišli'], '(my), nevyjádřený', L('Podmět není ve větě, je ukrytý v koncovce.', 'Je to <b>my</b>.'), 'S'),
      mc('Který je přísudek ve větě „Chci jít domů“?', ['chci jít', 'jít', 'chci', 'domů'], 'chci jít', L('Je to složený přísudek: určité sloveso + infinitiv.', 'Správně: <b>chci jít</b>.'), 'T'),
      mc('Jak se jmenuje slovo „Petře“ ve větě „Petře, pojď sem!“?', ['oslovení', 'podmět', 'přísudek', 'předmět'], 'oslovení', L('Je v 5. pádě.', 'Podmět to není.'), 'L'),
      mc('Najdi podmět: „Myslí mu proběhla vzpomínka.“', ['vzpomínka', 'myslí', 'mu', 'proběhla'], 'vzpomínka', L('Co proběhlo? vzpomínka.', '<b>Myslí</b> je 7. pád od mysl (čím?), ne podmět.'), 'T'),
    ],
    cards: [
      card('Najdi podmět a přísudek: <i>Večer přijel z Prahy strýc.</i>', 'podmět strýc, přísudek přijel', 'Nejdřív sloveso (přijel), pak otázka kdo přijel? strýc.'),
      card('Najdi podmět: <i>Přišli jsme pozdě.</i>', '(my), nevyjádřený', 'Poznáš ho podle tvaru přišli jsme.'),
      card('Najdi podmět: <i>Anna a Petr přišli včas.</i>', 'Anna a Petr (několikanásobný)', 'Dva podměty spojené spojkou a.'),
      card('Najdi podmět: <i>Prší.</i>', 'věta nemá podmět (bezpodmětá)', 'Nemáš se koho zeptat kdo? co? Podobně Sněží. Je zima.'),
      card('Je <b>Petře</b> podmět? <i>Petře, pojď sem!</i>', 'Ne, je to oslovení', '5. pád. Podmět je nevyjádřený (ty).'),
      card('Najdi podmět: <i>Myslí mu proběhla vzpomínka.</i>', 'vzpomínka', 'Co proběhlo? Myslí je 7. pád (čím?).'),
      card('Najdi přísudek: <i>Musím ještě napsat úkol.</i>', 'musím napsat', 'Složený přísudek: určité sloveso + infinitiv.'),
      card('Najdi přísudek: <i>Naše město je malé.</i>', 'je malé', 'Jmenný přísudek se sponou: být + jméno.'),
      card('Najdi přísudek: <i>Zítra budeme psát test.</i>', 'budeme psát', 'Složený tvar budoucího času je jeden přísudek.'),
      card('Najdi přísudek: <i>Sestra se stala lékařkou.</i>', 'stala se lékařkou', 'Jmenný přísudek: stát se + jméno.'),
    ],
  },

  // ───────────────────────── 3.2 ─────────────────────────
  {
    id: '3.2', name: 'Rozvíjející větné členy',
    steps: [
      step('Předmět', 'Předmět', [
        p('<b>Předmět</b> je větný člen, který se ptá <b>pádovou otázkou</b> (kromě 1. a 5. pádu) a rozvíjí <b>sloveso</b>. Říká, na koho nebo na co děj směřuje.'),
        box('Předmět – otázky', [
          '<b>2. pád:</b> koho? čeho? <i>Bojí se <b>tmy</b>.</i> <i>Potřebuje <b>pomoc</b>.</i>',
          '<b>3. pád:</b> komu? čemu? <i>Pomáhá <b>sestře</b>.</i> <i>Věří <b>kamarádům</b>.</i>',
          '<b>4. pád:</b> koho? co? <i>Čte <b>knihu</b>.</i> <i>Vidí <b>psa</b>.</i>',
          '<b>6. pád:</b> o kom? o čem? <i>Mluví o <b>filmu</b>.</i> <i>Sní o <b>létě</b>.</i>',
          '<b>7. pád:</b> kým? čím? <i>Pohrdá <b>lenochy</b>.</i> <i>Zabývá se <b>vědou</b>.</i>',
        ]),
        mem(L('1. Předmět se ptá <b>pádovou otázkou</b> a závisí na slovese: <i>pomáhá komu?</i>', '2. Slovesa jako <b>bát se, potřebovat, vážit si, zabývat se</b> mají předmět v jiných pádech, než čekáš. Nauč se je.', '3. Předmět × příslovečné určení: předmět se ptá <b>koho? komu? co?</b>, příslovečné určení <b>kde? kdy? jak? proč?</b>')),
      ], [
        ex('předmět', 'Najdi předmět: „Babička pomáhá sestře s úkolem.“', [['Komu pomáhá?', '<b>sestře</b>'], ['S čím pomáhá?', '<b>s úkolem</b> (7. pád)']], 'sestře, s úkolem'),
      ]),
      step('Přívlastek', 'Přívlastek: jaký? který? čí?', [
        p('<b>Přívlastek</b> řekne víc o <b>podstatném jménu</b>. Odpovídá na otázky <b>jaký? který? čí?</b>'),
        box('Přívlastek', [
          '<i><b>červené</b> auto</i> (jaké auto?)',
          '<i>dům <b>na kopci</b></i> (jaký dům?)',
          '<i><b>Petrova</b> sestra</i> (čí sestra?)',
          '<i>pohár <b>vína</b></i> (jaký pohár?)',
        ]),
        mem(L('Přívlastek patří vždycky k <b>podstatnému jménu</b>. Příslovečné určení patří ke <b>slovesu</b>.')),
      ], [
        ex('přívlastek', 'Najdi přívlastek: „Dům na kopci je starý.“', [['Který dům?', '<b>na kopci</b>']], 'na kopci'),
      ]),
      step('Příslovečné určení', 'Příslovečné určení: kde? kdy? jak? proč?', [
        p('<b>Příslovečné určení</b> řekne víc o <b>slovesu</b>. Říká, <b>kde, kdy, jak nebo proč</b> se něco děje.'),
        box('Čtyři nejčastější druhy', [
          '<b>místa:</b> kde? kam? odkud? — <i>Dům stojí <b>na kopci</b>. Šel <b>domů</b>.</i>',
          '<b>času:</b> kdy? jak dlouho? — <i><b>Včera</b> pršelo. Čekal <b>hodinu</b>.</i>',
          '<b>způsobu:</b> jak? — <i>Mluví <b>potichu</b>. Jedeme <b>autobusem</b>.</i>',
          '<b>příčiny:</b> proč? — <i><b>Kvůli dešti</b> jsme zůstali doma.</i>',
        ]),
        p('Méně časté jsou určení <b>účelu</b> (<i>Jede <b>na výlet</b>.</i>) a <b>podmínky</b> (<i><b>Při dobrém počasí</b> půjdeme ven.</i>).'),
        trap('<b>Předmět × příslovečné určení:</b> <i>Bojí se <b>tmy</b></i> (koho? čeho? → předmět), ale <i>Zůstal <b>doma</b></i> (kde? → příslovečné určení místa). Zeptej se pádovou otázkou i otázkou kde? kdy? jak?'),
      ], [
        ex('příslovečné určení', 'Urči druh: „Kvůli dešti jsme zůstali doma.“ (kvůli dešti)', [['Proč jsme zůstali?', 'Kvůli dešti = příčina.']], 'příslovečné určení příčiny'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: rozvíjející větné členy', [
        traps('Pozor, tady se často chybuje', [
          ['předmět × příslovečné určení', 'Předmět má pádovou otázku (koho? čeho? komu?). Příslovečné určení se ptá <b>kde? kdy? jak? proč?</b>'],
          ['místo × čas', '<i>Za domem stojí strom.</i> (kde?) × <i>Za týden odjedeme.</i> (kdy?). Stejné „za“, jiný význam.'],
          ['přívlastek × příslovečné určení', '<i>Dům u řeky</i> (jaký dům?) × <i>Bydlí u řeky</i> (kde bydlí?).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Slovo „koláč“ ve větě „Babička upekla koláč.“ je:', ['předmět', 'podmět', 'přívlastek', 'příslovečné určení'], 'předmět', L('Upekla koho? co? → koláč.', 'Je to předmět.'), 'L'),
      mc('Slovo „dnes“ ve větě „Dnes jsme se vrátili z hor.“ je příslovečné určení:', ['času', 'místa', 'způsobu', 'příčiny'], 'času', L('Odpovídá na otázku kdy?', 'Je to čas.'), 'L'),
      mc('Najdi přívlastek: „Červené auto stojí před domem.“', ['červené', 'auto', 'stojí', 'před domem'], 'červené', L('Jaké auto? červené.', 'Je to přívlastek.'), 'L'),
      mc('Slovo „na kopci“ ve větě „Dům na kopci je starý.“ je:', ['přívlastek', 'předmět', 'příslovečné určení místa', 'podmět'], 'přívlastek', L('Jaký dům? na kopci.', 'Rozvíjí podstatné jméno dům.'), 'T'),
      mc('Slovo „tmy“ ve větě „Dítě se bojí tmy.“ je:', ['předmět', 'podmět', 'přívlastek', 'příslovečné určení místa'], 'předmět', L('Bojí se koho? čeho? → tmy.', 'Je to předmět ve 2. pádě.'), 'S'),
      mc('„Kvůli dešti jsme zůstali doma.“ Spojení „kvůli dešti“ je příslovečné určení:', ['příčiny', 'místa', 'času', 'způsobu'], 'příčiny', L('Proč jsme zůstali? Kvůli dešti.', 'Je to příčina.'), 'S'),
      mc('Ve které větě je „u řeky“ příslovečné určení místa?', ['Bydlí u řeky.', 'Dům u řeky je nový.', 'Most u řeky spadl.', 'Cesta u řeky je dlouhá.'], 'Bydlí u řeky.', L('Kde bydlí? u řeky.', 'V ostatních větách „u řeky“ říká, jaký je dům, most nebo cesta.'), 'T'),
      mc('Najdi předmět: „Babička pomáhá sestře.“', ['sestře', 'babička', 'pomáhá'], 'sestře', L('Pomáhá komu? sestře.', 'Je to předmět ve 3. pádě.'), 'S'),
    ],
    cards: [
      card('Jaký větný člen je <b>tmy</b>? <i>Bojí se tmy.</i>', 'předmět', 'Bojí se koho? čeho? Pádová otázka → předmět.'),
      card('Jaký větný člen je <b>sestře</b>? <i>Pomáhá sestře.</i>', 'předmět', 'Pomáhá komu? → předmět ve 3. pádě.'),
      card('Jaký větný člen je <b>červené</b>? <i>Červené auto stojí venku.</i>', 'přívlastek', 'Jaké auto? Rozvíjí podstatné jméno.'),
      card('Jaký větný člen je <b>u řeky</b>? <i>Dům u řeky je nový.</i>', 'přívlastek', 'Jaký dům? Rozvíjí podstatné jméno dům.'),
      card('Jaký větný člen je <b>u řeky</b>? <i>Bydlí u řeky.</i>', 'příslovečné určení místa', 'Kde bydlí? Rozvíjí sloveso.'),
      card('Jaký větný člen je <b>Petrova</b>? <i>Petrova sestra přišla.</i>', 'přívlastek', 'Čí sestra?'),
      card('Urči druh příslovečného určení: <i><b>Včera</b> pršelo.</i>', 'času', 'Kdy pršelo?'),
      card('Urči druh příslovečného určení: <i>Mluví <b>potichu</b>.</i>', 'způsobu', 'Jak mluví?'),
      card('Urči druh příslovečného určení: <i><b>Kvůli dešti</b> zůstali doma.</i>', 'příčiny', 'Proč zůstali?'),
      card('Urči druh příslovečného určení: <i>Jede <b>na výlet</b>.</i>', 'účelu', 'Za jakým účelem jede?'),
      card('Urči: <i><b>Za domem</b> stojí strom.</i> × <i><b>Za týden</b> odjedeme.</i>', 'místa × času', 'Kde stojí? Kdy odjedeme? Stejné „za“, jiný význam.'),
    ],
  },

  // ───────────────────────── 3.3 ─────────────────────────
  {
    id: '3.3', name: 'Věta jednoduchá a souvětí',
    steps: [
      step('Věta jednoduchá × souvětí', 'Kolik je ve větě sloves?', [
        p('<b>Věta jednoduchá</b> má <b>jednu</b> základní skladební dvojici (jeden přísudek). <b>Souvětí</b> má <b>dvě a více</b> vět.'),
        box('Jak poznáš počet vět', [
          '<b>počet vět = počet určitých slovesných tvarů</b> (přísudků)',
          '<i>Sestra čte knihu.</i> → 1 přísudek → věta jednoduchá',
          '<i>Sestra čte, bratr kreslí.</i> → 2 přísudky → souvětí',
          '<i>Když zazvonilo, žáci vyšli ven a šli domů.</i> → 3 přísudky (zazvonilo, vyšli, šli) → souvětí o třech větách',
        ]),
        mem(L('1. Spočítej <b>určité slovesné tvary</b> (osoba a číslo).', '2. <b>Složený tvar</b> (budu psát, byl bych, přišli jsme) je <b>jeden</b> přísudek.', '3. <b>Infinitiv</b> (jít, psát) neznamená další větu: <i>Chci jít domů.</i> je jedna věta.')),
        trap('<b>Chtěl jsem jít domů</b> = jedna věta (chtěl jsem jít = jeden přísudek). <b>Budu číst, až skončím</b> = dvě věty (budu číst, skončím). <b>Prší a je zima</b> = dvě věty (prší, je).'),
      ], [
        ex('počet vět', 'Kolik vět má souvětí: „Řekl, že přijde, ale nepřišel.“', [['Najdi určitá slovesa.', 'řekl, přijde, nepřišel'], ['Počet: 3.', '']], 'tři věty'),
        ex('počet vět', 'Je věta „Chtěl jsem jít domů“ jednoduchá, nebo souvětí?', [['Sloveso v určitém tvaru: chtěl jsem.', 'Infinitiv jít patří k němu: chtěl jsem jít.'], ['Jeden přísudek.', '']], 'věta jednoduchá'),
      ]),
      step('Spojovací výrazy', 'Spojovací výrazy a odlišení vět', [
        p('Věty v souvětí se spojují <b>spojkami</b> nebo <b>jinými spojovacími výrazy</b> (zájmena, příslovce). Podle toho poznáš začátek vedlejší věty.'),
        box('Spojovací výrazy', [
          '<b>spojky souřadicí:</b> a, i, ani, ale, nebo, či, však, proto, tedy, neboť',
          '<b>spojky podřadicí:</b> že, aby, protože, když, až, jestli, kdyby, ačkoli, zatímco, než',
          '<b>zájmena:</b> který, jenž, kdo, co, jaký, čí',
          '<b>příslovce:</b> kde, kdy, kam, jak, odkud, proč',
        ]),
        box('Hlavní × vedlejší věta', [
          '<b>hlavní věta</b> může stát sama: <i>Vím,</i> že přijdeš.',
          '<b>vedlejší věta</b> stojí s hlavní větou: že přijdeš.',
          '<i>Vím, že přijdeš.</i> → hlavní věta (Vím) + vedlejší věta (že přijdeš)',
        ]),
      ], [
        ex('spojovací výraz', 'Najdi spojku: „Vím, že přijdeš.“', [['Která slova spojují dvě věty?', '<b>že</b>']], 'že'),
      ]),
      step('Větné členy a věty', 'Souvětí, větné členy a vedlejší věta', [
        p('Vedlejší věta <b>zastupuje větný člen</b> (podmět, předmět, přívlastek, příslovečné určení). Můžeš ji proto <b>nahradit jedním slovem</b> a zeptat se stejnou otázkou.'),
        box('Příklady', [
          '<i>Vím, <b>že přijdeš</b>.</i> = <i>Vím <b>to</b>.</i> → předmětná',
          '<i>Přišel jsem, <b>abych pomohl</b>.</i> = <i>Přišel jsem <b>pomoci</b>.</i> → účelová',
          '<i>Kniha, <b>kterou jsem četl</b>, byla dlouhá.</i> = <i><b>Přečtená</b> kniha byla dlouhá.</i> → přívlastková',
        ]),
      ], []),
      step('Na co si dát pozor', 'Na co si dát pozor: věta jednoduchá a souvětí', [
        traps('Pozor, tady se často chybuje', [
          ['spočítej přísudky', 'Tolik sloves, tolik vět. <i>Přišel jsem domů a ulehl.</i> jsou dvě věty.'],
          ['složený tvar je jedno sloveso', '<b>Budu číst</b>, <b>chci jít</b> jsou jeden přísudek, tedy jedna věta.'],
          ['vložená věta', 'Stojí uvnitř jiné věty mezi dvěma čárkami: <i>Muž, který stál u dveří, odešel.</i>'],
          ['Anna a Petr přišli', 'Jeden přísudek, tedy věta jednoduchá, i když je podmět dvojitý.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Kolik vět má souvětí „Když zazvonilo, žáci vyšli ven a šli domů.“?', ['tři', 'dvě', 'čtyři', 'jedna'], 'tři', L('Přísudky: zazvonilo, vyšli, šli.', 'Jsou tři věty.'), 'S'),
      mc('Která z následujících vět je jednoduchá?', ['Babička pozvala vnoučata na oběd.', 'Babička řekla, že přijdou.', 'Když přišel, usmál se.', 'Přišla, ale odešla.'], 'Babička pozvala vnoučata na oběd.', L('Má jen jeden přísudek.', 'Je to věta jednoduchá.'), 'S'),
      mc('Kolik vět má věta „Chtěl jsem jít domů.“?', ['jednu', 'dvě', 'tři', 'čtyři'], 'jednu', L('Chtěl jsem jít je složený přísudek.', 'Je to věta jednoduchá.'), 'L'),
      mc('Které slovo uvozuje vedlejší větu: „Vím, že přijdeš.“', ['že', 'Vím', 'přijdeš'], 'že', L('Je to podřadicí spojka.', 'Spojka že uvozuje vedlejší větu.'), 'L'),
      mc('Kolik vět má souvětí „Budu číst, až skončím.“?', ['dvě', 'jednu', 'tři', 'čtyři'], 'dvě', L('Přísudky: budu číst, skončím.', 'Jsou dvě věty.'), 'L'),
      mc('Která z následujících vět je souvětí?', ['Slunce svítilo a ptáci zpívali.', 'Slunce svítilo na pole.', 'Svítí slunce.', 'Zítra bude pršet.'], 'Slunce svítilo a ptáci zpívali.', L('Dva přísudky: svítilo, zpívali.', 'Je to souvětí.'), 'S'),
      mc('Jak zjistíš počet vět v souvětí?', ['podle počtu určitých slovesných tvarů', 'podle počtu čárek', 'podle počtu spojek', 'podle počtu podstatných jmen'], 'podle počtu určitých slovesných tvarů', L('Každá věta má vlastní přísudek.', 'Čárky ani spojky nejsou spolehlivé.'), 'L'),
      mc('Kolik vět má souvětí „Prší a je zima.“?', ['dvě', 'jednu', 'tři', 'čtyři'], 'dvě', L('Přísudky: prší, je.', 'Jsou dvě věty.'), 'L'),
      mc("Kolik vět má souvětí: <i>Nevím, kdo to byl, ale vím, co chtěl.</i>", ["čtyři", "tři", "dvě", "pět"], "čtyři", "Slovesa: nevím, byl, vím, chtěl → 4 věty.", 'T'),
      mc("Která možnost je <b>věta jednoduchá</b>?", ["Ráno vstal, oblékl se a odešel.", "Ráno vstal, protože musel.", "Vstal a ona ještě spala.", "Když vstal, odešel."], "Ráno vstal, oblékl se a odešel.", "Jeden podmět (on) a několikanásobný přísudek → věta jednoduchá.", 'T'),
    ],
    cards: [
      card('Kolik vět má: <i>Řekl, že přijde, ale nepřišel.</i>', 'tři', 'Určitá slovesa: řekl, přijde, nepřišel.'),
      card('Kolik vět má: <i>Chtěl jsem jít domů.</i>', 'jednu', 'Chtěl jsem jít je jeden přísudek. Infinitiv novou větu nedělá.'),
      card('Kolik vět má: <i>Anna a Petr přišli včas.</i>', 'jednu', 'Dva podměty, ale jen jeden přísudek (přišli).'),
      card('Kolik vět má: <i>Prší a je zima.</i>', 'dvě', 'Přísudky: prší, je (zima).'),
      card('Kolik vět má: <i>Když zazvonilo, žáci vyšli ven a šli domů.</i>', 'tři', 'zazvonilo, vyšli, šli.'),
      card('Která věta je hlavní? <i>Vím, že přijdeš.</i>', 'Vím', 'Hlavní věta může stát sama. Že přijdeš je vedlejší.'),
      card('Najdi vedlejší větu: <i>Kniha, kterou jsem četl, byla dlouhá.</i>', 'kterou jsem četl', 'Je vložená mezi dvě čárky a uvozuje ji zájmeno který.'),
      card('Je spojka <b>protože</b> souřadicí, nebo podřadicí?', 'podřadicí', 'Uvozuje vedlejší větu. Souřadicí jsou a, ale, nebo, proto.'),
      card('Jak spočítáš věty v souvětí?', 'Spočítám určité slovesné tvary (přísudky).', 'Složený tvar (budu psát, přišli jsme) je jeden přísudek.'),
    ],
  },
];
