// Test nanečisto z češtiny 8. Stejná stavba jako test 4, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const KOTE = vt('Výchozí texty k úlohám 2–4', `<b>TEXT 1</b><br>${verse(`Na půdě v krabici od bot
spí kotě, malá <u>sirota</u>,
máma se z lovu nevrátila,
noc byla dlouhá, studená.

Ráno jde nahoru <u>uklízečka</u>
s kbelíkem, hadrem, smetákem,
slyší jen slabounké „mňau, mňau“
a zastaví se nad prahem.

Kotě si vezme do zástěry,
nese je dolů do kuchyně
a nalije mu trochu mléka
do staré modré misky z hlíny.

Od té doby, když jde uklízet,
kotě – <b>kde se vzalo, tu se vzalo</b> –
jí běží v patách po schodech,
jako by se nikdy nic nestalo.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p><br><b>TEXT 2</b><br>U podstatného jména typu A (např. <i>průvodčí</i>, <i>choť</i>) nelze ze samotného tvaru 1. pádu čísla jednotného poznat, zda jde o muže, nebo o ženu. Poznáme to až při skloňování nebo z kontextu.<br>U podstatného jména typu B (např. <i>číšník</i>, <i>vědkyně</i>) to ze samotného tvaru 1. pádu poznat lze.`);

const HRAD = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Hrad Karlštejn založil roku 1348 císař Karel IV. Hrad byl pro císaře srdcem jeho říše. Měl chránit poklad, <b>jenž</b> tvořily korunovační klenoty a svaté ostatky. Ty byly uloženy ve věži s kaplí, jejíž stěny zdobí zlato, drahé kameny a 129 obrazů od Mistra Theodorika. Do kaple pronikalo jen málo světla. Vstoupit do ní směl jen císař a nejvyšší kněží.<br><b>(2)</b> Za husitských válek byl hrad roku 1422 obléhán. Obránci vydrželi přes půl roku a hrad dobyt nebyl. Klenoty tu zůstaly až do 17. století, pak byly převezeny do Prahy. V 19. století hrad chátral. Opravil ho v letech 1887–1899 architekt Josef Mocker. Dnes Karlštejn navštíví přes čtvrt milionu lidí ročně a údajně je to nejnavštěvovanější hrad v Česku.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const BUBNY = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br>Paní Vlková byla malá shrbená stařenka s brýlemi na řetízku a v modré zástěře. Když v neděli ráno uslyšela ze sousedního bytu bubny, vzala hůl a zabušila na zeď. Bubnování nepřestalo. <u>Zazvonila tedy u sousedů.</u> Otevřel jí vytáhlý kluk s rozcuchanými vlasy a paličkami v ruce. Ondra byl odjakživa netrpělivý.<br>„Mladý muži, je neděle,“ řekla paní Vlková.<br>„Já vím. V pátek máme koncert a já cvičím jen hodinu denně,“ odpověděl Ondra.<br>*****<br>„Ano, vždycky od osmi do devíti.“<br>„No právě. V neděli se do devíti spí.“<br>Ondra si Z NERVOZITY začal točit paličkou mezi prsty. „A kdy mám tedy cvičit?“<br>„Cvič ODPOLEDNE,“ poradila mu paní Vlková. „To chodím na procházku.“<br>„Tak dobře.“<br>„Tak to máme dohodu, <u>ty můj bubeníku</u>,“ usmála se.<br>Od té doby Ondra cvičí jen odpoledne. A paní Vlková si na jeho koncert koupila lístek do <b>první</b> řady. <b>Stále</b> ale tvrdí, že bubny nesnáší.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const CHAR = '<br><b>TEXT 2</b><br><b>Charakteristika vnější:</b> popis vzhledu postavy.<br><b>Charakteristika vnitřní typu A:</b> povahové vlastnosti jsou v textu přímo pojmenovány, např. <i>Eva je hodná.</i><br><b>Charakteristika vnitřní typu B:</b> vlastnosti nejsou pojmenovány, vyplývají z jednání postavy.';

const ZIV = vt('Výchozí text k úlohám 24–27', '<b>(1)</b> Zívá každý: miminko, školák u tabule i babička u televize. Zívají i psi, kočky, a dokonce ryby. Vědci dlouho nevěděli, ***** vlastně zíváme. Podle jedné teorie zíváme, když nám chybí kyslík. Pokusy však ukázaly, že lidé, kteří dýchali vzduch bohatý na kyslík, zívali stejně často. Dnes převládá názor, že zíváme i proto, ***** se mozek <b>ochladil</b>.<br><b>(2)</b> Zívání je navíc nakažlivé. Stačí ho vidět, slyšet, nebo o něm jen číst, a hned máme chuť zívnout. Nakazit se nechají i psi, a to hlavně od svých majitelů. Děti do čtyř let se ale zíváním druhých obvykle nenakazí. Vědci to vysvětlují tím, že se u nich teprve rozvíjí schopnost vcítit se do druhých. Zívli jste si při čtení? Pak je s vaší <b>empatií</b> všechno v pořádku.');

export const CJN8 = test('cjn8', '8', 'Test nanečisto z češtiny 8', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.3', `${vt('Výchozí text k úloze 1', 'Na parkovišti stáli dva autobusy a řidiči si zatím povídali.')}Které z následujících tvrzení je pravdivé?`,
    ['Výchozí text je zapsán pravopisně správně.', 'Text obsahuje chybu: místo <i>stáli</i> má být <i>stály</i>.', 'Text obsahuje chybu: místo <i>povídali</i> má být <i>povídaly</i>.', 'Text obsahuje chybu: místo <i>dva</i> má být <i>dvě</i>.'], 'B',
    '<b>Autobusy</b> jsou neživotné → stály. Řidiči jsou životní → povídali.'),
  mc('2', 'c5.4', `${KOTE}Které tvrzení odpovídá TEXTU 1?`,
    ['Uklízečka šla na půdu, protože kotě hledala.', 'Uklízečka kotě našla, protože ho uslyšela.', 'Kočka máma se ráno na půdu vrátila.', 'Kotě dostalo v kuchyni kus masa.'], 'B',
    'Šla uklízet a „slyší jen slabounké mňau“. Máma se nevrátila, kotě dostalo mléko.'),
  mc('3', 'c4.5', `${KOTE}Které tvrzení nejlépe vystihuje úsek tučně vyznačený v TEXTU 1?`,
    ['Je užita personifikace a vyzněním je: kotě přišlo z daleka.', 'Je užito ustálené slovní spojení a vyzněním je: kotě přišlo z daleka.', 'Je užita personifikace a vyzněním je: kotě se nečekaně objeví.', 'Je užito ustálené slovní spojení a vyzněním je: kotě se nečekaně objeví.'], 'D',
    '„Kde se vzalo, tu se vzalo“ je ustálené spojení: objevilo se najednou, nečekaně.'),
  mc('4', 'c2.2', `${KOTE}Které tvrzení o slovech podtržených v TEXTU 1 je pravdivé? (Řeš podle TEXTU 2.)`,
    ['Obě slova jsou podstatná jména typu A.', 'Podstatné jméno typu A je slovo uklízečka, nikoli však slovo sirota.', 'Podstatné jméno typu A je slovo sirota, nikoli však slovo uklízečka.', 'Žádné z těchto slov není podstatné jméno typu A.'], 'C',
    '<b>Sirota</b> může být chlapec i dívka (ten/ta sirota). Uklízečka je žena (muž je uklízeč).'),
  match('5', 'c3.1', 'Přiřaď k větám (5.1–5.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Z temného lesa se ozvalo tiché hú.', 'D', 'Podmět <b>hú</b> (citoslovce), přísudek <b>se ozvalo</b> (slovesný).'],
    ['Plavat v ledové vodě je pro otužilce radost.', 'C', 'Podmět <b>plavat</b> (infinitiv), přísudek <b>je radost</b> (jmenný se sponou).'],
    ['Někdo nám v noci rozbil okno ve sklepě.', 'A', 'Podmět <b>někdo</b> (zájmeno), přísudek <b>rozbil</b>.'],
  ], ['Věta obsahuje podmět vyjádřený zájmenem a přísudek slovesný.', 'Věta obsahuje podmět vyjádřený infinitivem a přísudek slovesný.', 'Věta obsahuje podmět vyjádřený infinitivem a přísudek jmenný se sponou.', 'Věta obsahuje podmět vyjádřený neohebným slovem a přísudek slovesný.', 'Věta obsahuje podmět vyjádřený neohebným slovem a přísudek jmenný se sponou.']),
  multi('6', 'c4.6', `${vt('Výchozí text k úloze 6', 'zeměpisný · předložka · dalekohled · nepříjemný · nádherný · obdélník · vodopád · rozhovor · vyhlídkový · prázdniny · podzemí · nejrychlejší')}Vypiš tři slova, z nichž každé obsahuje <b>dva kořeny</b>.`, ['zeměpisný', 'dalekohled', 'vodopád'], 3,
    'Složeniny: <b>země-pis-ný</b>, <b>daleko-hled</b>, <b>vodo-pád</b>. Ostatní mají předponu a jeden kořen.'),
  yn('7', 'c6.1', `${HRAD}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Hrad Karlštejn byl založen ve 14. století.', 'A', 'Rok 1348 je 14. století.'],
    ['Husité hrad v roce 1422 dobyli.', 'N', 'Hrad dobyt nebyl.'],
    ['Oprava hradu v 19. století trvala déle než deset let.', 'A', '1887–1899 je 12 let.'],
    ['Klenoty byly na hradě uloženy až do 20. století.', 'N', 'Do Prahy je převezli v 17. století.'],
  ]),
  multi('8', 'c2.2', `${HRAD}Vypiš z první části textu tři podstatná jména <b>rodu středního</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['srdcem', 'zlato', 'světla'], 3,
    '<b>srdcem</b> (srdce), <b>zlato</b>, <b>světla</b> (světlo). Věž, kaple a stěna jsou ženského rodu, ostatní mužského.'),
  mc('9', 'c6.2', `${HRAD}Která informace je v textu předkládána jako <b>nejméně jistá</b>?`,
    ['informace, že hrad byl roku 1422 obléhán', 'informace, že hrad opravil Josef Mocker', 'informace, že Karlštejn je nejnavštěvovanější hrad v Česku', 'informace, že v kapli je 129 obrazů'], 'C',
    'Slovo <b>údajně</b> = autor to neověřil.'),
  mc('10', 'c6.5', `${HRAD}Které tvrzení o zájmenu tučně vyznačeném v textu je pravdivé?`,
    ['Gramaticky může odkazovat jak ke slovu hrad, tak ke slovu poklad; ze smyslu je zřejmé, že odkazuje ke slovu hrad.', 'Gramaticky odkazuje pouze ke slovu poklad.', 'Gramaticky může odkazovat jak ke slovu hrad, tak ke slovu poklad; ze smyslu je zřejmé, že odkazuje ke slovu poklad.', 'Gramaticky odkazuje pouze ke slovu hrad.'], 'C',
    'Hrad i poklad jsou rodu mužského. Klenoty a ostatky ale tvořily <b>poklad</b>, ne hrad.'),
  mc('11', 'c4.3', `${HRAD}Ve které možnosti je vztah mezi slovy nejpodobnější vztahu <b>KAPLE – HRAD</b>? Pořadí musí odpovídat.`,
    ['byt – pokoj', 'pokoj – byt', 'stůl – židle', 'střecha – déšť'], 'B',
    'Kaple je <b>část</b> hradu, pokoj je část bytu. U „byt – pokoj“ je pořadí obrácené.'),
  mc('12', 'c3.6', '<b>Souvětí:</b> *****, které jsme v létě navštívili, nás okouzlilo.<br>Kterou možnost je nutné doplnit, aby bylo souvětí gramaticky správné?',
    ['Městečku', 'V městečku', 'Městečko', 'Městečkem'], 'C',
    'Co nás okouzlilo? <b>Městečko</b> – podmět v 1. pádě.'),
  yn('13', 'c1.3', 'Rozhodni o každém souvětí, zda je zapsáno pravopisně správně (ANO), nebo ne (NE).', [
    ['Holubi, kteří sedávali na římse, najednou odletěli.', 'A', 'Holubi (životné) odletěli.'],
    ['Stromy v parku se v silném větru prohýbali.', 'N', 'Stromy (neživotné) se prohýbaly.'],
    ['Děti si hrály na pískovišti celé odpoledne.', 'A', 'Děti si hrály – správně.'],
    ['Nové židle, které jsme koupili, se brzy rozbily.', 'A', 'My jsme koupili, židle se rozbily.'],
  ]),
  txt('14.1', 'c2.5', `${vt('Výchozí text k úloze 14', 'K ***** domům vedla stejná cesta. Dort, ••••• babičkou, zmizel během chvilky.')}Napiš náležitý tvar slova <b>oba</b> na první vynechané místo.`, ['oběma'], 'K (komu, čemu?) <b>oběma</b> domům.'),
  txt('14.2', 'c2.4', `${vt('Výchozí text k úloze 14', 'K ***** domům vedla stejná cesta. Dort, ••••• babičkou, zmizel během chvilky.')}Napiš náležitý tvar slova <b>upečený</b> na druhé vynechané místo.`, ['upečený'], 'Dort (jaký?) <b>upečený</b> – 1. pád, tvar se nemění. Chyták: není potřeba nic měnit.'),
  ord('15', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'První skladba šla hladce. Uprostřed druhé se jí ale roztřásly ruce a jeden tón přehmátla.',
    'Pak zaslechla tlesknutí. Tleskal profesor Hájek – a usmíval se.',
    'Když Lucie vešla do sálu, uviděla v první řadě porotu. Uprostřed seděl přísný profesor Hájek, o kterém se říkalo, že se nikdy neusměje.',
    'Když dozněl poslední akord, v sále bylo ticho. Lucie se bála zvednout oči.',
    'Posadila se ke klavíru a chvíli jen hleděla na klávesy. Pak se zhluboka nadechla a začala hrát.',
    'Na okamžik ztuhla. Pak si vzpomněla, co říkala babička: chyba není konec, konec je, když přestaneš hrát. A hrála dál.',
  ], 'CEAFDB', 'Porota (C) → začne hrát (E) → přehmátne (A) → hraje dál (F) → ticho (D) → profesor tleská (B).'),
  multi('16', 'c1.7', `${vt('Výchozí text k úloze 16', 'Na farmě u lesa se ve výběhu pasou ovce, kozi i lamy. Děti si tu mohou zvýřata pohladit a nakrmit. Nejoblíbenější je bílá koza Líza, která umí vylézt až na střechu chlívku. S jara se tu rodí mláďata a farma pořádá den otevřených dveří. Výtěžek ze vstupného jde na krmení. Návštěvu si užijí všichni, maly i velcí.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně. Dvě slova, která patří k sobě, se počítají jako jedno.`, ['kozy', 'zvířata', 'zjara', 'malí'], 4,
    '<b>kozy</b> (koza – vzor žena), <b>zvířata</b> (zvíře), <b>zjara</b> (příslovce, píše se dohromady), <b>malí</b> (malí lidé – životné).'),
  mc('17', 'c6.6', `${vt('Výchozí text k úloze 17', '<b>Pozvánka na školní jarmark</b><br>Ve čtvrtek 12. března od 15 hodin se ve školní jídelně koná jarmark. Koupit si můžete výrobky žáků, perníčky i sazenice rajčat. Výtěžek poputuje do psího útulku. Přijďte!')}Které hodnocení nejlépe odpovídá výchozímu textu?`,
    ['Napsal jsi pozvánku, chybí v ní ale místo konání.', 'Napsal jsi zprávu o akci, která už proběhla.', 'Napsal jsi pozvánku a uvádíš v ní datum, čas, místo i program.', 'Napsal jsi pozvánku, chybí v ní ale čas začátku.'], 'C',
    'Je tu datum (12. března), čas (15 hodin), místo (jídelna) i program. Akce teprve bude.'),
  yn('18', 'c6.1', `${BUBNY()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Paní Vlková zabušila na zeď holí.', 'A', '„vzala hůl a zabušila na zeď“'],
    ['Ondra hraje na kytaru.', 'N', 'Hraje na bubny.'],
    ['Ondrův koncert se koná v pátek.', 'A', '„V pátek máme koncert“'],
    ['Paní Vlková na koncert nepůjde, protože bubny nesnáší.', 'N', 'Koupila si lístek do první řady.'],
  ]),
  txt('19.1', 'c3.2', `${BUBNY()}Napiš druh příslovečného určení, kterým je větný člen <b>z nervozity</b>. (Slovem.)`, ['příčiny', 'příčinné', 'důvodu', 'příslovečné určení příčiny'], 'Točil (proč?) <b>z nervozity</b> – příčina.'),
  txt('19.2', 'c3.2', `${BUBNY()}Napiš druh příslovečného určení, kterým je větný člen <b>odpoledne</b>. (Slovem.)`, ['času', 'časové', 'příslovečné určení času'], 'Cvič (kdy?) <b>odpoledne</b> – čas.'),
  mc('20', 'c5.4', `${BUBNY(CHAR)}Která možnost vystihuje TEXT 1? (Řeš podle TEXTU 2.)`,
    ['Text obsahuje vnější charakteristiku jen paní Vlkové. Jedna postava je charakterizována typem A.', 'Text obsahuje vnější charakteristiku paní Vlkové i Ondry. Jedna postava je charakterizována typem A.', 'Text obsahuje vnější charakteristiku paní Vlkové i Ondry. Typ A v textu není.', 'Text obsahuje vnější charakteristiku jen paní Vlkové. Typ A v textu není.'], 'B',
    'Popsán je vzhled obou (shrbená stařenka s brýlemi, vytáhlý kluk s rozcuchanými vlasy). Ondra „byl odjakživa <b>netrpělivý</b>“ = typ A.'),
  mc('21', 'c6.5', `${BUBNY()}Které tvrzení o vynechaném místě (*****) je pravdivé?`,
    ['Lze doplnit: Paní Vlková se zeptala: „A cvičíš každý den?“ i: Paní Vlková se zeptala, jestli cvičím každý den.', 'Lze doplnit: Paní Vlková se zeptala: „A cvičíte každý den?“ i: Paní Vlková se zeptala, jestli cvičí každý den.', 'Lze doplnit: Paní Vlková se zeptala: „A cvičil jste včera?“ i: Paní Vlková se zeptala, jestli včera cvičil.', 'Lze doplnit: Paní Vlková se zeptala: „A cvičíte každý den?“ i: Paní Vlková se zeptala, jestli cvičíte každý den.'], 'B',
    'Odpověď „Ano, vždycky…“ sedí na otázku „každý den?“. V nepřímé otázce vypravěč mluví o Ondrovi ve 3. osobě: <b>jestli cvičí</b>.'),
  mc('22', 'c4.4', `${BUBNY()}Které tvrzení o spojeních podtržených v TEXTU 1 je pravdivé?`,
    ['Každé z nich je citově zabarvené.', 'Pouze spojení ty můj bubeníku je citově zabarvené.', 'Pouze spojení zazvonila u sousedů je citově zabarvené.', 'Žádné z nich není citově zabarvené.'], 'B',
    '<b>Ty můj bubeníku</b> je laskavé oslovení. „Zazvonila u sousedů“ je neutrální.'),
  mc('23', 'c2.1', `${BUBNY()}Které tvrzení o slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['<i>První</i> je přídavné jméno, <i>stále</i> je sloveso.', '<i>První</i> je číslovka, <i>stále</i> je přídavné jméno.', '<i>První</i> je příslovce, <i>stále</i> je příslovce.', '<i>První</i> je číslovka, <i>stále</i> je příslovce.'], 'D',
    '<b>První</b> = číslovka řadová. <b>Stále</b> = pořád, příslovce.'),
  yn('24', 'c6.1', `${ZIV}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Zívají i ryby.', 'A', '„a dokonce ryby“'],
    ['Zívání podle vědců způsobuje hlavně nedostatek kyslíku.', 'N', 'Tuto teorii pokusy nepotvrdily.'],
    ['Psi se zíváním nakazí nejčastěji od jiných psů.', 'N', 'Hlavně od svých majitelů.'],
    ['Tříleté dítě se zíváním druhých obvykle nenakazí.', 'A', 'Děti do čtyř let se obvykle nenakazí.'],
  ]),
  mc('25', 'c6.6', `${ZIV}Které tvrzení <b>neodpovídá</b> textu?`,
    ['V závěru se autor obrací přímo na čtenáře.', 'Autor uvádí, že jednu z teorií vyvrátily pokusy.', 'Účelem textu je naučit čtenáře, jak zívání potlačit.', 'Text uvádí příklady živočichů, kteří zívají.'], 'C',
    'Jak zívání potlačit, text neříká. „Zívli jste si?“ = obrací se na čtenáře.'),
  mc('26', 'c4.2', `${ZIV}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova ochladit je oteplit, synonymem slova empatie je vcítění.', 'Synonymem slova ochladit je zchladit, synonymem slova empatie je lhostejnost.', 'Synonymem slova ochladit je zchladit, synonymem slova empatie je vcítění.', 'Synonymem slova ochladit je oteplit, synonymem slova empatie je lhostejnost.'], 'C',
    'Ochladit = zchladit (oteplit je opak). Empatie = schopnost vcítit se.'),
  mc('27', 'c3.5', `${ZIV}Na obě vynechaná místa (*****) v první části je nutné doplnit jedno slovo. Kdy budou věty smysluplné a správné?`,
    ['když na první místo doplníme proč a na druhé aby', 'když na obě místa doplníme proč', 'když na obě místa doplníme aby', 'když na první místo doplníme aby a na druhé proč'], 'A',
    'Nevěděli, <b>proč</b> zíváme (otázka). Zíváme proto, <b>aby</b> se mozek ochladil (účel).'),
  mc('28', 'c3.6', 'Ve kterém větném celku <b>není</b> správně zapsána interpunkce?',
    ['Než odejdeš, zhasni světlo.', 'Ten pes, který štěká u brány je náš.', 'Řekni mi, prosím, kde jsi byl.', 'Pršelo, a proto jsme zůstali doma.'], 'B',
    'Vložená věta se odděluje z obou stran: …u brány<b>,</b> je náš.'),
  txt('29', 'c4.5', 'Doplň do ustáleného přirovnání <b>přídavné jméno</b> ve správném tvaru.<br>Když táta otevřel dveře a uviděl, jak jsme sami vymalovali pokoj, zůstal stát jako *****.', ['opařený'], 'Stát jako <b>opařený</b> = strnout překvapením.'),
  match('30', 'c4.1', 'Přiřaď k tvrzením (30.1–30.4) souvětí (A–F), v němž má sloveso <i>vést</i> stejný význam. Žádnou možnost nepřiřazuj víckrát.', [
    ['<i>Tahle cesta vede k rozhledně.</i>', 'D', 'Vést = směřovat někam (cesta, pěšina).'],
    ['<i>Kapitán vede tým už třetí sezonu.</i>', 'C', 'Vést = řídit, být v čele.'],
    ['<i>Měď dobře vede elektrický proud.</i>', 'A', 'Vést = propouštět (proud, teplo).'],
    ['<i>Po první třetině vedli naši hokejisté 2 : 0.</i>', 'E', 'Vést = být v soutěži napřed.'],
  ], ['Voda vede teplo lépe než vzduch.', 'Ve škole si vede skvěle, má samé jedničky.', 'Paní ředitelka vede naši školu deset let.', 'Z vesnice vedla k lesu úzká pěšina.', 'Až do poslední minuty vedla Petra o dvě sekundy.', 'Celé prázdniny si vedl deník.']),
]);
