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
          '<b>podmětná:</b> kdo? co? — <i>Je jasné, <b>že neuspěje</b>.</i> <i><b>Kdo se bojí</b>, nesmí do lesa.</i>',
          '<b>předmětná:</b> koho? čeho? komu? co? — <i>Slyšel jsem, <b>že přijde</b>.</i>',
          '<b>přívlastková:</b> jaký? který? — <i>Kniha, <b>kterou čtu</b>, je dobrá.</i>',
        ]),
        box('Příslovečné vedlejší věty', [
          '<b>místní:</b> kde? kam? — <i>Šel tam, <b>kde stál dům</b>.</i>',
          '<b>časová:</b> kdy? jak dlouho? — <i><b>Až skončí škola</b>, půjdeme domů.</i>',
          '<b>způsobová:</b> jak? — <i>Mluvil, <b>jako by spěchal</b>.</i>',
          '<b>příčinná:</b> proč? — <i>Zůstali jsme doma, <b>protože pršelo</b>.</i>',
          '<b>účelová:</b> proč? za jakým účelem? — <i>Přišel jsem, <b>abych ti pomohl</b>.</i>',
          '<b>podmínková:</b> za jaké podmínky? — <i><b>Kdyby pršelo</b>, zůstali bychom doma.</i> <i><b>Jestli bude pršet</b>, zůstaneme doma.</i>',
          '<b>přípustková</b> (méně častá): přes jakou překážku? — <i><b>Ačkoli pršelo</b>, šli jsme ven.</i>',
          '<b>důsledková</b> (méně častá): s jakým důsledkem? — <i>Pršelo tak silně, <b>že jsme zůstali doma</b>.</i>',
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
        p('Otázku klademe <b>z hlavní věty</b> na vedlejší: <i>Zůstali jsme doma</i> → <b>proč?</b> → <i>protože pršelo</i>. Když se ptáš na sloveso hlavní věty, je vedlejší věta příslovečná nebo předmětná. Když se ptáš na podstatné jméno (jaká kniha?), je přívlastková.'),
      ], []),
      step('Na co si dát pozor', 'Na co si dát pozor: vedlejší věty', [
        traps('Pozor, tady se často chybuje', [
          ['když: časová × podmínková', '<i>Když přišel, usmála se.</i> (kdy?) × <i>Když budeš pilný, uspěješ.</i> (za jaké podmínky?)'],
          ['aby: účelová × předmětná', '<i>Přišel, aby pomohl.</i> (proč?) × <i>Chci, aby pomohl.</i> (co chci?)'],
          ['protože × takže', '<b>Protože</b> uvozuje příčinu, <b>takže</b> důsledek.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Urči druh vedlejší věty: „Přišel jsem, abych ti pomohl.“', ['účelová', 'příčinná', 'časová', 'podmínková'], 'účelová', L('Proč jsem přišel? Abych pomohl.', 'Je to účel.'), 'L'),
      mc('Urči druh vedlejší věty: „Zůstali jsme doma, protože pršelo.“', ['příčinná', 'účelová', 'časová', 'přípustková'], 'příčinná', L('Proč? Protože pršelo.', 'Je to příčina.'), 'L'),
      mc('Urči druh vedlejší věty: „Kdyby pršelo, zůstali bychom doma.“', ['podmínková', 'časová', 'příčinná', 'přípustková'], 'podmínková', L('Za jaké podmínky bychom zůstali doma? Kdyby pršelo.', 'Je to podmínka.'), 'S'),
      mc('Urči druh vedlejší věty: „Až skončí škola, půjdeme na zmrzlinu.“', ['časová', 'místní', 'způsobová', 'přípustková'], 'časová', L('Kdy? Až skončí škola.', 'Je to čas.'), 'L'),
      mc('Urči druh vedlejší věty: „Ačkoli pršelo, šli jsme ven.“', ['přípustková', 'příčinná', 'časová', 'podmínková'], 'přípustková', L('Přes jakou překážku? Přes déšť.', 'Je to přípustka.'), 'S'),
      mc('Urči druh vedlejší věty: „Kniha, kterou jsem četl, byla dlouhá.“', ['přívlastková', 'předmětná', 'podmětná', 'příčinná'], 'přívlastková', L('Jaká kniha?', 'Je to přívlastek.'), 'S'),
      mc('Urči druh vedlejší věty: „Slyšel jsem, že přijde.“', ['předmětná', 'podmětná', 'přívlastková', 'účelová'], 'předmětná', L('Slyšel jsem co?', 'Je to předmět.'), 'S'),
      mc('Urči druh vedlejší věty: „Bylo zřejmé, že neuspěje.“', ['podmětná', 'předmětná', 'přívlastková', 'důsledková'], 'podmětná', L('Co bylo zřejmé?', 'Je to podmět.'), 'T'),
      mc("Urči druh vedlejší věty: <i>Kdo lže, ten krade.</i>", ["podmětná", "předmětná", "přívlastková", "podmínková"], "podmětná", "Kdo krade? → kdo lže. Vedlejší věta nahrazuje podmět.", 'T'),
    ],
    cards: [
      card('Urči druh vedlejší věty: <i>Přišel jsem, <b>abych ti pomohl</b>.</i>', 'účelová', 'Proč, za jakým účelem jsem přišel?'),
      card('Urči druh vedlejší věty: <i>Zůstali jsme doma, <b>protože pršelo</b>.</i>', 'příčinná', 'Proč jsme zůstali? Z jaké příčiny?'),
      card('Urči druh vedlejší věty: <i><b>Kdyby pršelo</b>, zůstali bychom doma.</i>', 'podmínková', 'Za jaké podmínky?'),
      card('Urči druh vedlejší věty: <i><b>Ačkoli pršelo</b>, šli jsme ven.</i>', 'přípustková', 'Přes jakou překážku jsme šli ven?'),
      card('Urči druh vedlejší věty: <i>Pršelo tak silně, <b>že jsme zůstali doma</b>.</i>', 'důsledková', 'S jakým důsledkem pršelo?'),
      card('Urči druh vedlejší věty: <i><b>Až skončí škola</b>, půjdeme ven.</i>', 'časová', 'Kdy půjdeme?'),
      card('Urči druh vedlejší věty: <i>Šel tam, <b>kde stál starý dům</b>.</i>', 'místní', 'Kam šel?'),
      card('Urči druh vedlejší věty: <i>Mluvil, <b>jako by spěchal</b>.</i>', 'způsobová', 'Jak mluvil?'),
      card('Urči druh vedlejší věty: <i>Kniha, <b>kterou čtu</b>, je dobrá.</i>', 'přívlastková', 'Jaká kniha?'),
      card('Urči druh vedlejší věty: <i>Slyšel jsem, <b>že přijde</b>.</i>', 'předmětná', 'Slyšel jsem co?'),
      card('Urči druh vedlejší věty: <i>Je jasné, <b>že vyhraje</b>.</i>', 'podmětná', 'Co je jasné? (Ptáme se na podmět.)'),
      card('<b>když</b>: časová, nebo podmínková? <i>Když přišel, usmála se. × Když budeš pilný, uspěješ.</i>', 'časová × podmínková', 'Kdy se usmála? Za jaké podmínky uspěješ?'),
      card('<b>aby</b>: účelová, nebo předmětná? <i>Přišel, aby pomohl. × Chci, aby pomohl.</i>', 'účelová × předmětná', 'Proč přišel? Co chci?'),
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
        sub('Slova, která pomáhají'),
        p('<b>Totiž, vždyť, neboť</b> uvádějí důvod. <b>Proto, tedy, tudíž</b> uvádějí důsledek. <b>Dokonce, ba i</b> uvádějí stupňování.'),
      ], [
        ex('poměr', 'Urči poměr: „Přišel pozdě, a proto zmeškal začátek.“', [['Zmeškal kvůli tomu, že přišel pozdě.', 'Je to důsledek.']], 'důsledkový'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: významové poměry', [
        traps('Pozor, tady se často chybuje', [
          ['a tak, a proto', 'Význam je <b>důsledek</b>, ne slučování: <i>Přišel pozdě, a proto zmeškal začátek.</i>'],
          ['nebo, či', 'Vylučovací: buď jedno, nebo druhé.'],
          ['ale, však, avšak', 'Odporovací: druhá část něco omezuje nebo staví proti první.'],
          ['neboť, vždyť, totiž', 'Příčinný poměr: vysvětlují důvod.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Urči poměr: „Slunce svítilo a ptáci zpívali.“', ['slučovací', 'odporovací', 'vylučovací', 'důsledkový'], 'slučovací', L('Spojka a spojuje stejně důležité děje.', 'Je to slučovací poměr.'), 'L'),
      mc('Urči poměr: „Chtěl jít ven, ale pršelo.“', ['odporovací', 'slučovací', 'stupňovací', 'vylučovací'], 'odporovací', L('Spojka ale značí rozpor.', 'Je to odporovací poměr.'), 'L'),
      mc('Urči poměr: „Pojedeme vlakem, nebo půjdeme pěšky.“', ['vylučovací', 'slučovací', 'odporovací', 'důsledkový'], 'vylučovací', L('Jedna možnost vylučuje druhou.', 'Je to vylučovací poměr.'), 'S'),
      mc('Urči poměr: „Pršelo, proto jsme zůstali doma.“', ['důsledkový', 'příčinný', 'slučovací', 'odporovací'], 'důsledkový', L('Důsledek: zůstali jsme doma.', 'Je to důsledkový poměr.'), 'S'),
      mc('Urči poměr: „Nejen že se učí, ale i sportuje.“', ['stupňovací', 'slučovací', 'odporovací', 'vylučovací'], 'stupňovací', L('Druhý děj přidává víc.', 'Je to stupňovací poměr.'), 'S'),
      mc('Urči poměr: „Zůstal doma, neboť byl nemocný.“', ['příčinný', 'důsledkový', 'slučovací', 'odporovací'], 'příčinný', L('Neboť uvádí důvod.', 'Je to příčinný poměr.'), 'T'),
      mc('Která spojka vyjadřuje odporovací poměr?', ['ale', 'a', 'nebo', 'proto'], 'ale', L('Odporovací: ale, však, avšak.', 'Správně: <b>ale</b>.'), 'L'),
      mc('Urči poměr: „Přišel pozdě, a tak zmeškal začátek.“', ['důsledkový', 'slučovací', 'příčinný', 'vylučovací'], 'důsledkový', L('A tak = důsledek.', 'Zmeškal, protože přišel pozdě.'), 'S'),
      mc("Urči poměr: <i>Byl unavený, přesto šel trénovat.</i>", ["odporovací", "důsledkový", "slučovací", "příčinný"], "odporovací", "Přesto = navzdory očekávání → odporovací.", 'T'),
    ],
    cards: [
      card('Urči poměr: <i>Slunce svítilo a ptáci zpívali.</i>', 'slučovací', 'Děje jdou vedle sebe: a, i, ani.'),
      card('Urči poměr: <i>Chtěl jít ven, ale pršelo.</i>', 'odporovací', 'Druhá věta stojí proti první: ale, však, avšak.'),
      card('Urči poměr: <i>Nejen že se učí, ale i sportuje.</i>', 'stupňovací', 'Druhá věta přidává víc: nejen … ale i, dokonce.'),
      card('Urči poměr: <i>Pojedeme vlakem, nebo půjdeme pěšky.</i>', 'vylučovací', 'Platí jen jedna možnost: nebo, buď … nebo.'),
      card('Urči poměr: <i>Zůstal doma, neboť byl nemocný.</i>', 'příčinný (důvodový)', 'Druhá věta říká důvod: neboť, vždyť, totiž.'),
      card('Urči poměr: <i>Pršelo, proto jsme zůstali doma.</i>', 'důsledkový', 'Druhá věta říká následek: proto, a tak, tedy.'),
      card('Urči poměr: <i>Přišel pozdě, a tak zmeškal začátek.</i>', 'důsledkový', 'Pozor, „a tak“ není slučovací. Uvádí následek.'),
      card('Rozliš: <i>Zůstal doma, <b>neboť</b> pršelo. × Pršelo, <b>proto</b> zůstal doma.</i>', 'příčinný × důsledkový', 'Neboť uvádí důvod, proto uvádí následek.'),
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
      ], [
        ex('interpunkce', 'Doplň čárky: „Vím že přijdeš ale nevím kdy.“', [['Hlavní + vedlejší: čárka před že.', 'Vím<b>,</b> že přijdeš'], ['Odporovací ale: čárka před ale.', '<b>,</b> ale nevím<b>,</b> kdy']], 'Vím, že přijdeš, ale nevím, kdy.'),
      ]),
      step('Vložená věta a vsuvky', 'Vložená věta a oslovení', [
        p('Některé věty a výrazy se vkládají doprostřed jiné věty. Pak je ohraničují <b>dvě čárky</b> (nebo pomlčky či závorky).'),
        box('Dvě čárky', [
          '<b>vložená věta:</b> <i>Soused<b>,</b> který bydlí vedle<b>,</b> nám pomohl.</i>',
          '<b>oslovení:</b> <i>Petře<b>,</b> pojď sem!</i> <i>Pojď sem<b>,</b> Petře<b>,</b> prosím.</i>',
          '<b>vsuvka:</b> <i>Bylo<b>,</b> myslím<b>,</b> deset hodin.</i>',
          '<b>citoslovce:</b> <i>Ach<b>,</b> to je krása!</i>',
        ]),
        trap('Zapomeneš-li druhou čárku u vložené věty, uděláš chybu: <i>Muž<b>,</b> který stál u dveří<b>,</b> odešel.</i> Vložená věta vždy potřebuje <b>dvě</b> čárky.'),
        trap('Za <b>úvodním příslovečným určením</b> čárka není: <i>Po ukončení studia<b>,</b> nastoupil do firmy.</i> je špatně. A <i>Po ukončení studia nastoupil do firmy.</i> je správně.'),
      ], [
        ex('interpunkce', 'Doplň čárky: „Karel který bydlí vedle chodí do školy.“', [['Vložená věta: dvě čárky.', 'Karel<b>,</b> který bydlí vedle<b>,</b> chodí do školy.']], 'Karel, který bydlí vedle, chodí do školy.'),
      ]),
      step('Další pravidla', 'Čárka ve větě jednoduché a zvláštní případy', [
        box('Čárka ve větě jednoduché', [
          '<b>výčet:</b> <i>koupil chleba<b>,</b> mléko<b>,</b> máslo a sýr</i> (před posledním členem a čárka není)',
          '<b>několikanásobný přívlastek:</b> <i>starý<b>,</b> dřevěný<b>,</b> zchátralý dům</i>',
          '<b>jednak … jednak:</b> <i>Jednak nemám čas<b>,</b> jednak nemám chuť.</i>',
          '<b>ne-li:</b> <i>pět<b>,</b> ne-li šest hodin</i>',
        ]),
        box('Slova než, jako, jak', [
          '<b>než</b> s větou: <i>Je vyšší<b>,</b> než jsem čekal.</i>',
          '<b>než</b> bez věty: <i>Je vyšší než já.</i> (bez čárky)',
          '<b>jako by</b>: <i>Chová se<b>,</b> jako by mu to patřilo.</i>',
          '<b>jako</b> bez věty: <i>Je silný jako lev.</i> (bez čárky)',
        ]),
        sub('Přímá řeč'),
        p('V přímé řeči se uvozovací věta od řeči odděluje: <i>Petr řekl<b>:</b> „Přijdu zítra.“</i> a <i>„Přijdu zítra<b>,</b>“ řekl Petr.</i> (čárka se dává uvnitř uvozovek při předcházející přímé řeči).'),
      ], [
        ex('interpunkce', 'Která věta má čárky správně: „Je starší než já.“ nebo „Je starší, než já.“?', [['Za než následuje jen osobní zájmeno, žádná věta.', 'Čárka tu není.']], 'Je starší než já.'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: interpunkce a stavba věty', [
        traps('Pozor, tady se často chybuje', [
          ['čárka před „a proto“, „a tak“', 'Ano: <i>Přišel pozdě, a proto zmeškal začátek.</i>'],
          ['než, jako', 'Čárka je jen před celou větou: <i>Je starší než já.</i> × <i>Je starší, než jsem myslel.</i>'],
          ['a mezi dvěma stejnými větami', 'Čárka není: <i>Slunce svítilo a ptáci zpívali.</i>'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta je zapsána s čárkami správně?', ['Řekl, že přijde.', 'Řekl že přijde.', 'Řekl, že, přijde.', 'Řekl že, přijde.'], 'Řekl, že přijde.', L('Čárka před podřadicí spojkou že.', 'Správně: <b>Řekl, že přijde.</b>'), 'L'),
      mc('Ve které větě je čárka zapsána správně?', ['Přišel jsem, protože jsem chtěl.', 'Přišel, jsem protože jsem chtěl.', 'Přišel jsem protože, jsem chtěl.', 'Přišel jsem protože jsem, chtěl.'], 'Přišel jsem, protože jsem chtěl.', L('Čárka stojí před spojkou protože.', 'Správně: <b>Přišel jsem, protože jsem chtěl.</b>'), 'L'),
      mc('Kolik čárek je ve větě „Karel který bydlí vedle chodí do školy.“?', ['dvě', 'jedna', 'žádná', 'tři'], 'dvě', L('Vložená věta má dvě čárky.', 'Správně: <b>Karel, který bydlí vedle, chodí do školy.</b>'), 'S'),
      mc('Která věta má čárky správně?', ['Po ukončení studia nastoupil do firmy.', 'Po ukončení studia, nastoupil do firmy.', 'Po ukončení, studia nastoupil do firmy.', 'Po, ukončení studia nastoupil do firmy.'], 'Po ukončení studia nastoupil do firmy.', L('Za úvodním příslovečným určením čárka není.', 'Správně: bez čárky.'), 'T'),
      mc('Která věta je zapsána správně?', ['Chtěl jít ven, ale pršelo.', 'Chtěl jít ven ale pršelo.', 'Chtěl, jít ven ale pršelo.', 'Chtěl jít, ven ale pršelo.'], 'Chtěl jít ven, ale pršelo.', L('Čárka před ale.', 'Správně: <b>Chtěl jít ven, ale pršelo.</b>'), 'L'),
      mc('Ve které větě je čárka před „a“ zapsána správně?', ['Přišel pozdě, a proto zmeškal začátek.', 'Slunce svítilo, a ptáci zpívali.', 'Koupil chléb, a mléko.', 'Pes štěká, a kočka mňouká.'], 'Přišel pozdě, a proto zmeškal začátek.', L('Před <b>a proto</b> čárka ano.', 'Před obyčejným <b>a</b> mezi stejnými větami ne.'), 'T'),
      mc('Která věta je zapsána správně?', ['Petře, pojď sem!', 'Petře pojď sem!', 'Petře pojď, sem!', 'Petře, pojď, sem!'], 'Petře, pojď sem!', L('Oslovení se odděluje čárkou.', 'Správně: <b>Petře, pojď sem!</b>'), 'L'),
      mc('Která věta je zapsána správně?', ['Je vyšší, než jsem čekal.', 'Je vyšší než jsem čekal.', 'Je, vyšší než jsem čekal.', 'Je vyšší než, jsem čekal.'], 'Je vyšší, než jsem čekal.', L('Za než následuje celá věta (jsem čekal).', 'Čárka před než ano.'), 'T'),
    ],
    cards: [
      card('Doplň čárky: <i>Vím že přijdeš ale nevím kdy.</i>', 'Vím, že přijdeš, ale nevím, kdy.', 'Čárka před vedlejší větou (že, kdy) i před ale.'),
      card('Doplň čárky: <i>Muž který stál u dveří odešel.</i>', 'Muž, který stál u dveří, odešel.', 'Vložená věta má čárku na obou stranách.'),
      card('Doplň čárky: <i>Slunce svítilo a ptáci zpívali.</i>', 'bez čárky', 'Před slučovacím a mezi větami se čárka nepíše.'),
      card('Doplň čárky: <i>Přišel pozdě a proto zmeškal začátek.</i>', 'Přišel pozdě, a proto zmeškal začátek.', 'Před a proto, a tak čárka je (důsledek).'),
      card('Doplň čárky: <i>Po skončení školy šli domů.</i>', 'bez čárky', 'Za úvodním příslovečným určením čárka není.'),
      card('Doplň čárky: <i>Je vyšší než já. × Je vyšší než jsem čekal.</i>', 'Je vyšší než já. × Je vyšší, než jsem čekal.', 'Před než je čárka jen tehdy, když následuje věta se slovesem.'),
      card('Doplň čárky: <i>Petře pojď sem!</i>', 'Petře, pojď sem!', 'Oslovení se odděluje čárkou.'),
      card('Doplň čárky: <i>Koupil chleba mléko máslo a sýr.</i>', 'Koupil chleba, mléko, máslo a sýr.', 'Ve výčtu čárky, před posledním a ne.'),
      card('Doplň čárky: <i>Bylo myslím deset hodin.</i>', 'Bylo, myslím, deset hodin.', 'Vsuvka (myslím) je mezi dvěma čárkami.'),
      card('Doplň interpunkci: <i>Přijdu zítra řekl Petr.</i>', '„Přijdu zítra,“ řekl Petr.', 'Přímá řeč v uvozovkách, čárka uvnitř uvozovek.'),
    ],
  },
];
