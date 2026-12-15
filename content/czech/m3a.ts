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
        trap('<b>Zapomnětlivost a roztržitost způsobily velké potíže.</b> Podmět je <b>několikanásobný</b>: <i>zapomnětlivost a roztržitost</i>. Sloveso je v množném čísle. Nehledej podmět jen jako jedno slovo.'),
        trap('<b>Myslí mu bloudilo slovo.</b> Slovo <b>myslí</b> je 7. pád od <i>mysl</i> a <b>není</b> podmět ani přísudek. Podmět je <b>slovo</b>, přísudek <b>bloudilo</b>.'),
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
        mem(L('1. Přísudek může být víc slov: <b>budu psát, přišel jsem, chci jít, je věrný</b>.', '2. Ve slovesném přísudku je <b>vždy určité sloveso</b> (osoba + číslo).', '3. Samostatné <b>infinitiv</b> (jít, psát) bez pomocného slovesa přísudek není.')),
        trap('<b>Chci jít domů</b>: oba tvary patří k <b>jednomu</b> přísudku (chci jít). Je to jedna věta, nikoli dvě. A <b>Je zima</b> není jmenný přísudek, ale věta bezpodmětá.'),
      ], [
        ex('druh přísudku', 'Najdi přísudek: „Musím ještě napsat úkol.“', [['Sloveso v určitém tvaru: musím.', 'Spolu s infinitivem napsat tvoří složený přísudek.']], 'musím napsat'),
        ex('druh přísudku', 'Najdi přísudek: „Naše město je malé a staré.“', [['Co se říká o městě?', 'je malé a staré']], 'je malé a staré (jmenný se sponou)'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: základní skladební dvojice', [
        traps('Pozor, chyták (podmět a přísudek)', [
          ['Podmět není na začátku', '<i>Za oknem zpíval kos.</i> Podmět je <b>kos</b>, ne <i>za oknem</i>. Začni slovesem a zeptej se kdo? co?.'],
          ['Nevyjádřený podmět', 'Cermat po tobě chce vypsat i podmět, který ve větě <b>není</b>: <i>Šli jsme domů.</i> → podmět <b>my</b>. Piš ho do závorky: (my).'],
          ['Několikanásobný podmět', 'Piš všechny části: <b>zapomnětlivost a roztržitost</b>. Neopomeň druhý podmět.'],
          ['Složený přísudek', 'Piš všechna slova: <b>chci jít</b>, <b>začal číst</b>, <b>musí odejít</b>. Ne jen jedno.'],
          ['Slovesný tvar složený', '<b>byl bych přišel</b>, <b>budu číst</b>, <b>byla postavena</b>: vždy celý tvar.'],
          ['Jmenný přísudek', '<b>je věrný</b>, <b>stal se lékařem</b>: sloveso <i>být</i> + jméno. Piš obě části.'],
          ['Podstatné jméno ve 7. pádě', '<i>Myslí mu bloudilo slovo.</i> Myslí není přísudek.'],
          ['Oslovení', '<i>Petře, pojď sem!</i> Petře není podmět. Podmět je nevyjádřený (ty).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Najdi podmět: „Včera zazvonil na dveře soused.“', ['soused', 'Včera', 'zazvonil', 'dveře'], 'soused', L('Kdo zazvonil? soused.', 'Podmět je v 1. pádě.')),
      mc('Najdi přísudek: „Pes je věrný.“', ['je věrný', 'je', 'věrný', 'Pes'], 'je věrný', L('Je to přísudek jmenný se sponou.', 'Skládá se z <b>je</b> a <b>věrný</b>.')),
      mc('Jaká je věta „Prší.“?', ['věta bez podmětu', 'věta s vyjádřeným podmětem', 'věta s nevyjádřeným podmětem', 'věta s několikanásobným podmětem'], 'věta bez podmětu', L('Nemáš koho se zeptat kdo? co?', 'Je to věta bezpodmětá.')),
      mc('Najdi podmět: „Zapomnětlivost a roztržitost způsobily velké potíže.“', ['zapomnětlivost a roztržitost', 'potíže', 'způsobily', 'velké'], 'zapomnětlivost a roztržitost', L('Kdo nebo co způsobilo potíže?', 'Podmět je několikanásobný.')),
      mc('Který je podmět ve větě „Přišli jsme pozdě“?', ['(my), nevyjádřený', 'jsme', 'pozdě', 'přišli'], '(my), nevyjádřený', L('Podmět není ve větě, je ukrytý v koncovce.', 'Je to <b>my</b>.')),
      mc('Který je přísudek ve větě „Chci jít domů“?', ['chci jít', 'jít', 'chci', 'domů'], 'chci jít', L('Je to složený přísudek: určité sloveso + infinitiv.', 'Správně: <b>chci jít</b>.')),
      mc('Jak se jmenuje slovo „Petře“ ve větě „Petře, pojď sem!“?', ['oslovení', 'podmět', 'přísudek', 'předmět'], 'oslovení', L('Je v 5. pádě.', 'Podmět to není.')),
      mc('Najdi podmět: „Myslí mu bloudilo slovo.“', ['slovo', 'myslí', 'mu', 'bloudilo'], 'slovo', L('Kdo nebo co bloudilo?', 'Správně: <b>slovo</b>. Myslí je 7. pád (čím?).')),
    ],
    cards: [
      card('Základní skladební dvojice', 'podmět + přísudek', 'Podmět: kdo? co? Přísudek: sloveso (nebo jmenný se sponou).'),
      card('Podmět je v jakém pádě?', 'v 1. pádě', 'Ptáme se: kdo? co? + přísudek.'),
      card('Druhy podmětu', 'vyjádřený, nevyjádřený, několikanásobný, všeobecný', 'Čteme (my) × Anna a Petr × Říká se.'),
      card('Věta bez podmětu', 'Prší. Je zima. Zdá se mi.', 'Nemáš se na koho zeptat kdo? co?'),
      card('Druhy přísudku', 'slovesný (jednoduchý, složený tvar, složený přísudek) × jmenný se sponou', 'čte × budu číst × chci jít × je věrný.'),
      card('Složený přísudek', 'určité sloveso + infinitiv: chci jít, musí odejít, začal číst', 'Piš obě části.'),
      card('Jmenný přísudek se sponou', 'být + jméno: je věrný, byl lékař, stal se kapitánem', 'Piš sponu i jméno.'),
      card('Je „Petře“ podmět?', 'Ne, je to oslovení (5. pád)', 'Podmět je (ty).'),
      card('Myslí mu bloudilo slovo – podmět?', 'slovo', 'Myslí = 7. pád od mysl.'),
      card('Zapomnětlivost a roztržitost způsobily potíže – podmět?', 'zapomnětlivost a roztržitost (několikanásobný)', 'Dva podměty spojené spojkou a.'),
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
      step('Přívlastek', 'Přívlastek', [
        p('<b>Přívlastek</b> rozvíjí <b>podstatné jméno</b> a odpovídá na otázky <b>jaký? který? čí? kolikátý?</b>.'),
        box('Druhy přívlastku', [
          '<b>shodný:</b> shoduje se s jménem v pádě, čísle a rodě: <i><b>červené</b> auto, <b>starý</b> hrad, <b>nová</b> kniha</i>',
          '<b>neshodný:</b> je v jiném tvaru než jméno: <i>dům <b>na kopci</b>, kniha <b>o lese</b>, pohár <b>vína</b></i>. Pozor: <i>Petrova sestra</i> má shodný přívlastek (Petrova).',
          '<b>postupně rozvíjející:</b> přívlastek rozvíjí další přívlastek: <i>starý dřevěný dům</i> (bez čárky)',
          '<b>několikanásobný:</b> přívlastky stejné úrovně spojené čárkou: <i>starý, dřevěný, zchátralý dům</i>',
        ]),
        box('Přístavek (volný přívlastek)', [
          '<i>Karel IV., <b>český král</b>, založil univerzitu.</i> (podstatné jméno, vymezuje podstatné jméno, ohraničeno čárkami)',
          '<i>Praha, <b>hlavní město</b>, leží na Vltavě.</i>',
        ]),
        trap('<b>Starý dřevěný dům</b>: přívlastky jsou <b>postupně rozvíjející</b> (starý rozvíjí dřevěný dům), proto <b>bez čárky</b>. <b>Starý, dřevěný, zchátralý dům</b> jsou přívlastky <b>několikanásobné</b>, proto jsou čárky.'),
      ], [
        ex('přívlastek', 'Najdi přívlastek: „Dům na kopci je starý.“', [['Který dům?', '<b>na kopci</b> (neshodný)']], 'na kopci (neshodný přívlastek)'),
      ]),
      step('Příslovečné určení a doplněk', 'Příslovečné určení a doplněk', [
        p('<b>Příslovečné určení</b> rozvíjí <b>sloveso</b> (nebo přídavné jméno či příslovce). Říká, <b>kde, kdy, jak, proč</b> se něco děje.'),
        box('Druhy příslovečného určení', [
          '<b>místa:</b> kde? kam? odkud? — <i>Dům stojí <b>na kopci</b>. Šel <b>domů</b>.</i>',
          '<b>času:</b> kdy? jak dlouho? — <i><b>Včera</b> pršelo. Čekal <b>hodinu</b>.</i>',
          '<b>způsobu:</b> jak? — <i>Mluví <b>potichu</b>. Jedeme <b>autobusem</b>.</i>',
          '<b>příčiny:</b> proč? — <i><b>Kvůli dešti</b> jsme zůstali doma.</i>',
          '<b>účelu:</b> za jakým účelem? — <i>Jede <b>na výlet</b>. Přišel <b>pomoci</b>.</i>',
          '<b>podmínky:</b> za jaké podmínky? — <i><b>Při dobrém počasí</b> půjdeme ven.</i>',
          '<b>přípustky:</b> přes jakou překážku? — <i><b>Přes déšť</b> šli ven.</i>',
          '<b>míry:</b> kolik? nakolik? — <i><b>Velmi</b> se bál.</i>',
        ]),
        sub('Doplněk'),
        p('<b>Doplněk</b> se vztahuje zároveň k <b>přísudku</b> i ke jménu (podmětu nebo předmětu): <i>Přišel <b>unavený</b>.</i> (Přišel jak? A jaký byl?) <i>Viděl ji <b>spokojenou</b>.</i> Obvykle má podobu přídavného jména.'),
        trap('<b>Příslovečné určení × předmět:</b> <i>Bojí se <b>tmy</b></i> (koho? čeho? → předmět), ale <i>Zůstal <b>doma</b></i> (kde? → příslovečné určení místa). Zeptej se pádovou otázkou i otázkou kde? kdy? jak?.'),
        trap('<b>Velmi, hodně, málo, příliš</b> jsou příslovečná určení <b>míry</b>. <b>Dnes, včera, brzy</b> jsou příslovečná určení času. <b>Tady, tam, nahoře</b> místa. Cermat se v testu ptal: <i>vypiš příslovečné určení místa</i> – pozor, ať ho nezaměníš za času.'),
      ], [
        ex('příslovečné určení', 'Urči druh: „Kvůli dešti jsme zůstali doma.“ (kvůli dešti)', [['Proč jsme zůstali?', 'Kvůli dešti = příčina.']], 'příslovečné určení příčiny'),
        ex('doplněk', 'Najdi doplněk: „Přišel domů unavený.“', [['Přišel jaký?', '<b>unavený</b>']], 'unavený'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: rozvíjející větné členy', [
        traps('Pozor, chyták (větné členy)', [
          ['Předmět × příslovečné určení', 'Předmět = pádová otázka (koho? čeho? komu?), příslovečné určení = kde? kdy? jak? proč?.'],
          ['Příslovečné určení místa × času', '<i>Za týden odjedeme.</i> (času), <i>Za domem stojí strom.</i> (místa). Stejná předložka, jiný význam.'],
          ['Přívlastek × příslovečné určení', '<i>Dům u řeky</i> (přívlastek, jaký dům?) × <i>Bydlí u řeky</i> (příslovečné určení, kde bydlí?).'],
          ['Shodný × neshodný přívlastek', '<b>Červené</b> auto = shodný. <b>Auto bratra</b> = neshodný (v jiném pádě). <b>Petrova sestra</b> je shodný (Petrova).'],
          ['Postupně rozvíjející přívlastek', '<i>Starý dřevěný dům</i> (bez čárky) × <i>starý, dřevěný dům</i> (několikanásobný, s čárkou).'],
          ['Přístavek', 'Podstatné jméno, které se vztahuje k jinému jménu a stojí mezi čárkami: <i>Brno, město pod Špilberkem, má univerzitu.</i>'],
          ['Doplněk', 'Vztahuje se k přísudku <b>a</b> ke jménu: <i>Přišel unavený.</i> Nezaměň s přívlastkem.'],
          ['Vypiš příslovečná určení', 'Najdi je ve větě <b>všechna</b> a nezapomeň na krátká slova (<i>dnes, velmi, tam</i>).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Slovo „koláč“ ve větě „Babička upekla koláč.“ je:', ['předmět', 'podmět', 'přívlastek', 'příslovečné určení'], 'předmět', L('Upekla koho? co? → koláč.', 'Je to předmět.')),
      mc('Slovo „dnes“ ve větě „Dnes jsme se vrátili z hor.“ je příslovečné určení:', ['času', 'místa', 'způsobu', 'příčiny'], 'času', L('Odpovídá na otázku kdy?', 'Je to čas.')),
      mc('Najdi přívlastek: „Červené auto stojí před domem.“', ['červené', 'auto', 'stojí', 'před domem'], 'červené', L('Jaké auto? červené.', 'Je to shodný přívlastek.')),
      mc('Slovo „na kopci“ ve větě „Dům na kopci je starý.“ je:', ['neshodný přívlastek', 'shodný přívlastek', 'předmět', 'doplněk'], 'neshodný přívlastek', L('Jaký dům? na kopci.', 'Není shodný, protože je v jiném tvaru než jméno.')),
      mc('Slovo „tmy“ ve větě „Dítě se bojí tmy.“ je:', ['předmět', 'podmět', 'přívlastek', 'příslovečné určení místa'], 'předmět', L('Bojí se koho? čeho? → tmy.', 'Je to předmět ve 2. pádě.')),
      mc('„Kvůli dešti jsme zůstali doma.“ Spojení „kvůli dešti“ je příslovečné určení:', ['příčiny', 'místa', 'času', 'způsobu'], 'příčiny', L('Proč jsme zůstali? Kvůli dešti.', 'Je to příčina.')),
      mc('Najdi doplněk: „Přišel domů unavený.“', ['unavený', 'domů', 'přišel'], 'unavený', L('Přišel jaký?', 'Doplněk se vztahuje k přísudku i k podmětu.')),
      mc('Najdi přístavek: „Karel IV., český král, založil univerzitu.“', ['český král', 'Karel IV.', 'univerzitu', 'založil'], 'český král', L('Je to podstatné jméno mezi čárkami.', 'Vysvětluje podmět Karel IV.')),
    ],
    cards: [
      card('Předmět', 'Pádová otázka (koho? čeho? komu? …); závisí na slovese', 'Bojí se tmy. Pomáhá sestře. Čte knihu.'),
      card('Přívlastek', 'Rozvíjí podstatné jméno: jaký? který? čí?', 'červené auto, dům na kopci.'),
      card('Shodný × neshodný přívlastek', 'shodný se shoduje v pádě, čísle a rodě; neshodný ne', 'nové auto × auto bratra.'),
      card('Přístavek', 'Podstatné jméno mezi čárkami vysvětlující jiné jméno', 'Karel IV., český král, …'),
      card('Příslovečné určení', 'Rozvíjí sloveso: kde? kdy? jak? proč?', 'místa, času, způsobu, příčiny, účelu, podmínky, přípustky, míry.'),
      card('Doplněk', 'Vztahuje se k přísudku i ke jménu', 'Přišel unavený.'),
      card('Předmět × příslovečné určení', 'Předmět: pádová otázka. Příslovečné určení: kde, kdy, jak, proč', 'Bojí se tmy (předmět), zůstal doma (př. určení).'),
      card('Postupně rozvíjející přívlastek', 'starý dřevěný dům (bez čárky)', 'Přívlastek rozvíjí přívlastek.'),
      card('Několikanásobný přívlastek', 'starý, dřevěný, zchátralý dům (čárky)', 'Rovnocenné přívlastky.'),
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
        trap('<b>Chtěl jsem jít domů</b> = jedna věta (chtěl jsem jít = složený přísudek). <b>Budu číst, až skončím</b> = dvě věty (budu číst × skončím). <b>Prší a je zima</b> = dvě věty.'),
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
        trap('<b>Jak</b> bývá spojka (<i>Vím, jak to funguje</i>) i příslovce (<i>Jak se máš?</i>). <b>Když</b> bývá časová (<i>Když přišel, šla jsem pryč</i>) i podmínková (<i>Když se učíš, uspěješ</i>). <b>Aby</b> je účelové (<i>Přišel, aby pomohl</i>), ale i podmětové a předmětové (<i>Chci, aby ses vrátil</i>).'),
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
        trap('<b>Vložená věta</b> stojí uvnitř jiné věty a je <b>ohraničena dvěma čárkami</b>: <i>Soused, který bydlí vedle, nám pomohl.</i> Hlavní věta je rozdělena: <i>Soused nám pomohl.</i>'),
      ], []),
      step('Chytáky z Cermatu', 'Chytáky z testů: věta jednoduchá a souvětí', [
        traps('Pozor, chyták (souvětí)', [
          ['Infinitiv', 'Infinitiv není určité sloveso: <i>Musí odejít.</i> = jedna věta.'],
          ['Složený tvar', '<b>budu číst</b>, <b>byl bych přišel</b>, <b>je napsán</b> jsou vždy jedno sloveso.'],
          ['Slovo „být“', '<b>Je zima</b> a <b>byl kapitán</b>: sloveso být se počítá jako přísudek.'],
          ['Počet vět', 'Spočítej přísudky, ne čárky: <i>Přišel jsem domů a ulehl</i> = dvě věty bez čárky.'],
          ['Vložená věta', 'Najdi obě čárky: <i>Muž, který stál u dveří, odešel.</i>'],
          ['Souvětí ve vložené větě', 'Vedlejší věta může mít další vedlejší větu: <i>Řekl, že přijde, až skončí práci.</i>'],
          ['Souvětí × věta jednoduchá s několikanásobným členem', '<i>Anna a Petr přišli.</i> = jedna věta (jeden přísudek).'],
          ['Spojovací výraz', 'Zkus větu rozdělit na dvě a podívat se, co ji spojovalo: že, když, ale, který…'],
        ]),
      ], []),
    ],
    bank: [
      mc('Kolik vět má souvětí „Když zazvonilo, žáci vyšli ven a šli domů.“?', ['tři', 'dvě', 'čtyři', 'jedna'], 'tři', L('Přísudky: zazvonilo, vyšli, šli.', 'Jsou tři věty.')),
      mc('Která z následujících vět je jednoduchá?', ['Babička pozvala vnoučata na oběd.', 'Babička řekla, že přijdou.', 'Když přišel, usmál se.', 'Přišla, ale odešla.'], 'Babička pozvala vnoučata na oběd.', L('Má jen jeden přísudek.', 'Je to věta jednoduchá.')),
      mc('Kolik vět má věta „Chtěl jsem jít domů.“?', ['jednu', 'dvě', 'tři', 'čtyři'], 'jednu', L('Chtěl jsem jít je složený přísudek.', 'Je to věta jednoduchá.')),
      mc('Které slovo uvozuje vedlejší větu: „Vím, že přijdeš.“', ['že', 'Vím', 'přijdeš'], 'že', L('Je to podřadicí spojka.', 'Spojka že uvozuje vedlejší větu.')),
      mc('Kolik vět má souvětí „Budu číst, až skončím.“?', ['dvě', 'jednu', 'tři', 'čtyři'], 'dvě', L('Přísudky: budu číst, skončím.', 'Jsou dvě věty.')),
      mc('Která z následujících vět je souvětí?', ['Slunce svítilo a ptáci zpívali.', 'Slunce svítilo na pole.', 'Svítí slunce.', 'Zítra bude pršet.'], 'Slunce svítilo a ptáci zpívali.', L('Dva přísudky: svítilo, zpívali.', 'Je to souvětí.')),
      mc('Jak zjistíš počet vět v souvětí?', ['podle počtu určitých slovesných tvarů', 'podle počtu čárek', 'podle počtu spojek', 'podle počtu podstatných jmen'], 'podle počtu určitých slovesných tvarů', L('Každá věta má vlastní přísudek.', 'Čárky ani spojky nejsou spolehlivé.')),
      mc('Kolik vět má souvětí „Prší a je zima.“?', ['dvě', 'jednu', 'tři', 'čtyři'], 'dvě', L('Přísudky: prší, je.', 'Jsou dvě věty.')),
    ],
    cards: [
      card('Věta jednoduchá × souvětí', 'jednoduchá: jeden přísudek; souvětí: dva a víc', 'Počet vět = počet určitých slovesných tvarů.'),
      card('Je infinitiv samostatná věta?', 'Ne', 'Chci jít domů = jedna věta.'),
      card('Složený slovesný tvar', 'je jeden přísudek: budu psát, byl bych přišel', 'Nepočítej dvakrát.'),
      card('Hlavní × vedlejší věta', 'Hlavní stojí sama, vedlejší závisí na jiné větě', 'Vím, že přijdeš.'),
      card('Spojky souřadicí', 'a, i, ani, ale, nebo, či, však, proto, tedy, neboť', 'Spojují věty rovnocenné.'),
      card('Spojky podřadicí', 'že, aby, protože, když, až, jestli, kdyby, ačkoli, než', 'Uvozují vedlejší větu.'),
      card('Vložená věta', 'Vedlejší věta uvnitř jiné věty, ohraničená dvěma čárkami', 'Muž, který stál u dveří, odešel.'),
      card('Může vedlejší věta mít vedlejší větu?', 'Ano', 'Řekl, že přijde, až skončí práci.'),
    ],
  },
];
