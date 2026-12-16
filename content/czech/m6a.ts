import { box, mem, p, sub, trap, type CzLesson } from './types';
import { bq, card, ex, L, mc, step } from './build';

const KNIH = 'Školní knihovna je otevřená v úterý a ve čtvrtek od 14 do 16 hodin. Půjčit si smí každý žák i učitel, nejvýše tři knihy najednou.';
const HRI = 'Nové hřiště u školy otevřeli v pondělí. Podle ředitele ho děti budou milovat. Stálo 2,4 milionu korun a je na něm osm houpaček. Možná přijde i hodně rodičů.';
const AN = ['ANO, vyplývá', 'NE, nevyplývá'];
const FD = ['fakt', 'domněnka'];

export const M6A: CzLesson[] = [
  // ───────────────────────── 6.1 ─────────────────────────
  {
    id: '6.1', name: 'Co z textu vyplývá',
    steps: [
      step('Co text říká', 'Vyplývá, nebo nevyplývá?', [
        p('V úloze dostaneš krátký text a pár tvrzení. U každého máš rozhodnout: <b>vyplývá to z textu, nebo ne?</b>'),
        p('Vyplývá jen to, co text <b>řekne přímo</b>, nebo co z něj <b>jistě plyne</b>. Cokoli jiného, i kdyby to byla pravda, z textu <b>nevyplývá</b>.'),
        bq(KNIH),
        box('Tři tvrzení k textu', [
          '<i>Knihovna je otevřená dvakrát týdně.</i> → <b>ANO</b> (úterý a čtvrtek jsou dva dny)',
          '<i>Půjčit si smí jen učitelé.</i> → <b>NE</b> (půjčit si smí žák i učitel)',
          '<i>Knihovnu navštěvuje hodně žáků.</i> → <b>NE</b> (o počtu se nic neříká)',
        ]),
      ], [
        ex('vyplývá?', 'K textu o knihovně: <i>Žák si může půjčit pět knih najednou.</i> Vyplývá to z textu?', [['Najdi v textu místo o počtu knih.', 'Nejvýše tři. Pět je víc.']], 'NE, nevyplývá'),
      ]),
      step('Jak na to', 'Tři kroky a jeden chyták', [
        box('Postup', [
          '<b>1.</b> Přečti text celý a bez spěchu.',
          '<b>2.</b> U každého tvrzení najdi <b>místo v textu</b>, které ho potvrzuje nebo vyvrací.',
          '<b>3.</b> Nenajdeš-li ho, odpověz <b>NE</b>. Svoje znalosti nepoužívej.',
        ]),
        trap('Pozor na slova <b>všichni, nikdy, vždy, jen, žádný</b>. Jsou silná. Když text říká „většina“ nebo „obvykle“, tvrzení se „všichni“ většinou <b>nevyplývá</b>.'),
      ], [
        ex('silné slovo', 'Text: <i>Většina žáků chodí do školy pěšky.</i> Vyplývá z něj: <i>Všichni žáci chodí pěšky.</i>?', [['Je „většina“ totéž co „všichni“?', 'Ne. Někdo může jezdit i autobusem.']], 'NE, nevyplývá'),
      ]),
    ],
    bank: [
      mc(`${bq(KNIH)}Vyplývá z textu: <i>Knihovna je otevřená dvakrát týdně.</i>`, AN, 'ANO, vyplývá', L('Úterý a čtvrtek = dva dny.', 'Tvrzení vyplývá.'), 'L'),
      mc(`${bq(KNIH)}Vyplývá z textu: <i>Žák si smí půjčit pět knih najednou.</i>`, AN, 'NE, nevyplývá', L('V textu je nejvýše tři.', 'Pět je víc, tedy nevyplývá.'), 'S'),
      mc(`${bq(KNIH)}Vyplývá z textu: <i>Knihovnu navštěvuje hodně žáků.</i>`, AN, 'NE, nevyplývá', L('O počtu návštěvníků text nic neříká.', 'Nevyplývá.'), 'S'),
      mc(`${bq('Pavel jezdí do školy na kole, protože autobus mu odjíždí až za půl hodiny po začátku vyučování. Cesta mu trvá dvacet minut.')}Vyplývá z textu: <i>Pavel jezdí do školy autobusem.</i>`, AN, 'NE, nevyplývá', L('Pavel jezdí na kole.', 'Autobusem ne.'), 'S'),
      mc(`${bq('Pavel jezdí do školy na kole, protože autobus mu odjíždí až za půl hodiny po začátku vyučování. Cesta mu trvá dvacet minut.')}Vyplývá z textu: <i>Cesta na kole trvá méně než půl hodiny.</i>`, AN, 'ANO, vyplývá', L('Dvacet minut je méně než půl hodiny.', 'Vyplývá.'), 'S'),
      mc(`${bq('V sobotu bylo ráno slunečno, odpoledne pršelo.')}Vyplývá z textu: <i>V sobotu pršelo celý den.</i>`, AN, 'NE, nevyplývá', L('Ráno bylo slunečno.', 'Nepršelo celý den.'), 'L'),
      mc(`${bq('Nejvyšší horou České republiky je Sněžka, měří 1 603 metrů.')}Vyplývá z textu: <i>Žádná česká hora není vyšší než 1 603 metrů.</i>`, AN, 'ANO, vyplývá', L('Sněžka je nejvyšší.', 'Vyšší hora neexistuje.'), 'T'),
      mc('Co ti u tvrzení <b>naznačuje</b>, že z textu nejspíš <b>nevyplývá</b>?', ['slova jako všichni, nikdy, vždy', 'čísla a data', 'jména osob', 'názvy měst'], 'slova jako všichni, nikdy, vždy', L('Jsou silná a text je říká málokdy.', 'Čísla a jména se dají ověřit.'), 'S'),
      mc(`${bq("Všichni žáci 9. A se zúčastnili sbírky. Nejvíc peněz vybrala Lucie.")}Vyplývá z textu: Lucie chodí do 9. A.`, ["ANO, vyplývá", "NE, nevyplývá"], "NE, nevyplývá", "Chyták: text neříká, že sbírku dělali jen žáci 9. A. Lucie může být odjinud.", 'T'),
    ],
    cards: [
      card('Text: <i>Knihovna je otevřená v úterý a ve čtvrtek.</i> Vyplývá: <i>Je otevřená dvakrát týdně.</i>?', 'ANO', 'Úterý a čtvrtek jsou dva dny v týdnu.'),
      card('Text: <i>Půjčit si smí nejvýše tři knihy.</i> Vyplývá: <i>Žák si smí půjčit pět knih.</i>?', 'NE', 'Pět je víc než nejvýše tři.'),
      card('Text: <i>Většina žáků chodí pěšky.</i> Vyplývá: <i>Všichni žáci chodí pěšky.</i>?', 'NE', 'Většina není totéž co všichni.'),
      card('Text: <i>Sněžka je nejvyšší česká hora (1 603 m).</i> Vyplývá: <i>Žádná česká hora není vyšší.</i>?', 'ANO', 'Jistě to plyne ze slova nejvyšší.'),
      card('Tvrzení je pravdivé, ale text o něm nic neříká. Vyplývá z textu?', 'NE', 'Vyplývá jen to, co text říká nebo co z něj jistě plyne. Vlastní znalosti nepoužívej.'),
      card('Na která slova v tvrzení si dát pozor?', 'všichni, nikdy, vždy, jen, žádný', 'Jsou silná. Text často říká jen většina, někdy, obvykle.'),
    ],
  },

  // ───────────────────────── 6.2 ─────────────────────────
  {
    id: '6.2', name: 'Fakt, domněnka, míra jistoty',
    steps: [
      step('Fakt a domněnka', 'Jak text něco předkládá', [
        p('Ve zprávách, reklamách i článcích se mísí <b>fakta</b> a <b>domněnky</b>. Fakt je informace, kterou text předkládá <b>jako jistou</b> a dá se ověřit (číslo, datum, jméno). Domněnka je <b>odhad, názor nebo hodnocení</b>.'),
        bq(HRI),
        box('Rozbor', [
          '<i>Hřiště otevřeli v pondělí.</i> → <b>fakt</b> (dá se ověřit)',
          '<i>Děti ho budou milovat.</i> → <b>domněnka</b> (odhad do budoucna)',
          '<i>Stálo 2,4 milionu korun.</i> → <b>fakt</b>',
          '<i>Možná přijde hodně rodičů.</i> → <b>domněnka</b> (slovo <i>možná</i>)',
        ]),
      ], [
        ex('fakt, nebo domněnka', 'Věta: <i>Na hřišti je osm houpaček.</i>', [['Dá se to spočítat a ověřit?', 'Ano. Je to fakt.']], 'fakt'),
      ]),
      step('Signální slova', 'Podle čeho to poznáš', [
        box('Slova domněnek', [
          '<b>možná, asi, snad, pravděpodobně, zřejmě, prý, údajně</b>',
          '<b>myslím, podle mě, podle ředitele (že)</b>',
          '<b>nejlepší, nejhezčí, krásný, hrozný</b> (hodnocení = názor)',
        ]),
        box('Slova faktů', ['čísla, data, jména, místa', 'zřetelné tvrzení: <i>je, má, stojí, otevřeli</i>']),
        trap('Slovo <b>prý</b> znamená „říká se“. Jistotu <b>nepřináší</b>. Věta „Zítra prý bude pršet“ je domněnka.'),
      ], [
        ex('míra jistoty', 'Seřaď podle jistoty (od nejméně jisté): <i>určitě, možná, pravděpodobně</i>.', [['Které slovo říká nejméně?', 'Možná. Potom pravděpodobně, nakonec určitě.']], 'možná → pravděpodobně → určitě'),
      ]),
    ],
    bank: [
      mc(`${bq(HRI)}<i>Nové hřiště otevřeli v pondělí.</i> Je to…`, FD, 'fakt', L('Den otevření se dá ověřit.', 'Je to fakt.'), 'L'),
      mc(`${bq(HRI)}<i>Děti hřiště budou milovat.</i> Je to…`, FD, 'domněnka', L('Je to odhad ředitele.', 'Domněnka.'), 'S'),
      mc(`${bq(HRI)}<i>Hřiště stálo 2,4 milionu korun.</i> Je to…`, FD, 'fakt', L('Částka je údaj, dá se ověřit.', 'Fakt.'), 'L'),
      mc(`${bq(HRI)}<i>Možná přijde hodně rodičů.</i> Je to…`, FD, 'domněnka', L('Slovo možná ukazuje nejistotu.', 'Domněnka.'), 'L'),
      mc('Které slovo signalizuje <b>domněnku</b>?', ['asi', 'v pondělí', 'osm', '2,4'], 'asi', L('Asi je odhad.', 'Ostatní jsou údaje.'), 'L'),
      mc('Která věta vyjadřuje <b>názor</b>?', ['Film je nejkrásnější, jaký jsem viděl.', 'Film trvá 95 minut.', 'Film vznikl v roce 2020.', 'Film natočil režisér Novák.'], 'Film je nejkrásnější, jaký jsem viděl.', L('„Nejkrásnější“ je hodnocení.', 'Ostatní věty říkají údaje.'), 'L'),
      mc('Které slovo vyjadřuje <b>nejmenší jistotu</b>?', ['možná', 'pravděpodobně', 'jistě', 'určitě'], 'možná', L('Možná je nejslabší.', 'Jistě a určitě jsou nejsilnější.'), 'S'),
      mc('Co znamená slovo <b>prý</b> ve větě <i>Zítra prý bude pršet.</i>?', ['informace z druhé ruky, nejistá', 'jistý fakt', 'rozkaz', 'otázka'], 'informace z druhé ruky, nejistá', L('Prý = říká se.', 'Pro jistotu nestačí.'), 'L'),
      mc("Která věta je podána jako <b>jistá</b>?", ["Zápas se kvůli dešti odložil.", "Zápas se zřejmě odloží.", "Zápas se prý odloží.", "Zápas se nejspíš odloží."], "Zápas se kvůli dešti odložil.", "Zřejmě, prý, nejspíš vyjadřují nejistotu.", 'T'),
      mc("Které slovo vyjadřuje <b>jistotu</b>?", ["bezpochyby", "snad", "údajně", "možná"], "bezpochyby", "Bezpochyby = určitě. Snad, údajně, možná vyjadřují nejistotu.", 'T'),
    ],
    cards: [
      card('Fakt, nebo domněnka? <i>Hřiště otevřeli v pondělí.</i>', 'fakt', 'Dá se ověřit.'),
      card('Fakt, nebo domněnka? <i>Děti hřiště budou milovat.</i>', 'domněnka', 'Odhad do budoucna, nedá se ověřit.'),
      card('Fakt, nebo domněnka? <i>Zítra prý bude pršet.</i>', 'domněnka', 'Prý = říká se. Jistota to není.'),
      card('Fakt, nebo názor? <i>Je to nejkrásnější film, jaký jsem viděl.</i>', 'názor (domněnka)', 'Nejkrásnější je hodnocení.'),
      card('Fakt, nebo domněnka? <i>Film trvá 95 minut.</i>', 'fakt', 'Údaj, který se dá ověřit.'),
      card('Seřaď od nejmenší jistoty: <b>určitě, možná, pravděpodobně</b>', 'možná → pravděpodobně → určitě', 'Čím silnější slovo, tím větší jistota.'),
      card('Která slova prozrazují domněnku?', 'možná, asi, snad, prý, údajně, zřejmě, myslím', 'Ukazují, že si autor není jistý.'),
    ],
  },

  // ───────────────────────── 6.3 ─────────────────────────
  {
    id: '6.3', name: 'Téma, účel a postoj autora',
    steps: [
      step('Hlavní myšlenka a nadpis', 'O čem text opravdu je', [
        p('<b>Téma</b> je to, o čem text <b>celý</b> je. Dobrý nadpis shrne celý text, ne jen jednu jeho část.'),
        bq('Mnoho lidí třídí odpad jen ze zvyku. Správné třídění ale ušetří městu peníze a chrání přírodu. Plasty patří do žlutého kontejneru, papír do modrého a sklo do zeleného.'),
        box('Který nadpis se hodí?', [
          '<b>Proč a jak třídit odpad</b> ✓ shrnuje celý text',
          'Žlutý kontejner ✗ jen jedna drobnost',
          'Příroda ✗ příliš široké',
        ]),
        mem(L('Dobrý nadpis není <b>příliš úzký</b> (detail) ani <b>příliš široký</b> (celé téma všeho). Je přesně o tom, co text říká.')),
      ], [
        ex('nadpis', 'Text říká, jak se včely dorozumívají tancem. Který nadpis je nejlepší: <i>Včely, Med, Tanec včel jako řeč</i>?', [['Který nadpis vystihuje právě tenhle text?', 'Tanec včel jako řeč. Ostatní jsou příliš široké.']], 'Tanec včel jako řeč'),
      ]),
      step('Účel textu', 'Proč byl text napsán', [
        box('Čtyři účely', [
          '<b>informovat</b>: zpráva, encyklopedie. <i>Včera se na náměstí sešlo sto lidí.</i>',
          '<b>přesvědčit</b>: reklama, komentář. <i>Kupte si naše boty! Jen tento týden levněji!</i>',
          '<b>poradit, jak postupovat</b>: návod. <i>Nejprve nalijte vodu do konvice.</i>',
          '<b>pobavit, vyprávět</b>: příběh, fejeton.',
        ]),
        sub('Obrací se autor na čtenáře?'),
        p('Někdy autor mluví <b>přímo na tebe</b>: <i>Víte, že každý z nás vyhodí ročně přes půl tuny odpadu?</i> Poznáš to podle oslovení, otázek na čtenáře a rozkazů.'),
        trap('Reklama ti často <b>spěchá s tlakem</b>: <i>Jen dnes! Poslední kusy! Kdo neobjedná, bude litovat!</i> Takové věty nic neříkají o výrobku, jen tě tlačí.'),
      ], [
        ex('účel', 'Jaký je účel: <i>Poslední kusy! Jen dnes ve slevě!</i>?', [['Co chce autor, abys udělal?', 'Koupit. Je to reklama, účel přesvědčit.']], 'přesvědčit'),
      ]),
      step('Postoj autora', 'Jak autor o věci smýšlí', [
        p('Autor může být <b>neutrální</b> (jen sděluje), <b>nadšený</b> (<i>skvělý, úžasný</i>) nebo <b>kritický</b> (<i>bohužel, špatně</i>).'),
        box('Příklad', [
          '<i>Město postavilo nový most.</i> → neutrální',
          '<i>Konečně vznikl krásný most, o kterém jsme snili.</i> → nadšený',
          '<i>Bohužel město zase slíbilo hodně a splnilo málo.</i> → kritický',
        ]),
      ], [
        ex('postoj', 'Jaký postoj má autor: <i>Bohužel zase jednou vedení slíbilo hodně a splnilo málo.</i>?', [['Je autor spokojený?', 'Ne. Je kritický.']], 'kritický'),
      ]),
    ],
    bank: [
      mc(`${bq('Mnoho lidí třídí odpad jen ze zvyku. Správné třídění ale ušetří městu peníze a chrání přírodu. Plasty patří do žlutého kontejneru, papír do modrého a sklo do zeleného.')}Který nadpis se nejlépe hodí?`, ['Proč a jak třídit odpad', 'Žlutý kontejner', 'Příroda a její krása', 'Ceny odpadkových košů'], 'Proč a jak třídit odpad', L('Nadpis shrnuje celý text.', 'Ostatní jsou příliš úzké, nebo mimo téma.'), 'S'),
      mc('Jaký je <b>účel</b> textu: <i>Kupte si naše boty! Jen tento týden o třetinu levněji!</i>?', ['přesvědčit k nákupu', 'informovat o zprávách', 'poradit postup', 'pobavit'], 'přesvědčit k nákupu', L('Je to reklama.', 'Chce, abys koupil.'), 'L'),
      mc('Jaký je <b>účel</b> textu: <i>Nejprve nalijte vodu do konvice. Poté stiskněte tlačítko.</i>?', ['poradit, jak postupovat', 'přesvědčit', 'pobavit', 'informovat o události'], 'poradit, jak postupovat', L('Jde o kroky za sebou.', 'Je to návod.'), 'L'),
      mc('Jaký je <b>účel</b> textu: <i>Včera se na náměstí sešlo asi sto lidí, kteří protestovali proti uzavření školy.</i>?', ['informovat', 'přesvědčit', 'poradit', 'pobavit'], 'informovat', L('Text sděluje, co se stalo.', 'Je to zpráva.'), 'L'),
      mc('Jaký postoj má autor: <i>Bohužel zase jednou vedení města slíbilo hodně a splnilo málo.</i>?', ['kritický', 'nadšený', 'neutrální', 'ironický'], 'kritický', L('Bohužel a splnilo málo jsou kritická slova.', 'Autor je nespokojený.'), 'S'),
      mc('Která věta se <b>přímo obrací na čtenáře</b>?', ['Víte, že každý z nás vyhodí ročně přes půl tuny odpadu?', 'Voda vře při sto stupních.', 'Země obíhá kolem Slunce.', 'Praha je hlavní město.'], 'Víte, že každý z nás vyhodí ročně přes půl tuny odpadu?', L('Oslovuje čtenáře otázkou.', 'Ostatní věty jen sdělují.'), 'L'),
      mc('Který text se snaží <b>tlačit</b> na čtenáře?', ['Poslední kusy! Jen dnes! Kdo neobjedná, bude litovat!', 'Obchod je otevřen od 8 do 17 hodin.', 'Zboží lze vrátit do 14 dnů.', 'Ceník najdete na stránkách.'], 'Poslední kusy! Jen dnes! Kdo neobjedná, bude litovat!', L('Spěch a hrozba jsou tlak.', 'Ostatní věty jen informují.'), 'L'),
      mc(`${bq('Včely se dorozumívají tancem. Podle jeho tvaru poznají, kudy letět za květy a jak daleko to je.')}Který nadpis se hodí nejlíp?`, ['Tanec včel jako řeč', 'Včely', 'Med', 'Jak se dělá med'], 'Tanec včel jako řeč', L('Text je o dorozumívání tancem.', 'Ostatní jsou příliš široké nebo jiné.'), 'S'),
      mc("Jaký postoj má autor: <i>No to se zase povedlo, autobus přijel jen o hodinu později.</i>", ["ironický", "nadšený", "neutrální", "obdivný"], "ironický", "Slovy „povedlo se“ myslí opak, je nespokojený → ironie.", 'T'),
      mc("Který nadpis nejlépe vystihuje text: <i>Ježci si na zimu stavějí pelíšek z listí. Spí až do jara a srdce jim bije jen několikrát za minutu.</i>", ["Jak ježci přečkají zimu", "Ježci", "Listí na podzim", "Srdce zvířat"], "Jak ježci přečkají zimu", "Nadpis má vystihnout hlavní myšlenku, ne být příliš obecný (Ježci).", 'T'),
    ],
    cards: [
      card('Text o tom, proč a jak třídit odpad. Který nadpis? <i>Žlutý kontejner / Proč a jak třídit odpad / Příroda</i>', 'Proč a jak třídit odpad', 'Nadpis shrnuje celý text. Ostatní jsou moc úzké nebo moc široké.'),
      card('Jaký je účel? <i>Kupte si naše boty! Jen tento týden levněji!</i>', 'přesvědčit (reklama)', 'Chce, abys koupil.'),
      card('Jaký je účel? <i>Nejprve nalijte vodu do konvice.</i>', 'poradit, jak postupovat (návod)', 'Kroky za sebou.'),
      card('Jaký je účel? <i>Včera se na náměstí sešlo sto lidí.</i>', 'informovat (zpráva)', 'Sděluje, co se stalo.'),
      card('Jaký postoj má autor? <i>Bohužel město zase slíbilo hodně a splnilo málo.</i>', 'kritický', 'Bohužel, splnilo málo.'),
      card('Jaký postoj má autor? <i>Konečně vznikl krásný most, o kterém jsme snili.</i>', 'nadšený, kladný', 'Konečně, krásný, snili.'),
      card('Obrací se text na čtenáře? <i>Víte, kolik odpadu vyhodíte za rok?</i>', 'Ano', 'Otázka přímo na čtenáře (víte, vyhodíte).'),
    ],
  },

  // ───────────────────────── 6.4 ─────────────────────────
  {
    id: '6.4', name: 'Řazení částí textu',
    steps: [
      step('Jak se to dělá', 'Čtyři kroky k správnému pořadí', [
        p('Dostaneš několik částí textu <b>pomíchaně</b> a máš je seřadit. Za celé správné pořadí jsou body, ale bez hádání to jde dobře. Hledej <b>nitě, které části spojují</b>.'),
        box('Postup', [
          '<b>1.</b> Najdi <b>začátek</b>. Nic před ním není a hned říká, o čem je řeč. Nezačíná slovy jako <i>potom, proto, ten, ona</i>.',
          '<b>2.</b> Najdi <b>konec</b>. Shrnuje nebo uzavírá (<i>nakonec, a tak</i>).',
          '<b>3.</b> Spojuj dvojice podle <b>nití</b> (viz níže).',
          '<b>4.</b> Přečti si celé pořadí nahlas. Dává smysl?',
        ]),
        box('Nitě mezi větami', [
          '<b>odkaz zpět</b>: <i>on, ona, ten, ho, tam, tento</i> → musí být předtím, na co odkazují',
          '<b>čas</b>: <i>nejdřív, potom, když, nakonec, druhý den</i>',
          '<b>důvod a důsledek</b>: <i>proto, a tak, protože</i>',
        ]),
      ], [
        ex('řazení', 'Seřaď: A) Nad řekou stojí starý hrad. B) Dnes sem každý rok přijedou tisíce turistů. C) Postavit ho nechal ve 13. století král.', [['Co je začátek?', 'Věta A, protože představuje hrad. Věta C ho už jen zmiňuje.'], ['Co je konec?', 'Věta B začíná slovem „dnes“, tedy nejdál v čase.']], 'A, C, B'),
      ]),
      step('Pomocná slova', 'Co ti napoví', [
        p('Pozor na slova, která zní jako začátek, ale ve skutečnosti odkazují zpět: <b>potom, proto, ten, tam, to</b>. Věta s nimi nikdy <b>nezačíná</b> text.'),
        trap('Neřaď podle toho, co sis <b>myslel</b>, že text říká. Dívej se na slova. Zeptej se: <i>Na co tahle věta navazuje?</i>'),
      ], [
        ex('odkaz zpět', 'Která věta nemůže být první: <i>Na chodníku ležela peněženka.</i>, nebo <i>Ten ji zvedl a donesl na policii.</i>?', [['Kdo je „ten“?', 'Odkazuje na někoho předtím. Druhá věta tedy nemůže začínat.']], 'Ten ji zvedl a donesl na policii.'),
      ]),
    ],
    bank: [
      mc(`Seřaď: A) Před odjezdem nám učitelka rozdala lístky. B) Ráno jsme se sešli před školou. C) Autobus nás vyložil před zámkem. D) Po prohlídce jsme se vrátili domů.`, ['B, A, C, D', 'A, B, C, D', 'B, C, A, D', 'B, A, D, C'], 'B, A, C, D', L('Nejdřív se sejdeme (B), před odjezdem lístky (A), pak zámek (C), nakonec návrat (D).', 'Správně: B, A, C, D.'), 'L'),
      mc(`Seřaď: A) Ten ji zvedl a donesl na policii. B) Na chodníku ležela peněženka. C) Kolem šel kluk s kamarády. D) Majitel se pak ozval a chlapci poděkoval.`, ['B, C, A, D', 'A, B, C, D', 'B, A, C, D', 'C, B, A, D'], 'B, C, A, D', L('Peněženka (B), kluk (C), kluk ji zvedl (A), majitel poděkuje (D).', 'Ten odkazuje na kluka.'), 'S'),
      mc('Která věta <b>nemůže</b> být první větou textu?', ['Proto jsme se vydali domů.', 'Včera jsme se vypravili na výlet.', 'V sobotu bylo krásně.', 'Jmenuji se Eva.'], 'Proto jsme se vydali domů.', L('Proto odkazuje na předchozí.', 'Ostatní věty začínají samostatně.'), 'L'),
      mc('Seřaď: A) Potom těsto přikryl a nechal ho hodinu kynout. B) Honza se rozhodl upéct chléb. C) Nakonec chléb vytáhl z trouby. D) Nejdřív smíchal mouku, vodu, droždí a sůl.', ['B, D, A, C', 'B, A, D, C', 'D, B, A, C', 'B, D, C, A'], 'B, D, A, C', L('Cíl (B), příprava (D), kynutí (A), hotovo (C).', 'Slova nejdřív, potom, nakonec ukazují pořadí.'), 'S'),
      mc('Která věta má <b>odkaz zpět</b>?', ['Ten ho kopl do sítě.', 'Petr podal míč.', 'Zápas začal v osm.', 'Hřiště je u školy.'], 'Ten ho kopl do sítě.', L('Ten a ho odkazují na někoho a něco z předchozí věty.', 'Ostatní věty se obejdou bez předchozí.'), 'S'),
      mc('Které slovo signalizuje, že věta patří dál v čase?', ['druhý den', 'jednoho dne', 'jednou', 'kdysi'], 'druhý den', L('Druhý den navazuje na předchozí den.', 'Ostatní slova zahajují.'), 'L'),
      mc("Která věta může navazovat na větu <i>Babička upekla bábovku.</i>?", ["Ta se jí ale připálila.", "Ten se jí ale připálil.", "Pak šel do školy.", "Ty byly výborné."], "Ta se jí ale připálila.", "Ta (bábovka) – ženský rod, jednotné číslo.", 'T'),
      mc("Kam patří věta <i>Proto si vzal deštník.</i>? (1) Ráno bylo zataženo. (2) Táta poslouchal předpověď. (3) Hlásili bouřky. (4) Odpoledne opravdu pršelo.", ["mezi (3) a (4)", "před (1)", "mezi (1) a (2)", "za (4)"], "mezi (3) a (4)", "Proto = kvůli tomu, že hlásili bouřky.", 'T'),
    ],
    cards: [
      card('Může být první? <i>Tento nápad se však nikomu nelíbil.</i>', 'Ne', 'Slova tento a však odkazují na něco dřívějšího.'),
      card('Může být první? <i>Proto jsme se vydali domů.</i>', 'Ne', 'Proto odkazuje na něco, co bylo předtím.'),
      card('Může být první? <i>Ten ji zvedl a donesl na policii.</i>', 'Ne', 'Ten a ji odkazují na osoby a věci z předchozích vět.'),
      card('Seřaď: A) Potom těsto nechal kynout. B) Honza chtěl upéct chléb. C) Nakonec chléb vytáhl z trouby. D) Nejdřív smíchal mouku a vodu.', 'B, D, A, C', 'Úvod, nejdřív, potom, nakonec.'),
      card('Seřaď: A) Ten ji zvedl. B) Na chodníku ležela peněženka. C) Kolem šel kluk.', 'B, C, A', 'Ten = kluk, ji = peněženka. Obojí musí být zmíněno dřív.'),
      card('Čím začít, když řadíš části textu?', 'najít začátek: větu bez odkazů zpět, která uvádí téma', 'Pak hledej konec a nakonec spojuj dvojice.'),
    ],
  },
];
