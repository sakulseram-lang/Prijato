// Modulové testy z češtiny, moduly 4–6. Úlohy, básně a texty jsou naše, ne z testů Cermatu.
import type { TestDef } from '@/lib/engine/grade';
import { tMc, tTxt, tYn } from './build';
import { bq, tbl, L } from './build';

const note = (n: number) => `Test z modulu, ${n} bodů. Výběr, ANO/NE a doplnění. Doporučení: pod polovinou bodů si zopakuj lekce, ve kterých jsi chyboval.`;
const stmt = (t: string) => `<b>Tvrzení:</b> ${t}`;

/* ───────── Modul 4 · Slovní zásoba a stavba slova (15 b) ───────── */
const cj4: TestDef = {
  key: 'cj4', num: '4', name: 'Slovní zásoba a stavba slova', full: 'Test z modulu Slovní zásoba a stavba slova', col: '#DC2626', min: 20, note: note(15), fixed: false,
  tasks: [
    tMc({ id: 'A1', les: 'c4.1', topic: 'Význam slova', q: 'Ve které větě má slovo <b>kolo</b> jiný význam než ve zbylých třech?', exp: 'V první větě je kolo část soutěže, ve zbylých je to dopravní prostředek.' },
      ['Hraje se druhé kolo turnaje.', 'Jedu do školy na kole.', 'Opravil jsem poškozené kolo.', 'Koupili mu nové kolo k narozeninám.'], 'Hraje se druhé kolo turnaje.'),
    tMc({ id: 'A2', les: 'c4.1', topic: 'Přenesený význam', q: 'Ve které větě je slovo <b>těžký</b> použito přeneseně?', exp: 'Těžký den je obtížný den, kufr váží.' },
      ['Zvedl jsem těžký kufr.', 'Měl za sebou těžký den.', 'Nesl těžká vědra.', 'Pytel byl moc těžký.'], 'Měl za sebou těžký den.'),
    tMc({ id: 'A3', les: 'c4.2', topic: 'Synonyma', q: 'Které slovo je synonymem ke slovu <b>obrovský</b>?', exp: 'Ohromný znamená totéž.' }, ['ohromný', 'nepatrný', 'mírný', 'hluboký'], 'ohromný'),
    tMc({ id: 'A4', les: 'c4.2', topic: 'Antonyma', q: 'Které slovo je antonymem ke slovu <b>štědrý</b>?', exp: 'Štědrý rád dává, skoupý nerad.' }, ['skoupý', 'bohatý', 'laskavý', 'tichý'], 'skoupý'),
    tMc({ id: 'B1', les: 'c4.3', topic: 'Nadřazená slova', q: 'Které slovo je <b>nadřazené</b> slovům <i>skříň, stůl, židle</i>?', exp: 'Skříň, stůl i židle jsou druhy nábytku.' }, ['nábytek', 'dům', 'dřevo', 'pokoj'], 'nábytek'),
    tMc({ id: 'B2', les: 'c4.3', topic: 'Co nepatří do řady', q: 'Které slovo do řady <b>nepatří</b>: <i>pila, kladivo, šroubovák, jablko</i>?', exp: 'Tři slova jsou nástroje, jablko je ovoce.' }, ['pila', 'kladivo', 'šroubovák', 'jablko'], 'jablko', true),
    tMc({ id: 'C1', les: 'c4.4', topic: 'Zdrobněliny', q: 'Které slovo je zdrobnělina?', exp: 'Domek je malý dům.' }, ['domek', 'dům', 'domovní', 'domácí'], 'domek'),
    tMc({ id: 'C2', les: 'c4.4', topic: 'Citové zabarvení', q: 'Které slovo je <b>citově zabarvené</b> (láskyplné)?', exp: 'Maminka je láskyplná. Matka, rodič, žena jen pojmenovávají.' }, ['maminka', 'matka', 'rodič', 'žena'], 'maminka'),
    tMc({ id: 'D1', les: 'c4.5', topic: 'Frazémy', q: 'Co znamená rčení <b>být v sedmém nebi</b>?', exp: 'Znamená to být velmi šťastný.' }, ['být velmi šťastný', 'létat v letadle', 'být bázlivý', 'mít vysoké číslo'], 'být velmi šťastný'),
    tTxt({ id: 'D2', les: 'c4.5', topic: 'Přísloví', q: 'Doplň přísloví: <i>Ranní ptáče ______.</i>', exp: 'Ranní ptáče dál doskáče.' }, ['dál doskáče', 'dal doskáče', 'dál doskáče.']),
    tMc({ id: 'G1', les: 'c4.1', topic: 'Mnohoznačnost', q: 'Které slovo je <b>jednoznačné</b>?', exp: 'Mikroskop je jen přístroj. Ostatní slova mají víc významů.' }, ['mikroskop', 'kolo', 'list', 'hlava'], 'mikroskop'),
    tYn({ id: 'E1', les: 'c4.6', topic: 'Slabiky', q: stmt('Slovo <i>louka</i> má dvě slabiky.'), exp: 'Ano, dvojhláska ou tvoří jednu slabiku: lou-ka.' }, 'A'),
    tYn({ id: 'E2', les: 'c4.6', topic: 'Hlásky', q: stmt('Slovo <i>chata</i> má čtyři hlásky.'), exp: 'Ano, ch je jedna hláska: ch-a-t-a.' }, 'A'),
    tYn({ id: 'E3', les: 'c4.6', topic: 'Příbuzná slova', q: stmt('Slovo <i>vodítko</i> je příbuzné se slovem <i>voda</i>.'), exp: 'Ne, vodítko je od slovesa vodit.' }, 'N'),
    tYn({ id: 'E4', les: 'c4.6', topic: 'Stavba slova', q: stmt('Předpona ve slově <i>přejezd</i> je <i>ře-</i>.'), exp: 'Ne, předpona je pře-.' }, 'N'),
    tTxt({ id: 'F1', les: 'c4.6', topic: 'Kořen', q: 'Napiš <b>kořen</b> slova <i>lesník</i>.', exp: 'Příbuzná slova les, lesní, lesník, polesí mají společné <b>les</b>. -ník je přípona.' }, ['les']),
    tMc({ id: 'F2', les: 'c4.6', topic: 'Slabiky', q: 'Kolik slabik má slovo <b>vlk</b>?', exp: 'L je slabikotvorné, slovo má jednu slabiku.' }, ['jedna', 'dvě', 'tři', 'žádná'], 'jedna'),
  ],
};

/* ───────── Modul 5 · Literatura (15 b) ───────── */
const cj5: TestDef = {
  key: 'cj5', num: '5', name: 'Literatura', full: 'Test z modulu Literatura', col: '#DC2626', min: 20, note: note(15), fixed: false,
  tasks: [
    tMc({ id: 'A1', les: 'c5.1', topic: 'Rýmové schéma', q: 'Urči rýmové schéma. Poslední slova veršů jsou: <i>den, sen, noc, moc</i>.', exp: 'Rýmují se dvojice hned po sobě: aabb (sdružený rým).' }, ['aabb', 'abab', 'abba', 'abcb'], 'aabb'),
    tMc({ id: 'A2', les: 'c5.1', topic: 'Rýmové schéma', q: 'Urči rýmové schéma. Poslední slova veršů jsou: <i>pole, voda, dole, svoboda</i>.', exp: 'První se rýmuje se třetím a druhý se čtvrtým: abab (střídavý rým).' }, ['abab', 'aabb', 'abba', 'abcb'], 'abab'),
    tMc({ id: 'A3', les: 'c5.1', topic: 'Rýmové schéma', q: 'Urči rýmové schéma. Poslední slova veršů jsou: <i>hrad, ticho, břicho, sad</i>.', exp: 'První s posledním, druhý se třetím: abba (obkročný rým).' }, ['abba', 'aabb', 'abab', 'abcb'], 'abba'),
    tYn({ id: 'B1', les: 'c5.1', topic: 'Rým', q: stmt('Slova <i>les</i> a <i>ples</i> se rýmují.'), exp: 'Ano, mají stejný zvuk na konci.' }, 'A'),
    tYn({ id: 'B2', les: 'c5.1', topic: 'Verš', q: stmt('Verš je skupina několika řádků básně.'), exp: 'Ne, verš je jeden řádek. Skupina veršů je sloka.' }, 'N'),
    tYn({ id: 'B3', les: 'c5.1', topic: 'Sloka', q: stmt('Sloka je v básni něco jako odstavec.'), exp: 'Ano, sloka je skupina veršů.' }, 'A'),
    tYn({ id: 'B4', les: 'c5.1', topic: 'Rým', q: stmt('Slova <i>strom</i> a <i>dům</i> se rýmují.'), exp: 'Ne, mají jiný konec.' }, 'N'),
    tMc({ id: 'C1', les: 'c5.2', topic: 'Přirovnání', q: 'Ve které větě je <b>přirovnání</b>?', exp: 'Jen ve větě se slovem jako.' }, ['Byl silný jako medvěd.', 'Slunce se usmívá.', 'Čekám věčnost.', 'Jsou tu noc a den.'], 'Byl silný jako medvěd.'),
    tMc({ id: 'C2', les: 'c5.2', topic: 'Personifikace', q: 'Ve které větě je <b>personifikace</b>?', exp: 'Vyprávět umí jen člověk, hodiny dostaly lidskou schopnost.' }, ['Hodiny tiše vyprávěly o minulosti.', 'Byl rychlý jako střela.', 'Je tu zima a teplo zároveň.', 'Čekal jsem věčnost.'], 'Hodiny tiše vyprávěly o minulosti.'),
    tMc({ id: 'C3', les: 'c5.2', topic: 'Metafora', q: 'Ve které větě je <b>metafora</b>?', exp: 'Louka je tu nazvána zeleným kobercem, bez slova jako.' }, ['Louka byla zelený koberec.', 'Louka byla zelená jako koberec.', 'Louka byla velká.', 'Louka byla na jaře plná květin.'], 'Louka byla zelený koberec.'),
    tMc({ id: 'C4', les: 'c5.2', topic: 'Kontrast', q: 'Co je <i>Den byl světlý, noc černá</i>?', exp: 'Světlý a černý jsou protiklady, je to kontrast.' }, ['kontrast', 'přirovnání', 'metafora', 'personifikace'], 'kontrast'),
    tMc({ id: 'D1', les: 'c5.3', topic: 'Žánr', q: 'Který žánr vypráví o zvířatech, která jednají jako lidé, a končí poučením?', exp: 'Je to bajka.' }, ['bajka', 'báseň', 'komedie', 'legenda'], 'bajka'),
    tMc({ id: 'D2', les: 'c5.3', topic: 'Literární druh', q: 'Který literární druh <b>vypráví příběh</b>?', exp: 'Příběh vypráví epika.' }, ['epika', 'lyrika', 'drama', 'reklama'], 'epika'),
    tMc({ id: 'D3', les: 'c5.3', topic: 'Umělecký × neumělecký', q: 'Který text je <b>neumělecký</b>?', exp: 'Návod informuje, ostatní texty jsou umělecké.' }, ['návod k použití', 'pohádka', 'báseň', 'povídka'], 'návod k použití'),
    tMc({ id: 'E1', les: 'c5.4', topic: 'Nálada básně', q: `${bq(L('Venku pořád prší, prší,', 'nikdo ke mně nepospíší.', 'Chybí mi tvůj milý hlas,', 'tak pomalu plyne čas.'))}Jaká je nálada básně?`, exp: 'Prší, nikdo nepřijde a chybí hlas. Nálada je smutná.' }, ['smutná', 'veselá', 'vzteklá', 'slavnostní'], 'smutná'),
    tMc({ id: 'E2', les: 'c5.4', topic: 'Téma básně', q: `${bq(L('Venku pořád prší, prší,', 'nikdo ke mně nepospíší.', 'Chybí mi tvůj milý hlas,', 'tak pomalu plyne čas.'))}O čem báseň je?`, exp: 'Je o samotě a stesku po někom.' }, ['o samotě a stesku', 'o radosti z léta', 'o cestě vlakem', 'o hádce'], 'o samotě a stesku'),
    tMc({ id: 'E3', les: 'c5.4', topic: 'Vypravěč', q: 'Kdo vypráví: <i>Šel jsem po cestě a slyšel jsem ptáky.</i>?', exp: 'Šel jsem, slyšel jsem: vypravěč v 1. osobě.' }, ['vypravěč v 1. osobě', 'vypravěč ve 3. osobě', 'žádný vypravěč', 'dva vypravěči'], 'vypravěč v 1. osobě'),
  ],
};

/* ───────── Modul 6 · Práce s textem (30 b) ───────── */
const T_A = bq('Zimní stadion je otevřený každý den od 9 do 20 hodin. Bruslit mohou děti i dospělí. Děti do 6 let musí mít helmu. Půjčovna bruslí je v přízemí a vstupné platí na dvě hodiny.');
const T_B = bq('Včely jsou důležité pro přírodu, protože opylují rostliny. Včelař může z jednoho úlu získat za sezonu i čtyřicet kilogramů medu. Podle některých odborníků včel ubývá kvůli používání postřiků.');
const T_C = bq('Nové muzeum otevřeli v sobotu. Vstupné pro děti je 40 Kč. Podle ředitele muzeum navštíví ročně až sto tisíc lidí. Je možné, že se brzy rozšíří o další sál.');
const T_D = bq('Každý rok se v Česku vyhodí tuny jídla, které bylo ještě poživatelné. Přitom stačí plánovat nákupy, správně jídlo skladovat a zbytky využít. Tak ušetříme peníze i přírodu.');
const KROUZKY = tbl([['Kroužek', 'Den', 'Čas', 'Cena za pololetí'], ['Plavání', 'pondělí', '16:00–17:00', '900 Kč'], ['Šachy', 'středa', '15:00–16:30', '600 Kč'], ['Kreslení', 'pátek', '14:30–16:00', '700 Kč']]) + '<div style="font-size:15px;margin:0 0 8px">* Za druhého sourozence se platí o 10 % méně.</div>';
const rd = (b: string[]) => b.join('<br>');

const cj6: TestDef = {
  key: 'cj6', num: '6', name: 'Práce s textem', full: 'Test z modulu Práce s textem', col: '#DC2626', min: 40, note: note(30), fixed: false,
  tasks: [
    tYn({ id: 'A1', les: 'c6.1', topic: 'Co vyplývá', q: `${T_A}${stmt('Z textu vyplývá, že na stadionu mohou bruslit i dospělí.')}`, exp: 'Ano, bruslit mohou děti i dospělí.' }, 'A'),
    tYn({ id: 'A2', les: 'c6.1', topic: 'Co vyplývá', q: `${T_A}${stmt('Z textu vyplývá, že helmu musí mít všechny děti.')}`, exp: 'Ne, helmu musí mít jen děti do 6 let.' }, 'N'),
    tYn({ id: 'A3', les: 'c6.1', topic: 'Co vyplývá', q: `${T_A}${stmt('Z textu vyplývá, že stadion je otevřený i o víkendu.')}`, exp: 'Ano, je otevřený každý den.' }, 'A'),
    tYn({ id: 'A4', les: 'c6.1', topic: 'Co vyplývá', q: `${T_A}${stmt('Z textu vyplývá, že půjčovna bruslí je v prvním patře.')}`, exp: 'Ne, je v přízemí.' }, 'N'),
    tYn({ id: 'B1', les: 'c6.1', topic: 'Co vyplývá', q: `${T_B}${stmt('Z textu vyplývá, že včely opylují rostliny.')}`, exp: 'Ano, je to v první větě.' }, 'A'),
    tYn({ id: 'B2', les: 'c6.1', topic: 'Co vyplývá', q: `${T_B}${stmt('Z textu vyplývá, že včely nelze chovat v úlech.')}`, exp: 'Ne, text mluví o včelaři a úlu.' }, 'N'),
    tYn({ id: 'B3', les: 'c6.1', topic: 'Co vyplývá', q: `${T_B}${stmt('Z textu vyplývá, že jeden úl může za sezonu dát čtyřicet kilogramů medu.')}`, exp: 'Ano, je tam „i čtyřicet kilogramů“.' }, 'A'),
    tYn({ id: 'B4', les: 'c6.1', topic: 'Co vyplývá', q: `${T_B}${stmt('Z textu vyplývá, že včely už z přírody úplně zmizely.')}`, exp: 'Ne, text říká jen, že jich ubývá.' }, 'N'),
    tYn({ id: 'C1', les: 'c6.2', topic: 'Fakt a domněnka', q: `${T_C}${stmt('Věta „Nové muzeum otevřeli v sobotu.“ je v textu předložena jako fakt.')}`, exp: 'Ano, je to údaj, který se dá ověřit.' }, 'A'),
    tYn({ id: 'C2', les: 'c6.2', topic: 'Fakt a domněnka', q: `${T_C}${stmt('Věta „Vstupné pro děti je 40 Kč.“ je v textu předložena jako fakt.')}`, exp: 'Ano, je to údaj o ceně.' }, 'A'),
    tYn({ id: 'C3', les: 'c6.2', topic: 'Fakt a domněnka', q: `${T_C}${stmt('Věta „Muzeum navštíví ročně až sto tisíc lidí.“ je v textu předložena jako fakt.')}`, exp: 'Ne, je to odhad ředitele (podle ředitele).' }, 'N'),
    tYn({ id: 'C4', les: 'c6.2', topic: 'Fakt a domněnka', q: `${T_C}${stmt('Věta „Muzeum se brzy rozšíří o další sál.“ je v textu předložena jako fakt.')}`, exp: 'Ne, text říká jen „je možné“.' }, 'N'),
    tMc({ id: 'D1', les: 'c6.3', topic: 'Nadpis', q: `${T_D}Který nadpis se k textu hodí nejlíp?`, exp: 'Nadpis shrnuje celý text: jak neplýtvat jídlem.' }, ['Jak neplýtvat jídlem', 'Nákupy', 'Peníze a příroda', 'Skladování ledniček'], 'Jak neplýtvat jídlem'),
    tMc({ id: 'D2', les: 'c6.3', topic: 'Účel textu', q: 'Jaký je <b>účel</b> textu: <i>Vyzkoušejte nový jogurt! Jen tento týden o 20 % levněji!</i>?', exp: 'Je to reklama, chce přesvědčit ke koupi.' }, ['přesvědčit ke koupi', 'informovat o zprávách', 'poradit postup', 'pobavit'], 'přesvědčit ke koupi'),
    tMc({ id: 'D3', les: 'c6.3', topic: 'Postoj autora', q: 'Jaký postoj má autor: <i>Konečně se městu povedl park, který opravdu stojí za návštěvu.</i>?', exp: 'Slova konečně a stojí za návštěvu ukazují nadšení.' }, ['nadšený', 'kritický', 'neutrální', 'nepřátelský'], 'nadšený'),
    tMc({ id: 'D4', les: 'c6.3', topic: 'Účel textu', q: 'Jaký je <b>účel</b> textu: <i>Nejdřív nastavte teplotu, potom stiskněte tlačítko Start.</i>?', exp: 'Radí, jak postupovat. Je to návod.' }, ['poradit, jak postupovat', 'přesvědčit', 'pobavit', 'informovat o události'], 'poradit, jak postupovat'),
    tMc({ id: 'D5', les: 'c6.3', topic: 'Oslovení čtenáře', q: 'Která věta se <b>přímo obrací na čtenáře</b>?', exp: 'Otázka Víte, že…? oslovuje čtenáře.' }, ['Víte, že každý z nás vyhodí ročně přes půl tuny odpadu?', 'Voda vře při sto stupních.', 'Země obíhá kolem Slunce.', 'Praha je hlavní město.'], 'Víte, že každý z nás vyhodí ročně přes půl tuny odpadu?'),
    tMc({ id: 'E1', les: 'c6.4', topic: 'Řazení textu', pts: 3, q: `Seřaďte části textu tak, aby na sebe navazovaly.${bq(rd(['A) Tak se rodí každá řeka.', 'B) Z pramene vzniká potok, který stéká do údolí.', 'C) V horách si voda hledá cestu pod povrchem.', 'D) Z mraků začne pršet a voda vsakuje do země.', 'E) Na jednom místě vyvěrá jako malý pramen.']))}`, exp: 'Nejdřív prší (D), voda jde pod povrch (C), vyvěrá (E), potok (B), závěr (A).' },
      ['D, C, E, B, A', 'D, E, C, B, A', 'C, D, E, B, A', 'D, C, B, E, A'], 'D, C, E, B, A'),
    tMc({ id: 'E2', les: 'c6.4', topic: 'Řazení textu', pts: 3, q: `Seřaďte části textu tak, aby na sebe navazovaly.${bq(rd(['A) Zvedla ji a odnesla na policii.', 'B) Majitelka se pak ozvala a Tereze poděkovala.', 'C) Na lavičce ležela zapomenutá taška.', 'D) Ve čtvrtek se Tereza procházela po parku.', 'E) Všimla si jí hned, jak došla k jezírku.']))}`, exp: 'Začíná Tereza v parku (D), taška (C), všimla si jí (E), zvedla ji (A), majitelka poděkovala (B).' },
      ['D, C, E, A, B', 'D, E, C, A, B', 'C, D, E, A, B', 'D, C, E, B, A'], 'D, C, E, A, B'),
    tMc({ id: 'F1', les: 'c6.5', topic: 'Odkazy', q: 'Karel pomáhal Janě s úkolem, protože jí matematika nešla. Komu matematika nešla?', exp: 'Jí odkazuje na Janu.' }, ['Janě', 'Karlovi', 'oběma', 'učiteli'], 'Janě'),
    tMc({ id: 'F2', les: 'c6.5', topic: 'Postavy', q: 'Jiří je bratr Markéty. Markéta je dcera Hany. Kdo je Hana Jiřímu?', exp: 'Jiří je bratr Markéty, tedy také syn Hany. Hana je jeho matka.' }, ['matka', 'teta', 'sestra', 'babička'], 'matka'),
    tMc({ id: 'F3', les: 'c6.5', topic: 'Odkazy', q: 'Na co se vztahuje slovo <b>který</b> ve větě: <i>Mluvil o filmu, který viděl včera.</i>?', exp: 'Který je mužského rodu a odkazuje na film.' }, ['film', 'on', 'včera', 'mluvení'], 'film'),
    tMc({ id: 'G1', les: 'c6.6', topic: 'Slohové útvary', q: 'Který útvar je to: <i>Prodám jízdní kolo, málo používané, cena 2 500 Kč. Tel.: 603 111 222.</i>?', exp: 'Stručný text s cenou a kontaktem je inzerát.' }, ['inzerát', 'vypravování', 'návod', 'charakteristika'], 'inzerát'),
    tMc({ id: 'G2', les: 'c6.6', topic: 'Slohové útvary', q: 'Který útvar je to: <i>Vážená paní ředitelko, žádám o uvolnění mého syna z vyučování dne 12. 5. Děkuji, Nováková.</i>?', exp: 'Úřední psaní s prosbou je žádost.' }, ['žádost', 'pozvánka', 'zpráva', 'popis'], 'žádost'),
    tMc({ id: 'G3', les: 'c6.6', topic: 'Slohové útvary', q: 'Který útvar je to: <i>Nejprve vložte kapsli do přístroje. Potom zavřete víko.</i>?', exp: 'Kroky za sebou v rozkazovacím způsobu tvoří návod.' }, ['návod', 'vypravování', 'oznámení', 'charakteristika'], 'návod'),
    tMc({ id: 'G4', les: 'c6.6', topic: 'Komunikační funkce', q: 'Které znaménko se hodí na konec: <i>Kolik je hodin__</i>', exp: 'Je to otázka, proto otazník.' }, ['?', '!', '.', ','], '?', true),
    tMc({ id: 'H1', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}Který kroužek se koná ve středu?`, exp: 'Řádek Šachy má den středa.' }, ['Šachy', 'Plavání', 'Kreslení', 'žádný'], 'Šachy'),
    tMc({ id: 'H2', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}Kolik zaplatí žák za Plavání a Kreslení dohromady?`, exp: '900 + 700 = 1 600 Kč.' }, ['1 600 Kč', '1 500 Kč', '1 300 Kč', '1 800 Kč'], '1 600 Kč'),
    tMc({ id: 'H3', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}Kolik minut trvá kroužek Šachy?`, exp: 'Od 15:00 do 16:30 je to 90 minut.' }, ['90 minut', '60 minut', '75 minut', '120 minut'], '90 minut'),
    tTxt({ id: 'H4', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}Kolik korun stojí kroužek Šachy pro <b>druhého sourozence</b>?`, exp: 'Sleva 10 % z 600 Kč je 60 Kč, platí se 540 Kč.' }, ['540', '540 Kč', '540 kč']),
    tYn({ id: 'I1', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}${stmt('Plavání se koná v pondělí.')}`, exp: 'Ano.' }, 'A'),
    tYn({ id: 'I2', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}${stmt('Kreslení stojí méně než Plavání.')}`, exp: 'Ano, 700 Kč je méně než 900 Kč.' }, 'A'),
    tYn({ id: 'I3', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}${stmt('Šachy trvají déle než Kreslení.')}`, exp: 'Ne, oba kroužky trvají 90 minut.' }, 'N'),
    tYn({ id: 'I4', les: 'c6.7', topic: 'Čtení z tabulky', q: `${KROUZKY}${stmt('Všechny kroužky začínají odpoledne.')}`, exp: 'Ano, nejdřív začíná Kreslení ve 14:30.' }, 'A'),
  ],
};

export const CZ_TESTS_456: Record<string, TestDef> = { cj4, cj5, cj6 };
