import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M3B: CzLesson[] = [
  // ───────────────────────── 3.4 ─────────────────────────
  {
    id: '3.4', name: 'Druhy vedlejších vět',
    steps: [
      step('Co je vedlejší věta', 'Vedlejší věta zastupuje větný člen', [
        p('Vedlejší věta se ptá stejnou otázkou jako <b>větný člen</b>, který zastupuje. Podle toho ji pojmenujeme. Jde o jednu z nejčastějších úloh Cermatu: <b>přiřaď k souvětí druh vedlejší věty</b>.'),
        box('Vedlejší věty a jejich otázky', [
          '<b>podmětná:</b> kdo? co? — <i>Je jasné, <b>že neuspěje</b>.</i>',
          '<b>předmětná:</b> koho? čeho? komu? co? — <i>Slyšel jsem, <b>že přijde</b>.</i>',
          '<b>přívlastková:</b> jaký? který? — <i>Kniha, <b>kterou čtu</b>, je dobrá.</i>',
          '<b>doplňková:</b> jaký? jak? — <i>Viděl jsem ho, <b>jak běží</b>.</i>',
        ]),
        box('Příslovečné vedlejší věty', [
          '<b>místní:</b> kde? kam? — <i>Šel tam, <b>kde stál dům</b>.</i>',
          '<b>časová:</b> kdy? jak dlouho? — <i><b>Až skončí škola</b>, půjdeme domů.</i>',
          '<b>způsobová:</b> jak? — <i>Mluvil, <b>jako by spěchal</b>.</i>',
          '<b>příčinná:</b> proč? — <i>Zůstali jsme doma, <b>protože pršelo</b>.</i>',
          '<b>účelová:</b> proč? za jakým účelem? — <i>Přišel jsem, <b>abych ti pomohl</b>.</i>',
          '<b>podmínková:</b> za jaké podmínky? — <i><b>Kdyby pršelo</b>, zůstaneme doma.</i>',
          '<b>přípustková:</b> přes jakou překážku? — <i><b>Ačkoli pršelo</b>, šli jsme ven.</i>',
          '<b>důsledková:</b> s jakým důsledkem? — <i>Pršelo tak silně, <b>že jsme zůstali doma</b>.</i>',
        ]),
        mem(L('1. Vedlejší větu <b>nahraď</b> větným členem a zeptej se na ni.', '2. Rozhodni podle <b>významu</b>, ne jen podle spojky.', '3. Spojky pomáhají: <b>protože</b> = příčina, <b>aby</b> = účel, <b>kdyby, jestliže</b> = podmínka, <b>ačkoli</b> = přípustka, <b>takže</b> = důsledek.')),
      ], [
        ex('vedlejší věta', 'Urči druh vedlejší věty: „Přišel jsem, abych ti pomohl.“', [['Proč jsem přišel?', 'Aby pomohl = účel.']], 'účelová'),
        ex('vedlejší věta', 'Urči druh vedlejší věty: „Kniha, kterou čtu, je dobrá.“', [['Jaká kniha?', 'kterou čtu → přívlastek.']], 'přívlastková'),
      ]),
      step('Spojky', 'Jak podle spojky poznáš druh věty', [
        p('Spojka je dobrá nápověda, ale <b>ne vždy</b> rozhoduje. Některé spojky uvozují víc druhů vedlejších vět.'),
        box('Spojky a nejčastější druhy', [
          '<b>že</b> → předmětná (<i>Vím, že přijdeš</i>), podmětná (<i>Je jasné, že vyhraje</i>)',
          '<b>aby</b> → účelová (<i>Přišel, aby pomohl</i>), předmětná (<i>Chci, aby ses vrátil</i>)',
          '<b>protože, jelikož, neboť</b> → příčinná',
          '<b>když, až, než, jakmile, dokud</b> → časová',
          '<b>když, kdyby, jestliže, pokud</b> → podmínková',
          '<b>ačkoli, přestože, i když</b> → přípustková',
          '<b>takže, že (po tak, tolik)</b> → důsledková',
          '<b>jako by, jako když</b> → způsobová',
          '<b>kde, kam, odkud</b> → místní',
          '<b>který, jenž, jaký</b> → přívlastková',
        ]),
        trap('<b>Když</b> může být časová (<i>Když přišel, usmála se</i>) i podmínková (<i>Když budeš pilný, uspěješ</i>). Rozhodni podle toho, zda se ptáš <b>kdy?</b> (časová) nebo <b>za jaké podmínky?</b> (podmínková).'),
        trap('<b>Aby</b> není vždy účelová: <i>Přál si, <b>aby</b> vyhrál</i> = předmětná (přál si co?). Účelová se ptá <b>proč? za jakým účelem?</b>: <i>Šel domů, aby se najedl.</i>'),
        trap('<b>Že</b> bývá předmětná nebo podmětná; ale v souvětí <i>Pršelo tak silně, <b>že</b> jsme zůstali doma</i> je důsledková (po <i>tak</i>).'),
      ], [
        ex('vedlejší věta', 'Urči druh: „Zůstali jsme doma, protože pršelo.“', [['Proč jsme zůstali?', '<b>protože pršelo</b>']], 'příčinná'),
        ex('vedlejší věta', 'Urči druh: „Až skončí škola, půjdeme na zmrzlinu.“', [['Kdy půjdeme?', 'až skončí škola']], 'časová'),
      ]),
      step('Postup', 'Postup krok za krokem', [
        box('Jak určit druh vedlejší věty', [
          '<b>1.</b> Najdi vedlejší větu (podle spojky).',
          '<b>2.</b> Podívej se, <b>na co se ptá</b>: na sloveso (proč? kdy? kde?) nebo na jméno (jaký? který?).',
          '<b>3.</b> Zkus ji <b>nahradit jedním slovem</b> nebo krátkým spojením.',
          '<b>4.</b> Pojmenuj podle otázky.',
        ]),
        trap('Nezaměň: <b>předmětná</b> věta se ptá <b>koho? co?</b> (<i>Slyšel, že přijde</i>) a <b>příčinná</b> se ptá <b>proč?</b> (<i>Zůstal, protože pršelo</i>). Zkus obě otázky.'),
        sub('Hlavní věta se ptá jinak'),
        p('Nezkoušej ptát hlavní věty. Ptej se jen u vedlejší věty a jen ve vztahu k <b>slovesu</b> nebo <b>jménu</b> v hlavní větě.'),
      ], []),
      step('Chytáky z Cermatu', 'Chytáky z testů: vedlejší věty', [
        traps('Pozor, chyták (vedlejší věty)', [
          ['Účelová × předmětná', 'Po <i>aby</i> záleží na významu: <i>Přišel, aby pomohl</i> (účelová) × <i>Chce, aby pomohl</i> (předmětná).'],
          ['Časová × podmínková', 'Spojka <b>když</b> i <b>až</b> bývá časová, ale <b>když, kdyby</b> bývá podmínková.'],
          ['Příčinná × důsledková', '<b>Protože</b> uvozuje příčinu, <b>takže, že</b> důsledek: <i>Pršelo, takže jsme zůstali doma.</i>'],
          ['Přívlastková × předmětná', '<b>Který</b> je přívlastková (<i>kniha, kterou čtu</i>). <b>Že</b> je předmětná. <b>Co</b> může být obojí.'],
          ['Přípustková', '<b>Ačkoli, přestože, i když</b> = „přes překážku“: <i>Ačkoli pršelo, šli jsme ven.</i>'],
          ['Způsobová', '<b>Jako by, jak, tak … jako</b>: <i>Mluvil, jako by spěchal.</i>'],
          ['Místní', '<b>Kde, kam, odkud</b>: <i>Šel tam, kde stál dům.</i>'],
          ['Vložená věta', 'Vedlejší věta může stát uvnitř jiné věty (dvě čárky).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Urči druh vedlejší věty: „Přišel jsem, abych ti pomohl.“', ['účelová', 'příčinná', 'časová', 'podmínková'], 'účelová', L('Proč jsem přišel? Abych pomohl.', 'Je to účel.')),
      mc('Urči druh vedlejší věty: „Zůstali jsme doma, protože pršelo.“', ['příčinná', 'účelová', 'časová', 'přípustková'], 'příčinná', L('Proč? Protože pršelo.', 'Je to příčina.')),
      mc('Urči druh vedlejší věty: „Kdyby pršelo, zůstaneme doma.“', ['podmínková', 'časová', 'příčinná', 'přípustková'], 'podmínková', L('Za jaké podmínky? Kdyby pršelo.', 'Je to podmínka.')),
      mc('Urči druh vedlejší věty: „Až skončí škola, půjdeme na zmrzlinu.“', ['časová', 'místní', 'způsobová', 'přípustková'], 'časová', L('Kdy? Až skončí škola.', 'Je to čas.')),
      mc('Urči druh vedlejší věty: „Ačkoli pršelo, šli jsme ven.“', ['přípustková', 'příčinná', 'časová', 'podmínková'], 'přípustková', L('Přes jakou překážku? Přes déšť.', 'Je to přípustka.')),
      mc('Urči druh vedlejší věty: „Kniha, kterou jsem četl, byla dlouhá.“', ['přívlastková', 'předmětná', 'podmětná', 'příčinná'], 'přívlastková', L('Jaká kniha?', 'Je to přívlastek.')),
      mc('Urči druh vedlejší věty: „Slyšel jsem, že přijde.“', ['předmětná', 'podmětná', 'přívlastková', 'účelová'], 'předmětná', L('Slyšel jsem co?', 'Je to předmět.')),
      mc('Urči druh vedlejší věty: „Bylo zřejmé, že neuspěje.“', ['podmětná', 'předmětná', 'přívlastková', 'důsledková'], 'podmětná', L('Co bylo zřejmé?', 'Je to podmět.')),
    ],
    cards: [
      card('Podmětná vedlejší věta', 'Ptá se kdo? co? (podmět)', 'Je jasné, že neuspěje.'),
      card('Předmětná vedlejší věta', 'Ptá se na předmět: koho? co? komu?', 'Slyšel jsem, že přijde.'),
      card('Přívlastková vedlejší věta', 'Ptá se jaký? který?; uvozuje ji který, jenž', 'Kniha, kterou čtu, je dobrá.'),
      card('Příčinná', 'proč? protože, jelikož, neboť', 'Zůstali jsme doma, protože pršelo.'),
      card('Účelová', 'za jakým účelem? aby', 'Přišel jsem, abych ti pomohl.'),
      card('Podmínková', 'za jaké podmínky? kdyby, jestliže, pokud', 'Kdyby pršelo, zůstaneme doma.'),
      card('Přípustková', 'přes jakou překážku? ačkoli, přestože', 'Ačkoli pršelo, šli jsme ven.'),
      card('Časová', 'kdy? když, až, než, jakmile', 'Až skončí škola, půjdeme domů.'),
      card('Místní', 'kde? kam? kde, kam, odkud', 'Šel tam, kde stál dům.'),
      card('Způsobová', 'jak? jako by, jako když', 'Mluvil, jako by spěchal.'),
      card('Důsledková', 'takže, že (po tak)', 'Pršelo tak silně, že jsme zůstali doma.'),
    ],
  },

  // ───────────────────────── 3.5 ─────────────────────────
  {
    id: '3.5', name: 'Významové poměry',
    steps: [
      step('Poměry mezi větami', 'Významové poměry mezi hlavními větami', [
        p('Poměr říká, <b>jak spolu dvě věty souvisí významem</b>. Cermat se ptá hlavně na poměr mezi <b>dvěma hlavními větami</b> (souřadné souvětí).'),
        box('Šest poměrů', [
          '<b>slučovací:</b> děje se dějí vedle sebe — a, i, ani, také: <i>Slunce svítilo a ptáci zpívali.</i>',
          '<b>odporovací:</b> druhá věta je v rozporu s první — ale, však, avšak, nýbrž, leč: <i>Chtěl jít ven, ale pršelo.</i>',
          '<b>stupňovací:</b> druhá věta děj zvyšuje — nejen … ale i, dokonce, i: <i>Nejen že se učí, ale i sportuje.</i>',
          '<b>vylučovací:</b> jedna věc vylučuje druhou — nebo, či, buď … buď: <i>Pojedeme vlakem, nebo půjdeme pěšky.</i>',
          '<b>příčinný (důvodový):</b> druhá věta říká důvod první — neboť, vždyť: <i>Zůstal doma, neboť byl nemocný.</i>',
          '<b>důsledkový:</b> druhá věta je důsledek první — proto, a proto, a tak, tedy, takže: <i>Pršelo, proto jsme zůstali doma.</i>',
        ]),
        mem(L('1. <b>Slučovací</b> = a, i, ani.', '2. <b>Odporovací</b> = ale, však, avšak.', '3. <b>Vylučovací</b> = nebo, či, buď.', '4. <b>Důvod</b> = neboť; <b>důsledek</b> = proto, a tak, tedy.')),
        trap('Spojka <b>a</b> není vždy slučovací: <i>Přišel pozdě a tak zmeškal začátek.</i> (<b>a tak</b> = důsledek). <b>Nebo</b> je vždy vylučovací. <b>Ale</b> je odporovací, ale <b>ale i</b> je součást stupňovacího vztahu.'),
      ], [
        ex('poměr', 'Urči poměr: „Chtěl jít ven, ale pršelo.“', [['Spojka ale znamená rozpor.', 'Rozpor = odporovací poměr.']], 'odporovací'),
        ex('poměr', 'Urči poměr: „Zůstal doma, neboť byl nemocný.“', [['Neboť uvádí důvod.', '']], 'příčinný (důvodový)'),
      ]),
      step('Poměr v souvětí', 'Jak poměr určit', [
        box('Postup', [
          '<b>1.</b> Rozděl souvětí na věty.',
          '<b>2.</b> Podívej se na <b>spojku</b> mezi hlavními větami.',
          '<b>3.</b> Zkus spojku vyměnit: <i>a → i, ale → však, proto → a tak</i>. Význam se nesmí změnit.',
          '<b>4.</b> Pojmenuj poměr.',
        ]),
        trap('Cermat vybírá spojky, které <b>spojují důsledek</b> a vypadají jako slučovací: <i>Přišel pozdě <b>a tak</b> zmeškal začátek.</i> Slovní spojení <b>a proto, a tak, a tedy</b> značí důsledek. Mezi nimi stojí čárka (<i>pozdě, a proto…</i>).'),
        sub('Slova, která pomáhají'),
        p('<b>Totiž, vždyť, neboť</b> uvádějí důvod. <b>Proto, tedy, tudíž</b> uvádějí důsledek. <b>Dokonce, ba i</b> uvádějí stupňování.'),
      ], [
        ex('poměr', 'Urči poměr: „Přišel pozdě, a proto zmeškal začátek.“', [['Zmeškal kvůli tomu, že přišel pozdě.', 'Je to důsledek.']], 'důsledkový'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: významové poměry', [
        traps('Pozor, chyták (poměry)', [
          ['a tak, a proto', 'Slučovací by to nebylo. Je to <b>důsledek</b>.'],
          ['a × i × ani', 'Slučovací. Pozor na <b>ani … ani</b> (slučovací se záporem).'],
          ['ale × však × avšak', 'Všechno odporovací. Nezaměňuj s <b>ale i</b> (stupňování).'],
          ['nejen … ale i', 'Stupňovací, ne odporovací.'],
          ['nebo, či, buď … buď', 'Vylučovací.'],
          ['neboť, vždyť, totiž', 'Příčinný (důvodový). Pozor: <b>tedy, proto</b> jsou důsledek, ne příčina.'],
          ['proto, takže, tedy, a tak', 'Důsledkový. Jejich pořadí: příčina první, důsledek druhý.'],
          ['Souvětí podřadné', 'Poměry se tradičně určují jen u věty hlavní. Ve vedlejších větách určujeme <b>druh vedlejší věty</b>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Urči poměr: „Slunce svítilo a ptáci zpívali.“', ['slučovací', 'odporovací', 'vylučovací', 'důsledkový'], 'slučovací', L('Spojka a spojuje stejně důležité děje.', 'Je to slučovací poměr.')),
      mc('Urči poměr: „Chtěl jít ven, ale pršelo.“', ['odporovací', 'slučovací', 'stupňovací', 'vylučovací'], 'odporovací', L('Spojka ale značí rozpor.', 'Je to odporovací poměr.')),
      mc('Urči poměr: „Pojedeme vlakem, nebo půjdeme pěšky.“', ['vylučovací', 'slučovací', 'odporovací', 'důsledkový'], 'vylučovací', L('Jedna možnost vylučuje druhou.', 'Je to vylučovací poměr.')),
      mc('Urči poměr: „Pršelo, proto jsme zůstali doma.“', ['důsledkový', 'příčinný', 'slučovací', 'odporovací'], 'důsledkový', L('Důsledek: zůstali jsme doma.', 'Je to důsledkový poměr.')),
      mc('Urči poměr: „Nejen že se učí, ale i sportuje.“', ['stupňovací', 'slučovací', 'odporovací', 'vylučovací'], 'stupňovací', L('Druhý děj přidává víc.', 'Je to stupňovací poměr.')),
      mc('Urči poměr: „Zůstal doma, neboť byl nemocný.“', ['příčinný', 'důsledkový', 'slučovací', 'odporovací'], 'příčinný', L('Neboť uvádí důvod.', 'Je to příčinný poměr.')),
      mc('Která spojka vyjadřuje odporovací poměr?', ['ale', 'a', 'nebo', 'proto'], 'ale', L('Odporovací: ale, však, avšak.', 'Správně: <b>ale</b>.')),
      mc('Urči poměr: „Přišel pozdě, a tak zmeškal začátek.“', ['důsledkový', 'slučovací', 'příčinný', 'vylučovací'], 'důsledkový', L('A tak = důsledek.', 'Zmeškal, protože přišel pozdě.')),
    ],
    cards: [
      card('Slučovací poměr', 'a, i, ani, také', 'Slunce svítilo a ptáci zpívali.'),
      card('Odporovací poměr', 'ale, však, avšak, nýbrž, leč', 'Chtěl jít ven, ale pršelo.'),
      card('Stupňovací poměr', 'nejen … ale i, dokonce', 'Nejen že se učí, ale i sportuje.'),
      card('Vylučovací poměr', 'nebo, či, buď … buď', 'Pojedeme vlakem, nebo půjdeme pěšky.'),
      card('Příčinný (důvodový) poměr', 'neboť, vždyť, totiž', 'Zůstal doma, neboť byl nemocný.'),
      card('Důsledkový poměr', 'proto, a proto, a tak, tedy, takže', 'Pršelo, proto jsme zůstali doma.'),
      card('Je „a tak“ slučovací?', 'Ne, důsledkový', 'Přišel pozdě a tak zmeškal začátek.'),
      card('Jak poznáš poměr?', 'Podívej se na spojku a zkus ji vyměnit', 'Význam se nesmí změnit.'),
    ],
  },

  // ───────────────────────── 3.6 ─────────────────────────
  {
    id: '3.6', name: 'Interpunkce a stavba věty',
    steps: [
      step('Čárka mezi větami', 'Čárka mezi větami', [
        p('Čárka stojí <b>mezi větami</b> v souvětí a <b>mezi členy</b> ve větě. V testech Cermatu se ptají: <i>ve kterém větném celku není správně zapsána interpunkce?</i>'),
        box('Čárka mezi větami – pravidla', [
          '<b>mezi hlavní a vedlejší větou</b>: <i>Vím<b>,</b> že přijdeš.</i> <i>Přišel jsem<b>,</b> abych ti pomohl.</i>',
          '<b>před spojkami ale, však, avšak, nýbrž, neboť, proto, a proto, a tak</b>: <i>Chtěl jít<b>,</b> ale pršelo.</i> <i>Přišel pozdě<b>,</b> a proto zmeškal začátek.</i>',
          '<b>mezi větami bez spojky</b>: <i>Přišel<b>,</b> viděl<b>,</b> zvítězil.</i>',
        ]),
        box('Čárka se NEPÍŠE', [
          '<b>před a, i, ani, nebo, či</b> mezi větami <b>stejného druhu</b>: <i>Slunce svítilo a ptáci zpívali.</i>',
          '<b>mezi podmětem a přísudkem</b>: <i>Soused přišel.</i>',
          '<b>za úvodním příslovečným určením</b>: <i>Po ukončení studia nastoupil do firmy.</i>',
        ]),
        trap('<b>Čárka před „a proto“ ano</b> (<i>pozdě, a proto</i>), <b>čárka před „a“ spojujícím dvě stejné věty ne</b> (<i>Slunce svítilo a ptáci zpívali</i>). Ale: spojuje-li <b>a</b> dvě stejné vedlejší věty, čárka také ne: <i>Řekl, že přijde a že pomůže.</i>'),
      ], [
        ex('interpunkce', 'Doplň čárky: „Vím že přijdeš ale nevím kdy.“', [['Hlavní + vedlejší: čárka před že.', 'Vím<b>,</b> že přijdeš'], ['Odporovací ale: čárka před ale.', '<b>,</b> ale nevím<b>,</b> kdy']], 'Vím, že přijdeš, ale nevím, kdy.'),
      ]),
      step('Vložená věta a vsuvky', 'Vložená věta, přístavek, oslovení', [
        p('Některé věty a výrazy se vkládají doprostřed jiné věty. Pak je ohraničují <b>dvě čárky</b> (nebo pomlčky či závorky).'),
        box('Dvě čárky', [
          '<b>vložená věta:</b> <i>Soused<b>,</b> který bydlí vedle<b>,</b> nám pomohl.</i>',
          '<b>přístavek:</b> <i>Karel IV.<b>,</b> český král<b>,</b> založil univerzitu.</i>',
          '<b>oslovení:</b> <i>Petře<b>,</b> pojď sem!</i> <i>Pojď sem<b>,</b> Petře<b>,</b> prosím.</i>',
          '<b>vsuvka:</b> <i>Bylo<b>,</b> myslím<b>,</b> deset hodin.</i>',
          '<b>citoslovce:</b> <i>Ach<b>,</b> to je krása!</i>',
        ]),
        trap('<b>Chybí druhá čárka</b> u vložené věty: <i>Muž, který stál u dveří odešel.</i> Správně: <i>Muž<b>,</b> který stál u dveří<b>,</b> odešel.</i> To je nejčastější chyba v testech.'),
        trap('Za <b>úvodním příslovečným určením</b> čárka není: <i>Po ukončení studia<b>,</b> nastoupil do firmy.</i> je špatně. A <i>Po ukončení studia nastoupil do firmy.</i> je správně.'),
      ], [
        ex('interpunkce', 'Doplň čárky: „Karel který bydlí vedle chodí do školy.“', [['Vložená věta: dvě čárky.', 'Karel<b>,</b> který bydlí vedle<b>,</b> chodí do školy.']], 'Karel, který bydlí vedle, chodí do školy.'),
      ]),
      step('Další pravidla', 'Čárka ve větě jednoduché a zvláštní případy', [
        box('Čárka ve větě jednoduché', [
          '<b>výčet:</b> <i>koupil chleba<b>,</b> mléko<b>,</b> máslo a sýr</i> (před posledním členem a čárka není)',
          '<b>několikanásobný přívlastek:</b> <i>starý<b>,</b> dřevěný<b>,</b> zchátralý dům</i>',
          '<b>přívlastek postupně rozvíjející:</b> <i>starý dřevěný dům</i> (bez čárky)',
          '<b>jednak … jednak:</b> <i>Jednak nemám čas<b>,</b> jednak nemám chuť.</i>',
          '<b>ne-li:</b> <i>pět<b>,</b> ne-li šest hodin</i>',
        ]),
        box('Slova než, jako, jak', [
          '<b>než</b> s větou: <i>Je vyšší<b>,</b> než jsem čekal.</i>',
          '<b>než</b> bez věty: <i>Je vyšší než já.</i> (bez čárky)',
          '<b>jako by</b>: <i>Chová se<b>,</b> jako by mu to patřilo.</i>',
          '<b>jako</b> bez věty: <i>Je silný jako lev.</i> (bez čárky)',
        ]),
        trap('Před <b>než</b> a <b>jako</b> je čárka jen tehdy, když následuje <b>celá věta</b> (s přísudkem). <i>Je starší než já.</i> (čárka není) × <i>Je starší<b>,</b> než jsem myslel.</i> (čárka je)'),
        sub('Přímá řeč'),
        p('V přímé řeči se uvozovací věta od řeči odděluje: <i>Petr řekl<b>:</b> „Přijdu zítra.“</i> a <i>„Přijdu zítra<b>,</b>“ řekl Petr.</i> (čárka se dává uvnitř uvozovek při předcházející přímé řeči).'),
      ], [
        ex('interpunkce', 'Která věta má čárky správně: „Je starší než já.“ nebo „Je starší, než já.“?', [['Za než následuje jen osobní zájmeno, žádná věta.', 'Čárka tu není.']], 'Je starší než já.'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: interpunkce a stavba věty', [
        traps('Pozor, chyták (interpunkce)', [
          ['Chybějící druhá čárka', 'U vložené věty, přístavku a oslovení dávej vždy <b>dvě</b> čárky (nebo žádnou, pokud je to na začátku či na konci věty).'],
          ['A proto, a tak', 'Čárka před <b>a proto</b>, <b>a tak</b> ano. Před obyčejným <b>a</b> mezi stejnými větami ne.'],
          ['Úvodní příslovečné určení', '<i>Po ukončení studia nastoupil</i> – čárka není. Cermat to zkouší: vidíš čárku a myslíš, že je tam správně.'],
          ['Než s větou × než bez věty', '<i>Je lepší, než jsem čekal.</i> × <i>Je lepší než včera.</i>'],
          ['Jednak … jednak', 'Čárka před druhým <b>jednak</b>.'],
          ['Ne-li', 'Čárka před <b>ne-li</b>: <i>pět, ne-li šest hodin</i>.'],
          ['Přívlastek postupně rozvíjející', '<i>Starý dřevěný dům</i> – bez čárky. Zeptej se: rozvíjí první přívlastek druhý?'],
          ['Čárka před že, aby, protože', 'Vždy čárka před podřadicí spojkou, i na začátku vedlejší věty (<i>Když přišel, usmála se.</i>).'],
          ['Čárka před „a“ u dvou vedlejších vět', '<i>Řekl, že přijde a že pomůže.</i> – před druhým že čárka není.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta je zapsána s čárkami správně?', ['Řekl, že přijde.', 'Řekl že přijde.', 'Řekl, že, přijde.', 'Řekl že, přijde.'], 'Řekl, že přijde.', L('Čárka před podřadicí spojkou že.', 'Správně: <b>Řekl, že přijde.</b>')),
      mc('Ve které větě je čárka zapsána správně?', ['Přišel jsem, protože jsem chtěl.', 'Přišel, jsem protože jsem chtěl.', 'Přišel jsem protože, jsem chtěl.', 'Přišel jsem protože jsem, chtěl.'], 'Přišel jsem, protože jsem chtěl.', L('Čárka stojí před spojkou protože.', 'Správně: <b>Přišel jsem, protože jsem chtěl.</b>')),
      mc('Kolik čárek je ve větě „Karel který bydlí vedle chodí do školy.“?', ['dvě', 'jedna', 'žádná', 'tři'], 'dvě', L('Vložená věta má dvě čárky.', 'Správně: <b>Karel, který bydlí vedle, chodí do školy.</b>')),
      mc('Která věta má čárky správně?', ['Po ukončení studia nastoupil do firmy.', 'Po ukončení studia, nastoupil do firmy.', 'Po ukončení, studia nastoupil do firmy.', 'Po, ukončení studia nastoupil do firmy.'], 'Po ukončení studia nastoupil do firmy.', L('Za úvodním příslovečným určením čárka není.', 'Správně: bez čárky.')),
      mc('Která věta je zapsána správně?', ['Chtěl jít ven, ale pršelo.', 'Chtěl jít ven ale pršelo.', 'Chtěl, jít ven ale pršelo.', 'Chtěl jít, ven ale pršelo.'], 'Chtěl jít ven, ale pršelo.', L('Čárka před ale.', 'Správně: <b>Chtěl jít ven, ale pršelo.</b>')),
      mc('Ve které větě je čárka před „a“ zapsána správně?', ['Přišel pozdě, a proto zmeškal začátek.', 'Slunce svítilo, a ptáci zpívali.', 'Koupil chléb, a mléko.', 'Pes štěká, a kočka mňouká.'], 'Přišel pozdě, a proto zmeškal začátek.', L('Před <b>a proto</b> čárka ano.', 'Před obyčejným <b>a</b> mezi stejnými větami ne.')),
      mc('Která věta je zapsána správně?', ['Petře, pojď sem!', 'Petře pojď sem!', 'Petře pojď, sem!', 'Petře, pojď, sem!'], 'Petře, pojď sem!', L('Oslovení se odděluje čárkou.', 'Správně: <b>Petře, pojď sem!</b>')),
      mc('Která věta je zapsána správně?', ['Je vyšší, než jsem čekal.', 'Je vyšší než jsem čekal.', 'Je, vyšší než jsem čekal.', 'Je vyšší než, jsem čekal.'], 'Je vyšší, než jsem čekal.', L('Za než následuje celá věta (jsem čekal).', 'Čárka před než ano.')),
    ],
    cards: [
      card('Čárka mezi hlavní a vedlejší větou', 'Vždy', 'Vím, že přijdeš.'),
      card('Čárka před ale, však, avšak, nýbrž, neboť, proto', 'Ano', 'Chtěl jít ven, ale pršelo.'),
      card('Čárka před a proto, a tak', 'Ano', 'Přišel pozdě, a proto zmeškal začátek.'),
      card('Čárka před „a“, „i“, „nebo“ mezi stejnými větami', 'Ne', 'Slunce svítilo a ptáci zpívali.'),
      card('Vložená věta, přístavek, oslovení', 'Dvě čárky', 'Muž, který stál u dveří, odešel.'),
      card('Čárka za úvodním příslovečným určením?', 'Ne', 'Po ukončení studia nastoupil do firmy.'),
      card('Čárka před „než“', 'Jen když následuje věta', 'Je vyšší, než jsem čekal. × Je vyšší než já.'),
      card('Jednak … jednak, ne-li', 'Čárka před druhou částí', 'Jednak nemám čas, jednak nemám chuť. Pět, ne-li šest hodin.'),
      card('Starý dřevěný dům – čárka?', 'Ne, přívlastek postupně rozvíjející', 'Starý, dřevěný, zchátralý dům (několikanásobný).'),
      card('Výčet', 'Čárka mezi členy, před a ne', 'Koupil chleba, mléko, máslo a sýr.'),
    ],
  },
];
