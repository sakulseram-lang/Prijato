// Test nanečisto z češtiny 5. Stavba, typy úloh a bodování podle JPZ 2025, 2. řádný termín (Cermat). Texty jsou naše.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const TYDEN = vt('Výchozí texty k úlohám 2–4', `<b>TEXT 1</b><br>${verse(`(1) Když v pondělí prší, kos nezpívá,
schová se v keři a na déšť se dívá,
pak oklepe křídla, zatřese hlavou
a rozezpívá se nad mokrou trávou.

(2) Když v úterý fouká, drak vzlétne výš,
honí se s mraky a mává ti, víš,
a když ho vítr pustí, padá do trávy
s ocasem zamotaným do trávy.

(3) Když ve středu mrzne, ježek spí,
v listí zachumlaný o jaru sní,
ať venku je mráz, ať venku je led,
on otevře oči až v dubnu zas.

(4) Když na člověka padne smutek,
nepomůže kos ani drak ani ježek,
zahřeje ho teprve slunce na tváři,
a jen dokud mu do tváře září.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p><br><b>TEXT 2</b><br><b>Epifora</b> – poslední slovo (nebo poslední slovní spojení) jednoho verše se opakuje na konci bezprostředně následujícího verše.`);

const MOST = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Karlův most spojuje Staré Město s Malou Stranou. Je dlouhý přibližně 516 metrů, široký asi 10 metrů a nese ho 16 oblouků. Základní kámen položil Karel IV. roku 1357, stavba však trvala celá desetiletí a dokončena byla až na počátku 15. století. Až do roku 1841 šlo o jediný most přes Vltavu v Praze. Dlouho se mu říkalo jen Kamenný nebo Pražský most, jméno Karlův dostal až v roce 1870.<br><b>(2)</b> Most je postaven z pískovcových kvádrů. Podle pověsti se do malty přidávala vejce, aby byla pevnější, a vozily je prý vesnice z celé země. Jedna obec údajně poslala vejce uvařená natvrdo, aby se cestou nerozbila. Vědci v maltě skutečně objevili nepatrné množství bílkovin, <b>které</b> se do ní dostaly nejspíš právě z vajec.<br>Mostu nejvíc ublížila povodeň v roce 1890, kdy se zřítily tři oblouky. Na mostě dnes stojí třicet soch a sousoší. Většina z nich jsou kopie, originály jsou z bezpečnostních důvodů uloženy v lapidáriu. Pod mostem proplouvají vyhlídkové lodě a v létě je na něm taková tlačenice, že se mu místní raději vyhýbají.<br><b>(3)</b> Karlův most propojuje krásu s užitečností. Patří k nejnavštěvovanějším památkám Prahy, stejně jako o něco známější Pražský hrad.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const ELA = (extra = '') => vt('Výchozí texty k úlohám 17–22', `<b>TEXT 1</b><br><b>(1)</b> Někdo zabušil na dveře. Když Ela otevřela, <u>na chodbě stála vysoká žena v <b>šedé</b> uniformě</u>. Byla PŘÍSNÁ, ale na rtech jí ***** omylem zahrál úsměv.<br><b>(2)</b> „Za <b>deset</b> minut buď připravená,“ řekla. „Kapitánka Morová tě chce vidět. A MIMOCHODEM, já jsem poručík Sandová.“ Ela si NERVÓZNĚ uhladila vlasy. <u>Na plastové kartě na dveřích uviděla své jméno.</u><br>Přesně za deset minut se poručík vrátila. Šly spolu k výtahu a vyjely do nejvyššího patra. Všude tam blikaly obrazovky a mezi nimi pobíhali technici.<br>„Můžete mi říct, proč mě kapitánka volá?“ zeptala se Ela.<br>„Ne,“ odpověděla Sandová, „ale nemusíš se bát.“<br><b>(3)</b> Ela chtěla vědět víc, ale mlčela. Sandová <b>ji</b> VEDLA k velkým dveřím na konci chodby. <b>Vtom</b> se odněkud ozval křik. Z vedlejší místnosti vyběhl kluk v kombinéze a za ním dva technici. Kluk křičel, že nikam nepoletí.<br>„Tome, vrať se!“ zavolal jeden z techniků.<br><b>(4)</b> Tom se zastavil přímo před Elou. Byl bledý a třásl se. „Nechoď tam,“ zašeptal. „Chtějí nás poslat na Mars. Tváří se, ***** se nic nedělo, ale…“ Víc už nestihl, technici ho chytili za ramena a odvedli pryč.<br>Ela se otočila k Sandové: „Kdo to byl?“<br>„Jeden kadet. Má strach z letu. Nemusíš se bát.“ Ela začínala mít pocit, že tu větu slyší až moc často.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const JAKOBY = '<br><b>TEXT 2</b><br><b>Jakoby</b> (jedno slovo) se píše tam, kde <i>by</i> není součástí slovesného tvaru, např. <i>řekl to jakoby z legrace</i>. Lze ho tedy užít s jakýmkoli slovesným tvarem: <i>říkáme to jakoby z legrace</i>.<br><b>Jako by</b> (dvě slova) se píše tam, kde <i>by</i> je součástí slovesného tvaru (tvar 3. osoby podmiňovacího způsobu), např. <i>dělá, jako by nás neznal</i> (= jako kdyby nás neznal).';

const CICH = vt('Výchozí text k úlohám 24–27', 'Skotská zdravotní sestra Joy Milneová má neobyčejně citlivý čich. Zeptejte se jí třeba, jak voní nemocnice• Bez zaváhání vám vyjmenuje desítky pachů. Kdo z nás by to dokázal•<br>Tato schopnost jí ale dlouho přinášela spíš starosti. Asi dvanáct let předtím, než jejímu manželovi lékaři zjistili Parkinsonovu nemoc, si všimla, že se změnil jeho pach. Tehdy tomu nerozuměla. Až po letech, na setkání pacientů, ucítila stejný pach i u dalších nemocných. Svěřila se vědci Tilu Kunathovi, <u>uznávanému</u> odborníkovi, jenž tuto nemoc zkoumal. Ten ji podrobil zkoušce: dostala dvanáct triček, šest od nemocných a šest od <u>zdravých</u> lidí. Joy správně určila všech šest nemocných, navíc však označila i jedno tričko zdravého muže. O osm měsíců později byla nemoc zjištěna i u něj.<br>Joy <b>údajně</b> pozná i jiné nemoci, <b>obzvlášť</b> silně prý cítí cukrovku. Vědci dnes podle jejího čichu hledají látky, které nemoc prozrazují. Pokud se to podaří, mohl by jednou k odhalení nemoci stačit obyčejný stěr z kůže.<p class="small muted" style="margin:6px 0 0">(Text inspirovaný skutečným příběhem.)</p>');

export const CJN5 = test('cjn5', '5', 'Test nanečisto z češtiny 5', 'Podle 2. řádného termínu 2025.', [
  mc('1', 'c1.3', `${vt('Výchozí text k úloze 1', 'Ostré drápy té kočky mě poškrábali, a tak mi teď na ruce zůstaly tři rudé čáry.')}Která z následujících úprav odstraní pravopisnou chybu z výchozího textu?`,
    ['když místo <i>mě</i> napíšeme <i>mně</i>', 'když místo <i>zůstaly</i> napíšeme <i>zůstali</i>', 'když místo <i>poškrábali</i> napíšeme <i>poškrábaly</i>', 'když místo <i>rudé</i> napíšeme <i>rudí</i>'], 'C',
    'Podmět jsou <b>drápy</b> (rod mužský neživotný) → drápy poškrábaly. „Čáry zůstaly“ je správně.'),
  mc('2', 'c5.2', `${TYDEN}Které z následujících tvrzení o TEXTU 1 je pravdivé? (Řeš podle definice v TEXTU 2.)`,
    ['Epifora se vyskytuje jak ve druhé, tak ve třetí části textu.', 'Epifora se vyskytuje ve druhé, nikoli však ve třetí části textu.', 'Epifora se vyskytuje ve třetí, nikoli však ve druhé části textu.', 'Epifora se nevyskytuje ani ve druhé, ani ve třetí části textu.'], 'B',
    'Ve 2. části končí dva verše za sebou slovy <b>do trávy</b> = epifora. Ve 3. části se konce veršů neopakují (spí – sní, led – zas).'),
  mc('3', 'c5.4', `${TYDEN}Které z následujících tvrzení odpovídá TEXTU 1?`,
    ['Kos během deště nezpívá, ale když déšť přejde, zase se rozezpívá.', 'Drak spadne do trávy, protože se zamotá do mraků.', 'Ježek se ve středu probudí, protože mu je zima.', 'Mluvčí v textu pouští v úterý draka se svými dětmi.'], 'A',
    'Kos se v dešti schová, pak oklepe křídla a rozezpívá se. Drak padá, když ho pustí vítr; ježek spí až do dubna; o dětech text nemluví.'),
  mc('4', 'c5.4', `${TYDEN}Která z následujících možností nejlépe vystihuje TEXT 1?`,
    ['Jde o neumělecký text, z jehož čtvrté části vyplývá: Smutek člověka opustí, jen dokud na něj svítí slunce.', 'Jde o umělecký text, z jehož čtvrté části vyplývá: Smutek člověka opustí, ať je počasí jakékoli.', 'Jde o umělecký text, z jehož čtvrté části vyplývá: Smutek člověka opustí, jen dokud na něj svítí slunce.', 'Jde o neumělecký text, z jehož čtvrté části vyplývá: Smutek člověka opustí, ať je počasí jakékoli.'], 'C',
    'Báseň je umělecký text. „Zahřeje ho teprve slunce… a jen dokud mu do tváře září“ = pomůže jen slunce, a jen po tu dobu.'),
  match('5', 'c3.5', 'Přiřaď k jednotlivým tvrzením (5.1–5.3) odpovídající souvětí (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Toto souvětí se skládá ze dvou vět: ta druhá rozvíjí sloveso z první věty.', 'E', 'Petr slíbil (co?), že přijde včas.'],
    ['Toto souvětí se skládá ze tří vět: ta třetí rozvíjí sloveso z druhé věty.', 'B', 'Když jsme dorazili… / zjistili jsme (co?) / že vlak už odjel.'],
    ['Toto souvětí se skládá ze tří vět: ta třetí rozvíjí podstatné jméno z druhé věty.', 'C', 'Potkal jsem souseda / který venčil psa / (jakého psa?) jenž pořád štěkal.'],
  ], ['Ten dům, který stojí na kopci, patří mému strýci.', 'Když jsme dorazili na nádraží, zjistili jsme, že vlak už odjel.', 'Ráno jsem potkal souseda, který venčil psa, jenž pořád štěkal.', 'Chtěl jet na výlet, ale začalo pršet, a tak zůstal doma.', 'Petr nám včera večer slíbil, že na zkoušku přijde včas.']),
  multi('6', 'c4.6', `${vt('Výchozí text k úloze 6', 'okenní · obarvený · osolený · omytý · ořechový · opálený · okousaný · ovocný · oholený · otrávený · ochlazený · osikový')}Vypiš z textu tři slova, z nichž každé obsahuje jak předponu <b>o-</b>, tak kořen složený ze <b>tří hlásek</b>.`, ['osolený', 'opálený', 'oholený'], 3,
    '<b>o-sol-ený</b>, <b>o-pál-ený</b>, <b>o-hol-ený</b>. Kořen barv, kous, tráv, chlaz má čtyři hlásky (ch je jedna hláska), my jen dvě. Okenní, ořechový, ovocný a osikový předponu nemají.'),
  yn('7', 'c6.1', `${MOST}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Karel IV. se dokončení stavby mostu dožil.', 'N', 'Text o tom, kdy Karel IV. zemřel, nic neříká.'],
    ['V roce 1840 nevedl v Praze přes Vltavu žádný jiný most.', 'A', 'Až do roku 1841 šlo o jediný most.'],
    ['Při povodni v roce 1890 se zřítila většina oblouků mostu.', 'N', 'Zřítily se tři oblouky ze šestnácti.'],
    ['V roce 2026 nese most jméno Karlův déle než 150 let.', 'A', '1870 → 2026 je 156 let.'],
  ]),
  mc('8', 'c4.3', `${MOST}Které z následujících tvrzení je pravdivé? (Výrazy posuzuj ve významu, v jakém jsou užity ve třetí části textu.)`,
    ['Výraz Karlův most je významově podřazený výrazu památka a výraz památka je významově nadřazený výrazu Pražský hrad.', 'Výraz památka je významově nadřazený výrazu Karlův most, nikoli však výrazu Pražský hrad.', 'Výraz památka je významově nadřazený výrazu Pražský hrad, nikoli však výrazu Karlův most.', 'Výraz Karlův most je významově podřazený výrazu Pražský hrad a výraz Pražský hrad je podřazený výrazu památka.'], 'A',
    'Karlův most i Pražský hrad jsou druhy <b>památek</b>. Památka je nadřazená oběma, most a hrad jsou si rovnocenné.'),
  mc('9', 'c6.2', `${MOST}<b>Informace č. 1:</b> Do malty Karlova mostu se přidávala vejce.<br><b>Informace č. 2:</b> Většina soch na Karlově mostě jsou kopie.<br>Které tvrzení o těchto informacích je pravdivé?`,
    ['Každá z těchto informací je v textu předkládána jako zcela jistá.', 'Na rozdíl od informace č. 1 je informace č. 2 v textu předkládána jako zcela jistá.', 'Na rozdíl od informace č. 2 je informace č. 1 v textu předkládána jako zcela jistá.', 'Žádná z těchto informací není v textu předkládána jako zcela jistá.'], 'B',
    'O vejcích mluví text slovy <b>podle pověsti</b>, <b>nejspíš</b> – není to jisté. „Většina z nich jsou kopie“ je řečeno bez pochybností.'),
  mc('10', 'c6.5', `${MOST}Které tvrzení o zájmenu tučně vyznačeném v textu je pravdivé?`,
    ['Ze samotného tvaru <i>které</i> je zřejmé, že odkazuje ke slovu množství – tvar slovesa není nutné posuzovat.', 'Ze samotného tvaru <i>které</i> je zřejmé, že odkazuje ke slovu bílkoviny – tvar slovesa není nutné posuzovat.', 'Abychom určili, k čemu zájmeno odkazuje, musíme posoudit i tvar slovesa <i>dostat se</i> – teprve pak je zřejmé, že odkazuje ke slovu množství.', 'Abychom určili, k čemu zájmeno odkazuje, musíme posoudit i tvar slovesa <i>dostat se</i> – teprve pak je zřejmé, že odkazuje ke slovu bílkoviny.'], 'D',
    '<i>Které</i> může být „množství, které“ i „bílkoviny, které“. Rozhodne až tvar <b>dostaly</b> (množné číslo) → bílkoviny. U množství by bylo „dostalo“.'),
  multi('11', 'c2.2', `${MOST}Vypiš z druhé části textu tři podstatná jména, která se <b>ve všech pádech</b> skloňují podle vzoru <b>píseň</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['obec', 'povodeň', 'lodě'], 3,
    '<b>obec</b>, <b>povodeň</b>, <b>lodě</b> (loď). Pozor: <i>pověst</i> se v množném čísle skloňuje podle vzoru kost (pověstem, pověstmi), <i>země, vesnice, tlačenice</i> podle vzoru růže.'),
  yn('12', 'c1.1', 'Rozhodni o každém větném celku, zda je zapsán pravopisně správně (ANO), nebo ne (NE).', [
    ['Jeho nečekaný vtip ji při prvním setkání úplně odzbrojil.', 'A', 'Vše je správně.'],
    ['Na půdě jsme našli krabici se starými pohlednicemi.', 'A', 'Vše je správně.'],
    ['Procházel jsem tím cyzím městem celé odpoledne, než jsem našel hotel.', 'N', 'Správně <b>cizím</b> (cizí není vyjmenované slovo).'],
    ['Na obrazovce se objevily desítky zpráv, které přišly během noci.', 'A', 'Desítky (ženský rod) se objevily, zprávy přišly – správně.'],
  ]),
  txt('13.1', 'c2.5', `${vt('Výchozí text k úloze 13', 'Žádost jsem předala pracovníkovi ***** vyřizováním stížností. Ve sporu, ••••• už tři roky, se konečně něco pohnulo.')}Napiš náležitý spisovný tvar slova <b>pověřený</b>, který patří na první vynechané místo (*****).`, ['pověřenému'], 'Pracovníkovi (komu?) <b>pověřenému</b> – 3. pád.'),
  txt('13.2', 'c2.5', `${vt('Výchozí text k úloze 13', 'Žádost jsem předala pracovníkovi ***** vyřizováním stížností. Ve sporu, ••••• už tři roky, se konečně něco pohnulo.')}Napiš náležitý spisovný tvar slova <b>trvající</b>, který patří na druhé vynechané místo (•••••).`, ['trvajícím'], 've sporu (o kom, o čem?) <b>trvajícím</b> – 6. pád, rod mužský.'),
  ord('14', 'Seřaď jednotlivé části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Zatímco čeká, až motor vychladne, vytáhne z kabelky sešit se seznamem. První řádek zní „dojet do Lhotky“. S úsměvem ho přeškrtne – vždyť to skoro zvládla.',
    '„Vy budete ta nová knihovnice,“ zavolá muž. „Já jsem starosta. Klíče mám u sebe, a jestli chcete, odtáhnu vás.“',
    'Právě v téhle knihovně má paní Věra od pondělí pracovat. V neděli proto naloží do auta tři krabice knih a vyrazí. Když sjíždí z kopce do vesnice, uslyší pod kapotou podivné cvakání.',
    'Ves Lhotka leží v údolí, kam nejezdí ani autobus. Je tu kostel, hospoda a obchod, který otevírá jen ve středu. A nově také knihovna – tu ale zatím nikdo nenavštívil.',
    'Druhý řádek: „vyzvednout klíče u starosty“. Věra se rozhlédne. Ke krajnici právě přijíždí traktor a z kabiny na ni mává muž v klobouku.',
    'Cvakání sílí, až zní, jako by někdo v motoru louskal ořechy. Věra zajede ke krajnici a vystoupí. Zpod kapoty se valí obláček páry.',
  ], 'DCFAEB', 'Lhotka a knihovna (D) → Věra jede do knihovny, cvakání (C) → zastaví u krajnice (F) → čeká, první řádek seznamu (A) → druhý řádek, traktor (E) → starosta (B).'),
  multi('15', 'c1.1', `${vt('Výchozí text k úloze 15', 'Paní Hana vede malé muzeum v rodném městě (místní mu říkají Muzejko). Když se blížilo sté výročí školy, rozhodla se uspořádat výstavu. Při úklidu půdy našla mezi dřevěnnými bednami starou kroniku. Na obálce byl nápis „Škola 1926“. Hana si kroniku odnesla do pracovny a začala listovat. Mezi stránkami se objevili černobílé fotografie žáků i učitelů. Některé tváře jí připadaly <u>povědomé</u>. Rozhodla se, že kroniku zařadí do zbírky a na výstavu pozve pamětníky. Na vernisáž nakonec přišli i dva pamětnící, kteří na fotkách poznali sami sebe.')}Najdi v textu čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru). Podtržená slova jsou zapsána správně.`, ['dřevěnými', 'objevily', 'sbírky', 'pamětníci'], 4,
    '<b>dřevěnými</b> (dřevo + -ěný, jedno n), <b>objevily</b> (fotografie – ženský rod), <b>sbírky</b> (sbírat = dávat dohromady, předpona s-), <b>pamětníci</b> (pamětník → pamětníci, měkké i až za c).'),
  mc('16', 'c6.6', `${vt('Výchozí text k úloze 16', 'Na výrobu papírové lodičky budeme potřebovat jeden list papíru a vodovky. Nejprve list přeložíme napůl. Pak oba horní rohy trojúhelníku ohneme ke středu. Lodičku necháme plout po vodě v umyvadle. Spodní okraje papíru zahneme nahoru, každý na jednu stranu. Nakonec lodičku obarvíme vodovkami a necháme ji uschnout. Pokud bude papír moc tenký, lodička se brzy potopí.')}Které slovní hodnocení nejlépe odpovídá výchozímu textu?`,
    ['Zadaný úkol, tj. napsat subjektivně zabarvený popis předmětu, jsi splnil. Jednotlivé informace jsou logicky řazeny, příště ale nepoužívej slovesa v 1. osobě čísla množného.', 'Snažil ses splnit zadaný úkol, tj. napsat popis pracovního postupu. Jednotlivé kroky na sebe logicky navazují, příště ale nepoužívej slovesa v 1. osobě čísla množného.', 'Zadaný úkol, tj. napsat subjektivně zabarvený popis předmětu, jsi splnil. Vhodně jsi použil slovesa v 1. osobě čísla množného. Příště ale více promysli řazení informací.', 'Snažil ses splnit zadaný úkol, tj. napsat popis pracovního postupu. Vhodně jsi použil slovesa v 1. osobě čísla množného. Příště ale více promysli jednotlivé kroky a jejich návaznost, protože v tom má text nedostatky.'], 'D',
    'Jde o pracovní postup a 1. osoba množného čísla (budeme, přeložíme) se v něm běžně používá. Kroky ale nenavazují: trojúhelník nevznikl, lodička pluje dřív, než je hotová, a barví se až po plavbě.'),
  yn('17', 'c6.1', `${ELA()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Poručík Sandová se pro Elu vrátila dříve, než slíbila.', 'N', 'Vrátila se přesně za deset minut.'],
    ['Podle poručíka Sandové měl Tom strach z letu.', 'A', '„Jeden kadet. Má strach z letu.“'],
    ['Ela se s poručíkem Sandovou poprvé setkala ten den, kdy jela výtahem do nejvyššího patra.', 'A', 'Sandová se jí ráno teprve představuje a za deset minut spolu jedou výtahem.'],
    ['Sandová Ele cestou vysvětlila, proč ji kapitánka volá.', 'N', 'Odpověděla „Ne“.'],
  ]),
  txt('18.1', 'c3.2', `${ELA()}Z úseku podtrženého v první části TEXTU 1 vypiš <b>příslovečné určení místa</b>. (Jen tento větný člen.)`, ['na chodbě'], 'Stála (kde?) <b>na chodbě</b>.'),
  txt('18.2', 'c3.2', `${ELA()}Z úseku podtrženého v druhé části TEXTU 1 vypiš <b>předmět</b>. (Jen tento větný člen.)`, ['své jméno', 'jméno'], 'Uviděla (koho, co?) <b>své jméno</b>. „Na kartě“ je příslovečné určení místa.'),
  mc('19', 'c1.7', `${ELA(JAKOBY)}Co patří na vynechaná místa (*****) v TEXTU 1? (Řeš podle TEXTU 2.)`,
    ['Na každé z těchto míst patří jakoby.', 'Na každé z těchto míst patří jako by.', 'Na místo v první části patří jakoby, na místo ve čtvrté části patří jako by.', 'Na místo v první části patří jako by, na místo ve čtvrté části patří jakoby.'], 'C',
    'Úsměv jí zahrál <b>jakoby</b> omylem (by není součást slovesa „zahrál“). Tváří se, <b>jako by</b> se nic nedělo (= jako kdyby se nic nedělo).'),
  mc('20', 'c6.5', `${ELA()}Které tvrzení o třetí části TEXTU 1 je pravdivé?`,
    ['V této části promlouvá jak v přímé, tak v nepřímé řeči Ela.', 'V této části promlouvá v přímé řeči nejspíše někdo jiný než Ela, další postava něco sděluje v nepřímé řeči.', 'V této části promlouvá jak v přímé, tak v nepřímé řeči jiná postava než Ela.', 'V této části promlouvá v přímé řeči nejspíše někdo jiný než Ela, žádná postava nic nesděluje v nepřímé řeči.'], 'B',
    'Přímá řeč: technik („Tome, vrať se!“). Nepřímá řeč: kluk křičel, <b>že nikam nepoletí</b>. Ela mlčí.'),
  mc('21', 'c4.2', `${ELA()}Ve které možnosti je dvojice slov, jež jsou v kontextu TEXTU 1 <b>antonymy</b>? (První slovo je z textu, kde je zapsané velkými písmeny.)`,
    ['přísná – vážná', 'mimochodem – mezitím', 'nervózně – klidně', 'vedla – provázela'], 'C',
    '<b>Nervózně × klidně</b> jsou opačné významy. Vedla – provázela jsou synonyma, ostatní dvojice nejsou opaky.'),
  mc('22', 'c2.1', `${ELA()}Které tvrzení o slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['Slovo <i>šedé</i> je v textu podstatné jméno.', 'Slovo <i>deset</i> je v textu přídavné jméno.', 'Slovo <i>ji</i> je v textu sloveso.', 'Slovo <i>vtom</i> je v textu příslovce.'], 'D',
    '<b>Vtom</b> = najednou (příslovce). Šedé je přídavné jméno, deset číslovka, ji zájmeno.'),
  mc('23', 'c3.6', 'Ve kterém z následujících souvětí <b>není</b> správně zapsána interpunkce?',
    ['Než zavoláte pomoc, ujistěte se, že jste sami v bezpečí.', 'Pokud nevíte co dělat, zavolejte na linku 155.', 'Zraněný, který krvácí, potřebuje rychlou pomoc.', 'Pamatujte si, že každá minuta může rozhodnout.'], 'B',
    'Chybí čárka před vedlejší větou: Pokud nevíte<b>,</b> co dělat, zavolejte…'),
  yn('24', 'c6.1', `${CICH}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Joy si změny manželova pachu všimla až poté, co lékaři zjistili jeho nemoc.', 'N', 'Všimla si jí asi dvanáct let předtím.'],
    ['Při zkoušce Joy označila víc triček, než kolik jich v té době pocházelo od nemocných.', 'A', 'Nemocných bylo šest, ona označila sedm.'],
    ['Zkoušky se účastnilo dvanáct lidí s Parkinsonovou nemocí.', 'N', 'Šest triček bylo od nemocných, šest od zdravých.'],
    ['Vědci už dnes umějí odhalit nemoc pomocí stěru z kůže.', 'N', 'Teprve to zkoumají („pokud se to podaří“).'],
  ]),
  mc('25', 'c3.6', `${CICH}Které tvrzení o dvou vynechaných místech (•) v první části textu je pravdivé?`,
    ['Na obě tato místa patří otazník.', 'Na žádné z těchto míst nepatří otazník.', 'Otazník patří pouze na konec souvětí.', 'Otazník patří pouze na konec věty jednoduché.'], 'D',
    '„Zeptejte se jí, jak voní nemocnice.“ je výzva s nepřímou otázkou → tečka. „Kdo z nás by to dokázal?“ je přímá otázka → otazník.'),
  mc('26', 'c4.2', `${CICH}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['V daném kontextu je synonymem slova údajně slovo určitě a synonymem slova obzvlášť slovo zejména.', 'V daném kontextu je synonymem slova údajně slovo prý a synonymem slova obzvlášť slovo zřídka.', 'V daném kontextu je synonymem slova údajně slovo prý a synonymem slova obzvlášť slovo zejména.', 'V daném kontextu je synonymem slova údajně slovo určitě a synonymem slova obzvlášť slovo zřídka.'], 'C',
    '<b>Údajně</b> = prý (není to ověřené). <b>Obzvlášť</b> = zejména, hlavně.'),
  mc('27', 'c2.4', `${CICH}Které tvrzení o přídavných jménech podtržených v textu je pravdivé?`,
    ['Tato přídavná jména jsou užita v různém pádě i v různém čísle.', 'Tato přídavná jména jsou užita ve stejném pádě i ve stejném čísle.', 'Tato přídavná jména jsou užita v různém pádě, ale ve stejném čísle.', 'Tato přídavná jména jsou užita ve stejném pádě, ale v různém čísle.'], 'A',
    'Vědci (komu?) <b>uznávanému</b> odborníkovi = 3. pád, č. jednotné. Od (koho?) <b>zdravých</b> lidí = 2. pád, č. množné.'),
  mc('28', 'c3.6', '<b>Souvětí:</b> Na koncert slavné kapely, který se bude konat v létě na stadionu, *****.<br>Kterou možnost je nutné doplnit, aby bylo souvětí gramaticky správné?',
    ['se v létě vyrazí snad všichni fanoušci', 'se už teď těší snad všichni fanoušci', 'bude v létě vystupovat pro všechny fanoušky', 'bude v létě termínem pro všechny fanoušky'], 'B',
    '<b>Těšit se na koncert</b> – správná vazba. „Vyrazit se“ neexistuje, u C a D chybí podmět, ke kterému by „na koncert“ patřilo.'),
  txt('29', 'c4.5', 'Na vynechané místo v ustáleném slovním spojení doplň příslušné <b>přídavné jméno</b> v náležitém tvaru.<br>Přestaň chodit kolem ***** kaše a řekni mi konečně, co se stalo.', ['horké'], 'Chodit kolem <b>horké</b> kaše = vyhýbat se tomu podstatnému.'),
  match('30', 'c2.7', 'Přiřaď k jednotlivým větným celkům (30.1–30.4) odpovídající tvrzení (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Na výlet jsme si vzali dva velký batohy a pláštěnky.', 'B', '<b>velký</b> batohy → spisovně velké (přídavné jméno).'],
    ['Babička nám upekla buchty s tvarohem a s povidlama.', 'A', 's <b>povidlama</b> → spisovně s povidly (podstatné jméno).'],
    ['Ten film jsme viděli už třikrát, ale furt nás baví.', 'F', '<b>furt</b> → spisovně pořád (příslovce).'],
    ['Tydle boty mi jsou malé, budu potřebovat jiné.', 'C', '<b>tydle</b> → spisovně tyhle (zájmeno).'],
  ], ['V tomto větném celku je užita nespisovná podoba podstatného jména.', 'V tomto větném celku je užita nespisovná podoba přídavného jména.', 'V tomto větném celku je užita nespisovná podoba zájmena.', 'V tomto větném celku je užita nespisovná podoba číslovky.', 'V tomto větném celku je užita nespisovná podoba slovesa.', 'V tomto větném celku je užita nespisovná podoba příslovce.']),
]);
