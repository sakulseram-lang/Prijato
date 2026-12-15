import { box, mem, p, sub, trap, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

export const M4: CzLesson[] = [
  // ───────────────────────── 4.1 ─────────────────────────
  {
    id: '4.1', name: 'Význam slova v kontextu',
    steps: [
      step('Jedno slovo, víc významů', 'Význam slova poznáš z věty', [
        p('Mnoho českých slov má <b>víc než jeden význam</b>. Které platí, nepoznáš ze samotného slova, ale z <b>věty</b>, ve které stojí.'),
        box('Tři slova, tři významy', [
          '<b>hlava</b>: <i>Bolí mě hlava.</i> (část těla) · <i>Je hlavou rodiny.</i> (ten, kdo vede) · <i>hlava salátu</i> (kulatý tvar)',
          '<b>kolo</b>: <i>Jedu na kole.</i> (dopravní prostředek) · <i>Hraje se druhé kolo soutěže.</i> (část soutěže) · <i>Tančili v kole.</i> (kruh)',
          '<b>koruna</b>: <i>koruna stromu</i> (větve nahoře) · <i>královská koruna</i> (ozdoba na hlavě) · <i>Stálo to sto korun.</i> (peníze)',
        ]),
        mem(L('1. Přečti <b>celou větu</b>, ne jen to slovo.', '2. Zkus za slovo dosadit jiné, které by tam sedělo. Když věta dává smysl, máš správný význam.')),
      ], [
        ex('význam', 'Co znamená slovo <i>list</i> ve větě: <i>Na stole ležel čistý list a tužka.</i>?', [['Co by na stole mohlo ležet vedle tužky?', 'Kus papíru. List stromu by tam byl divný.']], 'kus papíru'),
      ]),
      step('Přenesený význam', 'Když to slovo nemyslíme doslova', [
        p('Někdy slovo použijeme <b>přeneseně</b>. Znamená pak něco jiného než obvykle, ale pořád to s původním významem nějak souvisí.'),
        box('Doslova × přeneseně', [
          '<b>ostrý</b>: <i>ostrý nůž</i> (doslova) × <i>ostrá kritika</i> (tvrdá)',
          '<b>těžký</b>: <i>těžký kufr</i> (váží hodně) × <i>těžký den</i> (obtížný)',
          '<b>sladký</b>: <i>sladký koláč</i> (chutná sladce) × <i>sladký sen</i> (příjemný)',
          '<b>hluboký</b>: <i>hluboká studna</i> (jde daleko dolů) × <i>hluboká úcta</i> (velká)',
        ]),
        trap('Nesnaž se hádat význam podle toho, co ti na slově zní povědomě. Vždycky zkus, jestli by <b>tvůj význam</b> do té věty opravdu pasoval.'),
      ], [
        ex('přenesený význam', 'Co znamená <i>chladný</i> ve větě: <i>Přivítal nás chladný pohled.</i>?', [['Pohled nemá teplotu. Jaký asi byl?', 'Nepřátelský, nevlídný.']], 'nepřátelský, nevlídný'),
      ]),
      step('Jednoznačná a mnohoznačná', 'Jedno slovo má jeden význam, nebo víc?', [
        p('<b>Jednoznačná</b> slova mají jen jeden význam: <b>mikroskop, ředkvička, tramvaj</b>. <b>Mnohoznačná</b> mají víc významů: <b>hlava, kolo, list, koruna</b>.'),
        p('Úloha zní třeba: <i>Ve které větě má slovo stejný význam jako ve větě výchozí?</i> Zjisti, co slovo znamená v zadání, a pak ho hledej v možnostech.'),
      ], [
        ex('mnohoznačné', 'Je slovo <i>mikroskop</i> jednoznačné, nebo mnohoznačné?', [['Napadá tě další význam kromě přístroje?', 'Ne, je to vždy přístroj na zvětšování.']], 'jednoznačné'),
      ]),
    ],
    bank: [
      mc('Ve kterém případě má slovo <b>list</b> jiný význam než ve zbylých třech?', ['Na zemi ležel žlutý list javoru.', 'Z větve spadl poslední list.', 'Podzim barví list na každém stromě.', 'Na stůl položil čistý list papíru.'], 'Na stůl položil čistý list papíru.', L('Ve třech větách je list část rostliny.', 'Ve čtvrté je to kus papíru.')),
      mc('Co znamená slovo <b>kolo</b> ve větě: <i>Hraje se druhé kolo turnaje.</i>?', ['část soutěže', 'jízdní kolo', 'kruh', 'část auta'], 'část soutěže', L('Turnaj se hraje po kolech.', 'Kolo tu znamená jednu část soutěže.')),
      mc('Co znamená slovo <b>hlava</b> ve větě: <i>Je hlavou rodiny.</i>?', ['ten, kdo rodinu vede', 'část těla', 'kulatá zelenina', 'nejvyšší bod'], 'ten, kdo rodinu vede', L('O tělo tu nejde.', 'Hlava rodiny je ten, kdo ji vede.')),
      mc('Ve které větě je slovo <b>sladký</b> použito přeneseně?', ['Koupil jsem sladký koláč.', 'Zdál se mi sladký sen.', 'Sladká šťáva mu stékala po bradě.', 'Čaj byl příliš sladký.'], 'Zdál se mi sladký sen.', L('Sen nemá chuť.', '„Sladký sen“ znamená příjemný sen.')),
      mc('Které slovo je jednoznačné?', ['mikroskop', 'kolo', 'list', 'hlava'], 'mikroskop', L('Mikroskop je jen jeden druh přístroje.', 'Ostatní slova mají víc významů.')),
      mc('Co znamená slovo <b>zámek</b> ve větě: <i>Prohlédli jsme si zámek a jeho park.</i>?', ['honosné sídlo', 'zařízení na zamykání dveří', 'uzavřená hra', 'pevný plot'], 'honosné sídlo', L('K zámku patří park.', 'Zámek je tu velká budova, ve které dřív bydlela šlechta.')),
      mc('Co znamená slovo <b>těžký</b> ve větě: <i>Měl těžký život.</i>?', ['obtížný', 's velkou hmotností', 'hustý', 'pomalý'], 'obtížný', L('Život nemá váhu.', 'Těžký život je obtížný život.')),
      mc('Co znamená <b>ostrá</b> ve spojení <i>ostrá kritika</i>?', ['tvrdá, nelítostná', 'řezající', 'červená', 'hlasitá'], 'tvrdá, nelítostná', L('Kritika nic neřeže.', 'Ostrá kritika je přísná a tvrdá.')),
    ],
    cards: [
      card('Jak poznáš význam slova?', 'Z celé věty', 'Zkus za slovo dosadit jiné. Když věta dává smysl, sedí to.'),
      card('Co je přenesený význam?', 'Slovo nemyslíme doslova', 'Ostrá kritika, těžký den.'),
      card('Co znamená těžký den?', 'obtížný den', 'Přenesený význam slova těžký.'),
      card('Kolo: tři významy', 'dopravní prostředek · část soutěže · kruh', 'Jedu na kole. Druhé kolo soutěže. Tančili v kole.'),
      card('Jednoznačné slovo', 'má jen jeden význam', 'Mikroskop, tramvaj, ředkvička.'),
      card('Mnohoznačné slovo', 'má víc významů', 'Hlava, list, koruna.'),
    ],
  },

  // ───────────────────────── 4.2 ─────────────────────────
  {
    id: '4.2', name: 'Synonyma a antonyma',
    steps: [
      step('Synonyma', 'Slova, která znamenají skoro totéž', [
        p('<b>Synonyma</b> jsou slova se stejným nebo velmi podobným významem: <b>auto – automobil</b>, <b>začít – zahájit</b>, <b>smutný – zarmoucený</b>.'),
        p('Dobré synonymum poznáš tak, že ho <b>dosadíš do věty</b>. Věta musí dávat stejný smysl a nesmí znít divně.'),
        box('Zkouška dosazením', [
          '<i>Po výletě byl <b>unavený</b>.</i> → <i>Po výletě byl <b>vyčerpaný</b>.</i> ✓ (stejný smysl)',
          '<i>Po výletě byl <b>unavený</b>.</i> → <i>Po výletě byl <b>smutný</b>.</i> ✗ (jiný smysl)',
        ]),
        trap('Slova se stejným významem se někdy liší <b>silou nebo stylem</b>. <i>Velký</i> a <i>obrovský</i> jsou podobná, ale obrovský je větší. <i>Umřít</i> a <i>skonat</i> znamenají totéž, ale skonat je slavnostní.'),
      ], [
        ex('synonymum', 'Najdi synonymum ke slovu <i>obrovský</i>: ohromný, drobný, nízký.', [['Které slovo znamená totéž co obrovský?', 'Ohromný.']], 'ohromný'),
      ]),
      step('Antonyma', 'Slova s opačným významem', [
        p('<b>Antonyma</b> jsou slova s <b>opačným významem</b>: <b>dlouhý – krátký</b>, <b>začátek – konec</b>, <b>přicházet – odcházet</b>.'),
        p('Pozor, protiklad často <b>závisí na větě</b>. U slova <b>těžký</b> to hned uvidíš:'),
        box('Slovo těžký má dva protiklady', [
          '<i>těžký kufr</i> → <b>lehký</b> kufr',
          '<i>těžký úkol</i> → <b>snadný</b> úkol',
        ]),
        mem(L('1. Nejdřív si ujasni, <b>jak</b> je slovo v té větě použité.', '2. Pak hledej opak <b>pro tuto větu</b>.')),
      ], [
        ex('antonymum', 'Najdi antonymum ke slovu <i>štědrý</i>: skoupý, bohatý, laskavý.', [['Jaký člověk je opakem štědrého?', 'Ten, kdo nerad dává: skoupý.']], 'skoupý'),
      ]),
    ],
    bank: [
      mc('Které slovo je synonymem ke slovu <b>obrovský</b>?', ['ohromný', 'nepatrný', 'mírný', 'hluboký'], 'ohromný', L('Obrovský = velmi velký.', 'Stejný význam má ohromný.')),
      mc('Které slovo je antonymem ke slovu <b>štědrý</b>?', ['skoupý', 'bohatý', 'laskavý', 'tichý'], 'skoupý', L('Štědrý rád dává.', 'Opačný je skoupý, který nerad dává.')),
      mc('Které slovo nahradí <b>unavený</b> beze změny smyslu: <i>Po výletě byl unavený.</i>?', ['vyčerpaný', 'smutný', 'rozzlobený', 'nemocný'], 'vyčerpaný', L('Unavený a vyčerpaný znamenají skoro totéž.', 'Ostatní slova mění smysl věty.')),
      mc('Které slovo je antonymem ke slovu <b>těžký</b> ve větě: <i>Zvedl těžký kufr.</i>?', ['lehký', 'snadný', 'hluboký', 'prudký'], 'lehký', L('Kufr se zvedá, těžký je ten s velkou váhou.', 'Opak je lehký.')),
      mc('Které slovo je antonymem ke slovu <b>těžký</b> ve větě: <i>Měl těžký úkol.</i>?', ['snadný', 'tmavý', 'hluboký', 'prudký'], 'snadný', L('Těžký úkol je obtížný.', 'Opak je snadný úkol.')),
      mc('Která dvojice jsou synonyma?', ['začít – zahájit', 'zima – léto', 'rychlý – tichý', 'jít – spát'], 'začít – zahájit', L('Začít a zahájit znamenají totéž.', 'Zima a léto jsou opaky.')),
      mc('Které sloveso je antonymem ke slovu <b>přicházet</b>?', ['odcházet', 'přijít', 'chodit', 'zůstat'], 'odcházet', L('Přicházíš k někomu.', 'Opak je odcházet.')),
      mc('Které slovo je synonymem ke slovu <b>kamarád</b>?', ['přítel', 'soused', 'učitel', 'host'], 'přítel', L('Kamarád a přítel znamenají skoro totéž.', 'Soused, učitel i host jsou jiné role.')),
    ],
    cards: [
      card('Co jsou synonyma?', 'slova se stejným významem', 'Auto – automobil.'),
      card('Co jsou antonyma?', 'slova s opačným významem', 'Dlouhý – krátký.'),
      card('Jak ověříš synonymum?', 'Dosadíš ho do věty', 'Smysl věty se nesmí změnit.'),
      card('Antonymum ke slovu těžký kufr', 'lehký', 'Záleží na větě: těžký úkol má opak snadný.'),
      card('Antonymum ke slovu štědrý', 'skoupý', 'Štědrý rád dává, skoupý nerad.'),
      card('Je velký a obrovský to samé?', 'Skoro, ale obrovský je větší', 'Synonyma se liší silou.'),
    ],
  },

  // ───────────────────────── 4.3 ─────────────────────────
  {
    id: '4.3', name: 'Vztahy mezi slovy',
    steps: [
      step('Nadřazená, podřazená, souřadná', 'Jak spolu souvisejí významy slov', [
        p('Slova se dají seřadit jako <b>rodina</b>. Je tam „šéf“, který zastřešuje ostatní, a „děti“, které se k němu hlásí.'),
        box('Strom slov', [
          '<b>nadřazené</b> slovo je obecnější: <b>ovoce</b>',
          '<b>podřazená</b> slova jsou jeho druhy: <b>jablko, hruška, švestka</b>',
          '<b>souřadná</b> slova jsou si rovna, jsou na stejné úrovni: <b>jablko – hruška – švestka</b>',
        ]),
        mem(L('Zkus větu: <i>X je druh Y.</i> Platí „jablko je druh ovoce“? Ano → <b>jablko</b> je podřazené, <b>ovoce</b> nadřazené.')),
      ], [
        ex('nadřazené slovo', 'Které slovo je nadřazené slovům <i>sobota, neděle, pondělí</i>?', [['Co jsou to všechno za druhy?', 'Dny.']], 'den'),
      ]),
      step('Co do řady nepatří', 'Hledání slova, které nezapadá', [
        p('Častá úloha: <i>Které slovo do řady nepatří?</i> Vždycky si najdi <b>společné nadřazené slovo</b> a podívej se, kdo z něj vypadává.'),
        box('Příklad', ['tulipán – růže – sedmikráska – <b>strom</b>', 'Tři slova jsou <b>květiny</b>, strom ne.']),
        trap('Pozor, jedna věc může patřit do <b>dvou</b> řad. <b>Pes</b> je zvíře i domácí mazlíček. Vždy se drž tvaru zadání.'),
      ], [
        ex('vyřaď', 'Které slovo nepatří do řady: <i>pila, kladivo, šroubovák, jablko</i>?', [['Co mají tři slova společného?', 'Jsou to nástroje.']], 'jablko'),
      ]),
    ],
    bank: [
      mc('Které slovo je <b>nadřazené</b> slovům <i>jablko, hruška, švestka</i>?', ['ovoce', 'zelenina', 'strom', 'koš'], 'ovoce', L('Všechno jsou druhy ovoce.', 'Ovoce je nadřazené.')),
      mc('Které slovo je <b>podřazené</b> slovu <b>nábytek</b>?', ['skříň', 'kuchyně', 'dřevo', 'dům'], 'skříň', L('Skříň je druh nábytku.', 'Ostatní slova nejsou druhy nábytku.')),
      mc('Která dvě slova jsou <b>souřadná</b>?', ['pes – kočka', 'pes – zvíře', 'pes – psí bouda', 'kočka – zvíře'], 'pes – kočka', L('Obě jsou druhy zvířat na stejné úrovni.', 'Zvíře je nadřazené.')),
      mc('Které slovo do řady <b>nepatří</b>: tulipán, růže, sedmikráska, strom?', ['strom', 'tulipán', 'růže', 'sedmikráska'], 'strom', L('Tři jsou květiny.', 'Strom ne.')),
      mc('Slovo <b>nástroj</b> je nadřazené slovům…', ['kladivo, šroubovák, pila', 'dům, škola, kostel', 'kladivo, truhla, stůl', 'strom, keř, tráva'], 'kladivo, šroubovák, pila', L('Všechno jsou nástroje.', 'Ostatní řady mají jiné nadřazené slovo.')),
      mc('Která dvojice je ve vztahu <b>nadřazené – podřazené</b>?', ['sport – fotbal', 'fotbal – hokej', 'míč – brankář', 'hřiště – zápas'], 'sport – fotbal', L('Fotbal je druh sportu.', 'Fotbal a hokej jsou souřadné.')),
      mc('Slovo <b>pomeranč</b> je vzhledem ke slovu <b>ovoce</b>…', ['podřazené', 'nadřazené', 'souřadné', 'příbuzné'], 'podřazené', L('Pomeranč je druh ovoce.', 'Je tedy podřazený.')),
      mc('Které slovo je nadřazené slovům <i>sobota, neděle, pondělí</i>?', ['den', 'týden', 'víkend', 'čas'], 'den', L('Všechno jsou dny.', 'Týden jsou dny dohromady, ne jejich druh.')),
    ],
    cards: [
      card('Nadřazené slovo', 'obecnější, zastřešuje druhy', 'Ovoce je nadřazené slovu jablko.'),
      card('Podřazené slovo', 'konkrétnější, je druhem', 'Jablko je podřazené slovu ovoce.'),
      card('Souřadná slova', 'jsou na stejné úrovni', 'Jablko – hruška – švestka.'),
      card('Jak ověříš nadřazenost?', 'Zkus větu „X je druh Y“', 'Jablko je druh ovoce.'),
      card('Nadřazené slovo k sobota, neděle, pondělí', 'den', 'Všechno jsou dny.'),
      card('Které slovo nepatří: tulipán, růže, strom?', 'strom', 'Ostatní jsou květiny.'),
    ],
  },

  // ───────────────────────── 4.4 ─────────────────────────
  {
    id: '4.4', name: 'Citové zabarvení',
    steps: [
      step('Neutrální a citově zabarvená slova', 'Slova, která něco cítí', [
        p('Některá slova jen <b>pojmenují</b> věc: <b>matka, pes, dům</b>. Jiná k tomu přidávají <b>cit</b>: <b>maminka, pejsek, domeček</b> (milé), nebo <b>hňup, ksicht</b> (hanlivé).'),
        box('Tři druhy', [
          '<b>neutrální</b> (bez citu): <i>matka, dům, pes, jíst</i>',
          '<b>kladně zabarvená</b> (milá, láskyplná): <i>maminka, domeček, pejsek, bráška</i>',
          '<b>záporně zabarvená</b> (hanlivá, hrubá): <i>hňup, žrát, ksicht</i>',
        ]),
        mem(L('Zeptej se: <b>Má to slovo nějakou náladu, nebo jen pojmenovává?</b> Pokud má, je citově zabarvené.')),
      ], [
        ex('citové zabarvení', 'Které slovo je citově zabarvené: <i>sestra, sestřička, žena</i>?', [['U kterého slova cítíš náklonnost?', 'Sestřička.']], 'sestřička'),
      ]),
      step('Zdrobněliny', 'Malé věci a milá slova', [
        p('<b>Zdrobnělina</b> je slovo, které říká, že něco je <b>malé</b> nebo že to máme rádi. Často má příponu <b>-ek, -ka, -ička, -ínek</b>.'),
        box('Zdrobněliny', ['dům → <b>domek</b>', 'ruka → <b>ručička</b>', 'strom → <b>stromek</b>', 'kámen → <b>kamínek</b>']),
        trap('Přípona sama nestačí. <b>Pes</b> není zdrobnělina, i když zní kratší. Zdrobnělina musí být <b>odvozená</b> od jiného slova: domek ← dům.'),
      ], [
        ex('zdrobnělina', 'Které slovo je zdrobnělina: <i>stolek, stůl, stolový</i>?', [['Které slovo znamená malý stůl?', 'Stolek.']], 'stolek'),
      ]),
    ],
    bank: [
      mc('Které slovo je zdrobnělina?', ['domek', 'dům', 'domovní', 'domácí'], 'domek', L('Domek je malý dům.', 'Ostatní slova zdrobnělina nejsou.')),
      mc('Které slovo vyjadřuje <b>záporný</b> vztah (je hanlivé)?', ['hňup', 'chlapec', 'kluk', 'pán'], 'hňup', L('Hňup je nadávka.', 'Ostatní slova jsou neutrální.')),
      mc('Které slovo je citově zabarvené?', ['maminka', 'matka', 'rodič', 'žena'], 'maminka', L('Maminka je láskyplné oslovení.', 'Matka, rodič a žena jen pojmenovávají.')),
      mc('Ve které větě je slovo použito s <b>kladným</b> zabarvením?', ['Babička nám upekla koláčky.', 'Ta stará bába zase nadává.', 'Ten hňup nic neumí.', 'Vyhnali ho z místnosti.'], 'Babička nám upekla koláčky.', L('Koláčky a babička jsou milá slova.', 'Ostatní věty jsou nepříjemné.')),
      mc('Která zdrobnělina je odvozena od slova <b>strom</b>?', ['stromek', 'stromový', 'stromořadí', 'stromovka'], 'stromek', L('Stromek je malý strom.', 'Ostatní slova mají jiný význam.')),
      mc('Které slovo <b>není</b> zdrobnělina?', ['pes', 'kamínek', 'ručička', 'stolek'], 'pes', L('Pes není malá podoba jiného slova.', 'Ostatní jsou zdrobněliny od slov kámen, ruka, stůl.')),
      mc('Která dvojice je ve vztahu <b>neutrální – citově zabarvené</b>?', ['jíst – baštit', 'jíst – pít', 'dům – komín', 'pes – kočka'], 'jíst – baštit', L('Baštit je expresivní, hovorové.', 'Ostatní dvojice nejsou ve stejném vztahu.')),
      mc('Slovo <b>bráška</b> vyjadřuje…', ['láskyplný vztah', 'nepřátelství', 'úřední styl', 'odborný pojem'], 'láskyplný vztah', L('Bráška je zdrobnělina s kladným zabarvením.', 'Říkáme ho s láskou.')),
    ],
    cards: [
      card('Neutrální slovo', 'jen pojmenuje věc', 'Matka, pes, dům.'),
      card('Citově zabarvené slovo', 'přidává cit', 'Maminka (milé), hňup (hanlivé).'),
      card('Zdrobnělina', 'něco malého nebo milého', 'Dům → domek.'),
      card('Je pes zdrobnělina?', 'Ne', 'Není odvozen z jiného slova.'),
      card('Které slovo je hanlivé?', 'hňup', 'Je to nadávka.'),
      card('Co znamená bráška?', 'bratr, říkáme to s láskou', 'Zdrobnělina s kladným zabarvením.'),
    ],
  },

  // ───────────────────────── 4.5 ─────────────────────────
  {
    id: '4.5', name: 'Frazémy, přísloví, pranostiky',
    steps: [
      step('Frazémy', 'Rčení, která nemyslíme doslova', [
        p('<b>Frazém</b> (rčení) je pevné spojení slov, které znamená <b>něco jiného</b>, než říká doslova. Proto je nemůžeš přeložit slovo od slova. Musíš znát, nebo odhadnout, co znamenají jako celek.'),
        box('Nejčastější rčení', [
          '<b>být v sedmém nebi</b> = být velmi šťastný',
          '<b>sedět jako na trní</b> = být nervózní, nemít klid',
          '<b>dělat z komára velblouda</b> = zveličovat',
          '<b>ani muk</b> = vůbec nic neříct',
          '<b>jít s kůží na trh</b> = riskovat',
          '<b>mít hlavu v oblacích</b> = být zasněný, nevnímat okolí',
        ]),
        mem(L('Když rčení neznáš, představ si <b>situaci</b>, ve které by ho někdo řekl. Nesmysl obvykle znamená, že je to přeneseně.')),
      ], [
        ex('význam rčení', 'Co znamená <i>dělat z komára velblouda</i>?', [['Komár je malý, velbloud velký. Co se s malou věcí děje?', 'Zveličuje se.']], 'zveličovat'),
      ]),
      step('Přísloví', 'Stručná životní moudra', [
        p('<b>Přísloví</b> je krátká věta, která něco radí nebo o něčem poučuje. Často se <b>rýmuje</b>.'),
        box('Přísloví, která se hodí znát', [
          '<b>Kdo jinému jámu kopá, sám do ní padá.</b> (zlo se vrací)',
          '<b>Ranní ptáče dál doskáče.</b> (kdo vstává brzy, dosáhne víc)',
          '<b>Dvakrát měř, jednou řež.</b> (nejdřív si vše promysli)',
          '<b>Všude dobře, doma nejlépe.</b> (domov je nejhezčí)',
          '<b>Konec dobrý, všechno dobré.</b> (když to dobře skončí, vše je vyřešené)',
        ]),
        sub('Doplň chybějící část'),
        p('Úloha často zní: <i>Doplň přísloví: Kdo jinému jámu kopá, ______.</i> Pomůže ti <b>rým</b> a smysl věty.'),
      ], [
        ex('doplň přísloví', 'Doplň přísloví: <i>Ranní ptáče ______.</i>', [['Co ptáče udělá, když vstane brzy?', 'Dál doskáče.']], 'dál doskáče'),
      ]),
      step('Pranostiky', 'Lidová předpověď počasí', [
        p('<b>Pranostika</b> je lidové pravidlo o počasí nebo o ročních dobách. Mnohé jsou vázané na určitý den nebo měsíc.'),
        box('Pranostiky', [
          '<b>Únor bílý, pole sílí.</b> (sníh v únoru je dobrý pro úrodu)',
          '<b>Březen, za kamna vlezem.</b> (na jaře bývá ještě zima)',
          '<b>Svatá Anna, chladna z rána.</b> (v červenci začínají chladnější rána)',
        ]),
      ], [
        ex('doplň pranostiku', 'Doplň: <i>Březen, za kamna ______.</i>', [['Co se rýmuje s „březen“?', 'Vlezem (zahřát se u kamen).']], 'vlezem'),
      ]),
    ],
    bank: [
      mc('Co znamená rčení <b>být v sedmém nebi</b>?', ['být velmi šťastný', 'létat v letadle', 'být bázlivý', 'mít vysoké číslo'], 'být velmi šťastný', L('Sedmé nebe je nejvyšší štěstí.', 'Rčení se nemyslí doslova.')),
      mc('Doplň přísloví: <i>Kdo jinému jámu kopá, ______.</i>', ['sám do ní padá', 'ten se nahoru dostane', 'brzy zmoudří', 'nemusí se bát'], 'sám do ní padá', L('Zlo se vrací.', 'Doplníme: sám do ní padá.')),
      mc('Co znamená <b>dělat z komára velblouda</b>?', ['zveličovat', 'lhát', 'bát se', 'schovávat se'], 'zveličovat', L('Z malé věci děláme velkou.', 'Tedy zveličujeme.')),
      mc('Doplň přísloví: <i>Ranní ptáče ______.</i>', ['dál doskáče', 'brzy zajde', 'dobře zpívá', 'málo vidí'], 'dál doskáče', L('Kdo vstává brzy, dosáhne víc.', 'Správně: dál doskáče.')),
      mc('Která situace odpovídá příslovi <b>Dvakrát měř, jednou řež</b>?', ['Před rozhodnutím se vyplatí vše dobře promyslet.', 'Řezat je lepší dvakrát.', 'Rychlost je důležitější než přesnost.', 'Měřit nikdy není třeba.'], 'Před rozhodnutím se vyplatí vše dobře promyslet.', L('Nejdřív přeměř, pak řež.', 'Znamená to dobře si vše rozmyslet.')),
      mc('Doplň pranostiku: <i>Březen, za kamna ______.</i>', ['vlezem', 'vlezu', 'jdem', 'sedíme'], 'vlezem', L('Rýmuje se: březen – vlezem.', 'Znamená to, že na jaře ještě bývá zima.')),
      mc('Ve které větě je rčení <b>sedět jako na trní</b> použito správně?', ['Před vyhlášením výsledků seděla jako na trní.', 'Na zahradě seděla jako na trní a odpočívala.', 'Seděli jako na trní v teple a klidu.', 'Seděl jako na trní u své oblíbené hry.'], 'Před vyhlášením výsledků seděla jako na trní.', L('Sedět jako na trní znamená být nervózní.', 'Nervózní je ten, kdo čeká na výsledek.')),
      mc('Které rčení znamená <b>nic neříkat</b>?', ['ani muk', 'jít s kůží na trh', 'mít hlavu v oblacích', 'padnout jako ulité'], 'ani muk', L('Muknout znamená vydat hlásku.', '„Ani muk“ je zůstat potichu.')),
    ],
    cards: [
      card('Frazém (rčení)', 'pevné spojení, které nemyslíme doslova', 'Být v sedmém nebi = být šťastný.'),
      card('Sedět jako na trní', 'být nervózní', 'Nemít klid.'),
      card('Dělat z komára velblouda', 'zveličovat', 'Malá věc se zdá velká.'),
      card('Kdo jinému jámu kopá…', 'sám do ní padá', 'Zlo se vrací.'),
      card('Ranní ptáče…', 'dál doskáče', 'Kdo vstává brzy, dosáhne víc.'),
      card('Březen, za kamna…', 'vlezem', 'Na jaře ještě bývá zima.'),
      card('Co je pranostika?', 'lidové pravidlo o počasí', 'Únor bílý, pole sílí.'),
    ],
  },

  // ───────────────────────── 4.6 ─────────────────────────
  {
    id: '4.6', name: 'Stavba a tvoření slov',
    steps: [
      step('Z čeho se slovo skládá', 'Předpona, kořen, přípona', [
        p('Většina slov se skládá z částí. <b>Kořen</b> nese hlavní význam. <b>Předpona</b> stojí před ním a <b>přípona</b> za ním.'),
        box('Rozklad slov', [
          '<b>přejezd</b> = <b>pře-</b> (předpona) + <b>jezd</b> (kořen)',
          '<b>školák</b> = <b>škol</b> (kořen) + <b>-ák</b> (přípona)',
          '<b>bezdomovec</b> = <b>bez-</b> + <b>dom</b> + <b>-ov-</b> + <b>-ec</b>',
        ]),
        mem(L('Kořen najdeš tak, že vymyslíš <b>další příbuzná slova</b>. Co mají všechna společné, je kořen.')),
      ], [
        ex('stavba slova', 'Urči předponu a kořen slova <i>dopis</i>.', [['Co je na začátku slova a co zbude?', 'Předpona do-, kořen pis.']], 'do- + pis'),
      ]),
      step('Slova příbuzná', 'Stejný kořen, podobný význam', [
        p('<b>Příbuzná</b> slova mají <b>stejný kořen</b> a příbuzný význam: <b>les, lesní, lesník, polesí</b>.'),
        trap('Nespoléhej na podobnost. <b>Vodník</b> je od <b>voda</b>, ale <b>vodítko</b> je od <b>vodit</b>. Slova vypadají stejně, ale příbuzná nejsou.'),
        p('Při změně kořene se mohou hlásky měnit: <b>noha – nožka</b>, <b>ruka – ručka</b>. Pořád je to jeden kořen.'),
      ], [
        ex('příbuzná slova', 'Které slovo <b>není</b> příbuzné se slovem <i>voda</i>: vodní, vodník, vodítko?', [['Od čeho je vodítko?', 'Od slovesa vodit, ne od vody.']], 'vodítko'),
      ]),
      step('Hlásky a slabiky', 'Slovo, slabika, hláska, písmeno', [
        p('Slovo má <b>písmena</b> (ta vidíš), <b>hlásky</b> (ty slyšíš) a <b>slabiky</b> (ty vyslovíš na jeden nádech).'),
        box('Co si pamatovat', [
          '<b>ch</b> se píše dvěma písmeny, ale je to jen <b>jedna hláska</b>: <i>chata</i> má 5 písmen a <b>4 hlásky</b> (ch-a-t-a).',
          '<b>ou, au, eu</b> jsou <b>dvojhlásky</b> a tvoří jednu slabiku: <i>louka</i> = <b>2 slabiky</b> (lou-ka).',
          '<b>r a l</b> mohou být samy slabikou: <i>vlk</i> = <b>1 slabika</b>, <i>prst</i> = 1 slabika.',
        ]),
        mem(L('Počet slabik = počet samohlásek (a, e, i, o, u) a dvojhlásek + slabikotvorné r, l.')),
      ], [
        ex('slabiky', 'Kolik slabik má slovo <i>louka</i>?', [['Je v něm samohláska, nebo dvojhláska?', 'Dvojhláska ou je jedna slabika, takže lou-ka jsou dvě slabiky.']], '2'),
      ]),
    ],
    bank: [
      mc('Který je <b>kořen</b> slova <b>zahradník</b>?', ['hrad', 'za', 'nik', 'zahrad'], 'hrad', L('Zahrada, zahradník, zahradnice mají společné hrad.', 'Za- je předpona, -ník přípona.')),
      mc('Které slovo <b>není</b> příbuzné se slovem <b>voda</b>?', ['vodítko', 'vodní', 'vodník', 'rozvodnit'], 'vodítko', L('Vodítko je od slovesa vodit.', 'Ostatní jsou od slova voda.')),
      mc('Kolik slabik má slovo <b>vlk</b>?', ['jedna', 'dvě', 'tři', 'žádná'], 'jedna', L('L je slabikotvorné.', 'Slovo vlk má jednu slabiku.')),
      mc('Kolik hlásek má slovo <b>chata</b>?', ['čtyři', 'pět', 'tři', 'šest'], 'čtyři', L('Ch je jedna hláska.', 'ch – a – t – a.')),
      mc('Jaká je předpona ve slově <b>přejezd</b>?', ['pře-', 'ře-', 'přej-', 'jezd-'], 'pře-', L('Za předponou je kořen jezd.', 'Správně pře-.')),
      mc('Slovo <b>učitelka</b> se skládá z kořene <b>uč</b> a…', ['přípon -itel- a -ka', 'předpony u- a přípony -čitelka', 'předpony uč- a přípony -itelka', 'dvou kořenů, uč a telka'], 'přípon -itel- a -ka', L('Uč je kořen.', 'Za ním přicházejí přípony.')),
      mc('Kolik slabik má slovo <b>louka</b>?', ['dvě', 'tři', 'jedna', 'čtyři'], 'dvě', L('Ou je dvojhláska = jedna slabika.', 'lou-ka.')),
      mc('Které slovo je příbuzné se slovem <b>les</b>?', ['lesník', 'lest', 'lesk', 'leštit'], 'lesník', L('Lesník pracuje v lese.', 'Ostatní slova mají jiný kořen.')),
    ],
    cards: [
      card('Kořen', 'hlavní část slova s významem', 'Škol-ák, škol-ní, škol-a.'),
      card('Předpona', 'část před kořenem', 'Pře-jezd.'),
      card('Přípona', 'část za kořenem', 'Škol-ák.'),
      card('Příbuzná slova', 'mají stejný kořen', 'Les, lesník, lesní.'),
      card('Je vodítko příbuzné se slovem voda?', 'Ne', 'Je od slovesa vodit.'),
      card('Kolik slabik má louka?', 'Dvě', 'Ou je dvojhláska, tvoří jednu slabiku.'),
      card('Je ch jedna hláska?', 'Ano', 'Chata má 4 hlásky a 5 písmen.'),
    ],
  },
];
