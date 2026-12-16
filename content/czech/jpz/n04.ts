// Test nanečisto z češtiny 4. Stavba, typy úloh a bodování podle JPZ 2025, 1. řádný termín (Cermat). Texty jsou naše.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const KUCH = vt('Výchozí texty k úlohám 2–4', `<b>TEXT 1</b><br>${verse(`Stojí u plotny od rána
kuchařka paní Marjána.
V hrncích to bublá, syčí, voní,
hladoví hosté hlavy kloní.

Učeň Tonda, velký <u>nešika</u>,
z kbelíku mu utekla štika.
Honí ji teď mezi hrnci,
štika skáče po polici.

Pak převrhne mísu těsta,
po zemi je bílá cesta.
Paní <u>kuchařka</u> se nezlobí,
jen se na Tondu usměje:

„Hlavu vzhůru, Tondo milý,
<b>i mistr tesař se někdy utne</b>,
chybami se člověk učí,
zítra už to půjde líp.“`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p><br><b>TEXT 2</b><br>U podstatného jména typu A (např. <i>průvodčí</i>, <i>choť</i>) nelze ze samotného tvaru 1. pádu čísla jednotného poznat, zda jde o muže, nebo o ženu. Poznáme to až při skloňování nebo z kontextu, např. <i>s průvodčím × s průvodčí</i>; <i>můj choť × moje choť</i>.<br>U podstatného jména typu B (např. <i>číšník</i>, <i>vědkyně</i>) to ze samotného tvaru 1. pádu čísla jednotného poznat lze.`);

const ORLOJ = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Pražský orloj patří k nejznámějším památkám hlavního města. Jeho nejstarší část sestrojil kolem roku 1410 hodinář Mikuláš z Kadaně. Orloj ukazuje nejen čas, ale i postavení Slunce a Měsíce na obloze. Nedávno byl opraven ciferník s pozlaceným lemem, <b>jenž</b> ukazuje i staročeský čas. Ozdobné mříže kolem orloje vyrobili místní kováři. Každou celou hodinu se v okénkách nad ciferníkem objeví dvanáct apoštolů. Podle pověsti nechali konšelé oslepit mistra Hanuše, který orloj opravoval, aby podobný stroj nesestrojil nikde jinde. Obyvatelé Prahy ale tuto pověst dnes berou spíš s úsměvem.<br><b>(2)</b> V květnu 1945 vyhořela Staroměstská radnice. Plameny zničily i dřevěné sochy apoštolů a orloj se zastavil. Nové apoštoly vyřezal z lipového dřeva sochař Vojtěch Sucharda a orloj se znovu rozběhl v roce 1948. Při poslední velké opravě v roce 2018 stál orloj skoro devět měsíců. Restaurátoři rozebrali stroj na stovky dílů a každý z nich pečlivě očistili. Hodinový stroj se prý od té doby zpožďuje nejvýš o několik sekund za týden. Na orloj se každý den dívají tisíce lidí. Jen málokdo z nich ale ví, kolik práce stojí za tím, aby se apoštolové objevovali přesně.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const LIPA = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br>Pan Kubíček byl odjakživa tvrdohlavý. Když v sobotu ráno uslyšel pod oknem motorovou pilu, ani si nedopil kávu. Vyběhl ven a postavil se před starou lípu, kterou kdysi zasadil jeho děda. Muž s pilou vypnul motor. Byl to vysoký hubený mladík v oranžové vestě, s helmou nakřivo a s pilinami ve vousech.<br>„Pane, uhněte, ten strom musí pryč. Je nemocný,“ řekl mladík.<br>„Nemocný? Ta lípa je zdravější než vy a já dohromady,“ odsekl pan Kubíček. „Kdo to rozhodl?“<br>„Radnice. Rozhodnutí visí na úřední desce od ledna.“<br>„Byl jsem se na tu desku podívat hned, jak mi to soused řekl.“<br>*****<br>„No jasně. Viselo tam. Jenže ve sklepě radnice, za stojanem na kola, kam nikdo normální nechodí!“<br>Mladík se Z ROZPAKŮ poškrábal na helmě. „Pane Kubíčku, já tu lípu musím porazit DO VEČERA. Jinak dostanu vynadáno.“<br>„Tak to máte smůlu, <u>ty trumpeto</u>,“ zavrčel pan Kubíček a pevně objal kmen.<br>Mladík si povzdechl, sedl si na obrubník a vytáhl telefon. „Šéfe, tady pán drží lípu. Jo, rukama. Ne, nepustí. Mám počkat?“<br>Pan Kubíček <u>stál u stromu</u> až do oběda. Pak za ním přišla manželka a přinesla mu chlebíčky a deštník, kdyby začalo pršet.<br>Odpoledne přijel úředník z radnice se svou <b>ženou</b>, která byla náhodou zahradnice. Prohlédla si lípu a řekla, že je úplně zdravá. Pan Kubíček to <b>již</b> věděl od začátku.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const CHAR = '<br><b>TEXT 2</b><br><b>Charakteristika vnější:</b> popis vzhledu literární postavy.<br><b>Charakteristika vnitřní typu A:</b> povahové vlastnosti postavy jsou v textu přímo pojmenovány (přídavnými nebo podstatnými jmény), např. <i>Eva je hodná; Petr je sobec.</i><br><b>Charakteristika vnitřní typu B:</b> povahové vlastnosti postavy nejsou přímo pojmenovány, ale vyplývají z popisu jejího jednání.';

const BONBON = vt('Výchozí text k úlohám 24–27', `<b>(1)</b> Koncem 60. let minulého století uskutečnil americký psycholog Walter Mischel pokus, který se proslavil jako bonbonový test. Do místnosti posadil čtyř- až šestileté dítě a položil před ně jeden bonbon. Pak mu nabídl dohodu: bonbon může sníst hned, a pokud vydrží asi patnáct minut počkat, než se vědec vrátí, dostane dva. Poté vědec odešel a dítě zůstalo samo. Mnohé děti si zakrývaly oči, zpívaly nebo si hrály s vlastními vlasy, jen aby pokušení <b>odolaly</b>. Celou dobu vydržela asi třetina z nich.<br>Po letech se Mischel ptal rodičů bývalých účastníků, ***** jsou jejich děti ve škole úspěšné. Zjistil, že děti, které tehdy vydržely, měly v průměru lepší výsledky. Mnozí z toho usoudili, že trpělivost předurčuje úspěch.<br><b>(2)</b> Novější <b>studie</b> však ukázaly, že roli hraje i prostředí, z něhož dítě pochází. ***** dítě vyrůstá v rodině, kde se sliby často neplní, dává smysl sníst bonbon hned. Proč čekat na odměnu, která možná nikdy nepřijde? Trpělivost se navíc dá trénovat. Zkuste to sami: příště si nechte poslední kousek čokolády na zítřek.`);

export const CJN4 = test('cjn4', '4', 'Test nanečisto z češtiny 4', 'Podle 1. řádného termínu 2025.', [
  mc('1', 'c1.5', `${vt('Výchozí text k úloze 1', 'Na kopci nad vesnicí stáli tři mohutné duby. Děti pod nimi každé léto stavěly bunkr.')}Které z následujících tvrzení je pravdivé?`,
    ['Výchozí text je zapsán pravopisně správně.', 'Výchozí text obsahuje chybu: místo <i>mohutné</i> má být <i>mohutní</i>.', 'Výchozí text obsahuje chybu: místo <i>stáli</i> má být <i>stály</i>.', 'Výchozí text obsahuje chybu: místo <i>stavěly</i> má být <i>stavěli</i>.'], 'C',
    '<b>Duby</b> jsou rod mužský neživotný: duby stály (jako hrady stály). „Děti stavěly“ je správně.'),
  mc('2', 'c5.4', `${KUCH}Které z následujících tvrzení odpovídá TEXTU 1?`,
    ['Kuchařka učně za jeho nehody netrestá, ale povzbuzuje ho.', 'Štika utekla Tondovi z rybníka, když ji chytal.', 'Hosté si stěžují, že na jídlo čekají příliš dlouho.', 'Tonda převrhl pytel mouky a zbělal od hlavy k patě.'], 'A',
    'Kuchařka se nezlobí a říká „Hlavu vzhůru“. Štika utekla z kbelíku, Tonda převrhl mísu těsta, o stížnostech hostů text nemluví.'),
  mc('3', 'c5.3', `${KUCH}Které z následujících tvrzení nejlépe vystihuje verš tučně vyznačený v TEXTU 1?`,
    ['V tomto verši je užita personifikace a jeho vyzněním je: Chyby dělají jen nezkušení lidé.', 'V tomto verši je užita personifikace a jeho vyzněním je: Chybu může udělat každý, i zkušený člověk.', 'V tomto verši je užito ustálené slovní spojení a jeho vyzněním je: Chyby dělají jen nezkušení lidé.', 'V tomto verši je užito ustálené slovní spojení a jeho vyzněním je: Chybu může udělat každý, i zkušený člověk.'], 'D',
    '„I mistr tesař se někdy utne“ je přísloví (ustálené spojení): chybovat může i ten, kdo to umí nejlépe.'),
  mc('4', 'c2.2', `${KUCH}Které z následujících tvrzení o slovech podtržených v TEXTU 1 je pravdivé? (Řeš podle definic v TEXTU 2.)`,
    ['Obě tato slova jsou podstatná jména typu A.', 'Podstatné jméno typu A je slovo nešika, nikoli však slovo kuchařka.', 'Podstatné jméno typu A je slovo kuchařka, nikoli však slovo nešika.', 'Žádné z těchto slov není podstatné jméno typu A.'], 'B',
    '<b>Nešika</b> může být muž i žena (ten nešika × ta nešika). <b>Kuchařka</b> je jasně žena (muž je kuchař).'),
  match('5', 'c3.1', 'Přiřaď k jednotlivým větám (5.1–5.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Z kuchyně se několikrát za sebou ozvalo hlasité bác.', 'D', 'Co se ozvalo? <b>bác</b> = citoslovce (neohebné). Přísudek <b>se ozvalo</b> je slovesný.'],
    ['Číst si večer v posteli je pro mě tím největším potěšením.', 'C', 'Podmět <b>číst</b> (infinitiv), přísudek <b>je potěšením</b> (jmenný se sponou).'],
    ['Nikdo z nás nečekal tak rychlý konec zápasu.', 'A', 'Podmět <b>nikdo</b> (zájmeno), přísudek <b>nečekal</b> (slovesný).'],
  ], ['Tato věta obsahuje podmět vyjádřený zájmenem a přísudek slovesný.', 'Tato věta obsahuje podmět vyjádřený slovesem v infinitivu a přísudek slovesný.', 'Tato věta obsahuje podmět vyjádřený slovesem v infinitivu a přísudek jmenný se sponou.', 'Tato věta obsahuje podmět vyjádřený neohebným slovním druhem a přísudek slovesný.', 'Tato věta obsahuje podmět vyjádřený neohebným slovním druhem a přísudek jmenný se sponou.']),
  multi('6', 'c4.6', `${vt('Výchozí text k úloze 6', 'černobílý · předvčerejší · starobylý · nezapomenutelný · rozhodnutí · okamžitě · vodotěsný · podzemní · nejzajímavější · obyčejný · přespolní · nedorozumění')}Vypiš z textu tři slova, z nichž každé obsahuje <b>dva kořeny</b>.`, ['černobílý', 'starobylý', 'vodotěsný'], 3,
    'Složená slova: <b>černo-bílý</b>, <b>staro-bylý</b>, <b>vodo-těsný</b>. Ostatní slova mají jen předpony (před-, pod-, pře-, nej-, ne-, roz-) a jeden kořen.'),
  yn('7', 'c6.1', `${ORLOJ}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Nejstarší část orloje je dnes (v roce 2026) starší než 600 let.', 'A', 'Asi 1410 → 2026 je přes 600 let.'],
    ['Původní sochy apoštolů byly vyřezány z lipového dřeva.', 'N', 'Z lipového dřeva jsou až nové sochy od Suchardy.'],
    ['Po požáru v květnu 1945 orloj nefungoval déle než dva roky.', 'A', 'Zastavil se v květnu 1945 a rozběhl se až v roce 1948.'],
    ['Nejstarší část orloje sestrojil mistr Hanuš.', 'N', 'Sestrojil ji Mikuláš z Kadaně, Hanuš orloj podle pověsti opravoval.'],
  ]),
  multi('8', 'c2.2', `${ORLOJ}Vypiš z první části textu tři podstatná jména, která se skloňují podle vzoru <b>muž</b>. Piš je ve tvaru, v jakém jsou v textu. (Vlastní jména neposuzuj.)`, ['hodinář', 'kováři', 'obyvatelé'], 3,
    '<b>hodinář</b>, <b>kováři</b>, <b>obyvatelé</b> (muž – muži). Pozor: <i>apoštolů, konšelé, mistra</i> jsou vzor pán, <i>orloj, stroj, Měsíce</i> vzor stroj.'),
  mc('9', 'c6.3', `${ORLOJ}Která z následujících informací je ve výchozím textu předkládána jako <b>nejméně jistá</b>?`,
    ['informace, že radnice vyhořela v květnu 1945', 'informace, že nové apoštoly vyřezal Vojtěch Sucharda', 'informace, že se stroj zpožďuje nejvýš o několik sekund za týden', 'informace, že oprava v roce 2018 trvala skoro devět měsíců'], 'C',
    'Slovo <b>prý</b> ukazuje, že autor to jen slyšel a neručí za to.'),
  mc('10', 'c6.5', `${ORLOJ}Které z následujících tvrzení o zájmenu tučně vyznačeném v textu je pravdivé?`,
    ['Z gramatického hlediska toto zájmeno odkazuje pouze ke slovu ciferník, z hlediska smyslu však jak ke slovu ciferník, tak ke slovu lem.', 'Z gramatického hlediska může toto zájmeno odkazovat jak ke slovu ciferník, tak ke slovu lem, z hlediska smyslu je však zřejmé, že odkazuje ke slovu lem.', 'Z gramatického hlediska toto zájmeno odkazuje pouze ke slovu lem, z hlediska smyslu však jak ke slovu ciferník, tak ke slovu lem.', 'Z gramatického hlediska může toto zájmeno odkazovat jak ke slovu ciferník, tak ke slovu lem, z hlediska smyslu je však zřejmé, že odkazuje ke slovu ciferník.'], 'D',
    'Ciferník i lem jsou rodu mužského, takže gramaticky jde o obojí. Čas ale ukazuje <b>ciferník</b>, ne jeho lem.'),
  mc('11', 'c4.4', `${ORLOJ}Ve které možnosti je vztah mezi slovy nejpodobnější vztahu <b>DŘEVO – APOŠTOL</b> (socha z textu)? Pořadí slov musí odpovídat.`,
    ['stůl – deska', 'vlna – svetr', 'chléb – mouka', 'sklenice – voda'], 'B',
    'Z dřeva je vyřezaný apoštol, z vlny je upletený svetr: <b>materiál – výrobek</b>. U chleba a mouky je pořadí obrácené.'),
  mc('12', 'c3.6', '<b>Souvětí:</b> *****, jehož fotografie zachycují všední život horských vesnic, se letos dostalo nejvyššího uznání.<br>Kterou možnost je nutné doplnit, aby bylo souvětí gramaticky správné?',
    ['Mladý fotograf', 'Mladý fotograf svými snímky', 'Mladému fotografovi', 'Mladému fotografovi svými snímky'], 'C',
    'Dostalo se uznání (komu?) – <b>mladému fotografovi</b>. „Svými snímky“ by se ke slovesu nehodilo.'),
  yn('13', 'c1.5', 'Rozhodni o každém souvětí, zda je zapsáno pravopisně správně (ANO), nebo ne (NE).', [
    ['Babička měla natolik dobrou paměť, že si pamatovala jména všech svých spolužaček.', 'A', 'Vše je správně.'],
    ['Psi, kteří se honili po zahradě, rozhrabali sousedovi záhon.', 'A', 'Psi (životné) se honili – -i je správně.'],
    ['Nové výtahy, které firma loni namontovala, se pořád kazili.', 'N', 'Výtahy (neživotné) se kazily.'],
    ['Všechny přihlášky podané po termínu musí být vráceny uchazečům.', 'A', 'Přihlášky (ženský rod) musí být vráceny – správně.'],
  ]),
  txt('14.1', 'c2.5', `${vt('Výchozí text k úloze 14', 'Z ***** stran náměstí se ozýval smích. Knihu, ••••• od dědečka k narozeninám, si Ondra hned začal číst.')}Napiš náležitý spisovný tvar slova <b>oba</b>, který patří na první vynechané místo (*****).`, ['obou'], 'Z (koho, čeho?) <b>obou</b> stran.'),
  txt('14.2', 'c2.5', `${vt('Výchozí text k úloze 14', 'Z ***** stran náměstí se ozýval smích. Knihu, ••••• od dědečka k narozeninám, si Ondra hned začal číst.')}Napiš náležitý spisovný tvar slova <b>darovaný</b>, který patří na druhé vynechané místo (•••••).`, ['darovanou'], 'Knihu (4. pád, ženský rod) <b>darovanou</b> od dědečka.'),
  ord('15', 'Seřaď jednotlivé části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Ema došla ke čtvrté dráze a postavila se na blok. Hala ztichla. Rozhodčí zvedl ruku a ozval se pronikavý hvizd.',
    'Když udeřila dlaní do stěny, vynořila se a otočila se k výsledkové tabuli. Vedle jejího jména svítila jednička.',
    'Klára už stála u svého bloku a protahovala si ramena. Ani se neohlédla. Ema cítila, jak se jí rozbušilo srdce: soupeřka vypadala úplně klidně.',
    'V posledním bazénu už nemyslela na Kláru ani na diváky. Viděla jen černou čáru na dně a stěnu, která se pomalu přibližovala. Zabrala ze všech sil.',
    'Skočila do vody a soustředila se jen na tempa. První bazén jí šel lehce. Po obrátce ale zahlédla vedle sebe modrou čepici – Klára byla o kus vpředu.',
    'Když Ema vyšla z šatny k bazénu, tribuna byla zaplněná do posledního místa. Hledala očima Kláru. Od loňského mistrovství, kdy ji Klára porazila o setinu, na ni nemohla přestat myslet.',
  ], 'FCAEDB', 'Příchod k bazénu (F) → Klára už stojí u bloku (C) → Ema na bloku, hvizd (A) → skok, Klára vpředu (E) → poslední bazén (D) → dohmat a výsledek (B).'),
  multi('16', 'c1.1', `${vt('Výchozí text k úloze 16', 'Pokud pojedete na Vysočinu, zastavte se v jedné malé vesnici u Žďáru. Ve zdejším mlínském areálu najdete opravený vodní mlýn ze 17. století. Stojí u potoka a jeho kamené zdi jsou silné přes metr. Dlouho chátral, před několika lety ho však noví majitelé koupili a opravili. Dnes je znovu sprovozněn a návštěvníci si mohou prohlédnout, jak se kdysi mlela mouka. <u>Vyhlášenou</u> atrakcí je velké mlýnské kolo, které se točí jen díky síle vody. V přilehlé pekárně si koupíte chléb upečený z místní mouky. Výlet do mlýna je vyjímečný zážitek pro celou rodinu.')}Najdi v textu čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru). Podtržené výrazy jsou zapsány správně.`, ['mlýnském', 'kamenné', 'zprovozněn', 'výjimečný'], 4,
    '<b>mlýnském</b> (mlýn – vyjmenované slovo), <b>kamenné</b> (kámen + -ný → nn), <b>zprovozněn</b> (uvést do provozu, předpona z-), <b>výjimečný</b> (výjimka).'),
  mc('17', 'c6.6', `${vt('Výchozí text k úloze 17', '<b>Hanami</b><br>Na jaře se v japonských parcích scházejí tisíce lidí. Rozloží si deky pod rozkvetlými sakurami, jedí, zpívají a obdivují růžové květy. Tento zvyk se nazývá hanami (tj. pozorování květů) a jeho kořeny sahají více než tisíc let do minulosti.<br>Původně se hanami týkalo jen císařského dvora. Šlechtici skládali o květech básně a pořádali hostiny. Později se zvyk rozšířil mezi všechny obyvatele. Dnes japonská televize dokonce každý den hlásí, kde právě sakury kvetou.<br>Pokud chcete hanami zažít, jeďte do Japonska koncem března nebo začátkem dubna. Pospěšte si však: sakury kvetou jen asi týden.')}Které slovní hodnocení nejlépe odpovídá výchozímu textu?`,
    ['Úkolem bylo napsat reklamní text cestovní kanceláře a zadání jsi splnil. Dobře jsi rozčlenil text do odstavců, oceňuji i vysvětlení termínu hanami. Titulek by ale mohl být poutavější.', 'Úkolem bylo napsat publicistický text o nějaké zahraniční tradici a zadání jsi splnil. Oceňuji poutavý titulek. Příště se ale soustřeď na členění textu (poslední dva odstavce spoj) a nepoužívej termíny jako hanami.', 'Úkolem bylo napsat reklamní text cestovní kanceláře a zadání jsi splnil. Oceňuji poutavý titulek. Příště se ale soustřeď na členění textu (poslední dva odstavce spoj) a nepoužívej termíny jako hanami.', 'Úkolem bylo napsat publicistický text o nějaké zahraniční tradici a zadání jsi splnil. Dobře jsi rozčlenil text do odstavců, oceňuji i vysvětlení termínu hanami. Titulek by ale mohl být poutavější.'], 'D',
    'Text informuje o tradici (publicistika), nic neprodává. Odstavce mají každý své téma, termín je vysvětlen v závorce. Titulek „Hanami“ je strohý.'),
  yn('18', 'c6.1', `${LIPA()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Lípu před domem kdysi zasadil otec pana Kubíčka.', 'N', 'Zasadil ji jeho děda.'],
    ['Rozhodnutí o kácení lípy viselo podle mladíka na úřední desce od ledna.', 'A', '„Rozhodnutí visí na úřední desce od ledna.“'],
    ['Mladík nakonec lípu porazil, protože to musel stihnout do večera.', 'N', 'Zahradnice řekla, že je lípa zdravá; o kácení text nemluví.'],
    ['Manželka přinesla panu Kubíčkovi kromě jídla i deštník.', 'A', '„přinesla mu chlebíčky a deštník“'],
  ]),
  txt('19.1', 'c3.2', `${LIPA()}Napiš druh příslovečného určení, kterým je v TEXTU 1 větný člen <b>z rozpaků</b>. (Slovem, bez zkratek.)`, ['příčiny', 'příčinné', 'důvodu', 'důvodové', 'příslovečné určení příčiny'], 'Poškrábal se (proč?) <b>z rozpaků</b> – příslovečné určení příčiny.'),
  txt('19.2', 'c3.2', `${LIPA()}Napiš druh příslovečného určení, kterým je v TEXTU 1 větný člen <b>do večera</b>. (Slovem, bez zkratek.)`, ['času', 'časové', 'příslovečné určení času'], 'Musím porazit (dokdy?) <b>do večera</b> – příslovečné určení času.'),
  mc('20', 'c5.4', `${LIPA(CHAR)}Která možnost vystihuje TEXT 1? (Řeš podle definic v TEXTU 2.)`,
    ['Text obsahuje stručnou vnější charakteristiku mladíka, nikoli však pana Kubíčka. Jedna z postav je charakterizována pomocí charakteristiky vnitřní typu A.', 'Text obsahuje stručnou vnější charakteristiku mladíka i pana Kubíčka. Jedna z postav je charakterizována pomocí charakteristiky vnitřní typu A.', 'Text obsahuje stručnou vnější charakteristiku mladíka i pana Kubíčka. Charakteristika vnitřní typu A v textu není.', 'Text obsahuje stručnou vnější charakteristiku mladíka, nikoli však pana Kubíčka. Charakteristika vnitřní typu A v textu není.'], 'A',
    'Vzhled je popsán jen u mladíka (vysoký, hubený, oranžová vesta). O panu Kubíčkovi text přímo říká, že byl <b>tvrdohlavý</b> = typ A.'),
  mc('21', 'c6.5', `${LIPA()}Které tvrzení o vynechaném místě (*****) v TEXTU 1 je pravdivé? (Doplnit lze jen úsek, který zachová návaznost textu.)`,
    ['Lze doplnit jak úsek Mladík se zeptal: „A najdete ho?“, tak úsek Mladík se zeptal, jestli ho najde.', 'Lze doplnit jak úsek Mladík se zeptal: „A našel jste ho?“, tak úsek Mladík se zeptal, jestli ho našel.', 'Lze doplnit jak úsek Mladík se zeptal: „A našel jste ho?“, tak úsek Mladík se zeptal, jestli jsem ho našel.', 'Lze doplnit jak úsek Mladík se zeptal: „A najdete ho?“, tak úsek Mladík se zeptal, jestli ho najdu.'], 'B',
    'Pan Kubíček už na desce byl, takže otázka je v minulém čase. V nepřímé otázce mluví vypravěč o panu Kubíčkovi ve 3. osobě: <b>jestli ho našel</b>.'),
  mc('22', 'c4.2', `${LIPA()}Které tvrzení o slovních spojeních podtržených v TEXTU 1 je pravdivé?`,
    ['Každé z těchto spojení je v daném kontextu citově zabarvené.', 'Pouze spojení ty trumpeto je v daném kontextu citově zabarvené.', 'Pouze spojení stál u stromu je v daném kontextu citově zabarvené.', 'Žádné z těchto spojení není v daném kontextu citově zabarvené.'], 'B',
    '<b>Ty trumpeto</b> je hanlivé oslovení (citově zabarvené). „Stál u stromu“ je neutrální.'),
  mc('23', 'c2.1', `${LIPA()}Které tvrzení o slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['<i>Ženou</i> je v textu sloveso a <i>již</i> je v textu zájmeno.', '<i>Ženou</i> je v textu podstatné jméno a <i>již</i> je v textu zájmeno.', '<i>Ženou</i> je v textu sloveso a <i>již</i> je v textu neohebné slovo.', '<i>Ženou</i> je v textu podstatné jméno a <i>již</i> je v textu neohebné slovo.'], 'D',
    'Přijel se svou (kým?) <b>ženou</b> = podstatné jméno žena. <b>Již</b> tu znamená „už“ = příslovce, neohebné.'),
  yn('24', 'c6.1', `${BONBON}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Pokusu se účastnily i děti mladší než čtyři roky.', 'N', 'Děti byly čtyř- až šestileté.'],
    ['Během pokusu zůstal vědec s dítětem v místnosti celou dobu.', 'N', 'Vědec odešel a dítě zůstalo samo.'],
    ['Většina dětí celou dobu nevydržela.', 'A', 'Vydržela jen asi třetina.'],
    ['Mischel zjišťoval školní úspěchy dětí tak, že se ptal jejich učitelů.', 'N', 'Ptal se rodičů.'],
  ]),
  mc('25', 'c6.6', `${BONBON}Které z následujících tvrzení <b>neodpovídá</b> výchozímu textu?`,
    ['Účelem textu je přesvědčit rodiče, aby svým dětem nedávali sladkosti.', 'V druhé části se autor přímo obrací na čtenáře.', 'Autor stručně vysvětluje, proč může mít smysl sníst bonbon hned.', 'První část textu obsahuje popis konkrétního pokusu.'], 'A',
    'Text o pokusu informuje, nic takového rodičům neradí. „Zkuste to sami“ = obrací se na čtenáře.'),
  mc('26', 'c4.4', `${BONBON}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['V daném kontextu je synonymem slova odolat slovo podlehnout a synonymem slova studie slovo výzkum.', 'V daném kontextu je synonymem slova odolat slovo vzdorovat a synonymem slova studie slovo povídka.', 'V daném kontextu je synonymem slova odolat slovo vzdorovat a synonymem slova studie slovo výzkum.', 'V daném kontextu je synonymem slova odolat slovo podlehnout a synonymem slova studie slovo povídka.'], 'C',
    '<b>Odolat</b> = vzdorovat (podlehnout je opak). <b>Studie</b> = odborný výzkum, ne povídka.'),
  mc('27', 'c3.5', `${BONBON}Na každé ze dvou vynechaných míst (*****) je nutné doplnit jedno slovo. Kdy budou oba větné celky smysluplné a gramaticky správné?`,
    ['když na první místo doplníme pokud a na druhé zda', 'když na každé místo doplníme zda', 'když na každé místo doplníme pokud', 'když na první místo doplníme zda a na druhé pokud'], 'D',
    'Ptal se, <b>zda</b> jsou úspěšné (nepřímá otázka). <b>Pokud</b> dítě vyrůstá… (podmínka).'),
  mc('28', 'c3.6', 'Ve kterém z následujících větných celků <b>není</b> správně zapsána interpunkce?',
    ['Když skončila bouřka, vyšli jsme opatrně ven.', 'Kniha, kterou mi půjčila sestra se mi moc líbila.', 'Zeptej se, prosím, paní učitelky, kdy bude test.', 'Byl unavený, ale přesto úkol dokončil.'], 'B',
    'Vložená vedlejší věta musí být oddělena z obou stran: Kniha, kterou mi půjčila sestra<b>,</b> se mi moc líbila.'),
  txt('29', 'c4.3', 'Na vynechané místo v ustáleném slovním spojení doplň příslušné <b>přídavné jméno</b> v náležitém tvaru.<br>Po celodenním výletu na kolech jsme v noci spali jako *****.', ['zabití'], 'Ustálené přirovnání: spát jako <b>zabitý</b>, v množném čísle <b>zabití</b>.'),
  match('30', 'c4.1', 'Přiřaď k jednotlivým tvrzením (30.1–30.4) souvětí (A–F), které patří na vynechané místo. Žádnou možnost nepřiřazuj víckrát.', [
    ['Sloveso <i>běžet</i> je v souvětí <i>Pospěš si, film už běží deset minut</i> užito ve stejném významu jako v souvětí *****', 'C', 'Běží = promítá se, vysílá se (v rádiu běží pořad).'],
    ['Sloveso <i>běžet</i> je v souvětí <i>Nech motor běžet, hned jsem zpátky</i> užito ve stejném významu jako v souvětí *****', 'F', 'Běží = je v chodu, funguje (pračka běží).'],
    ['Sloveso <i>běžet</i> je v souvětí <i>Mám pocit, že o prázdninách čas běží rychleji</i> užito ve stejném významu jako v souvětí *****', 'A', 'Běží = ubíhá (roky běžely).'],
    ['Sloveso <i>běžet</i> je v souvětí <i>Pes běžel přes louku za míčem</i> užito ve stejném významu jako v souvětí *****', 'D', 'Běžet = rychle se pohybovat po nohou.'],
  ], ['Roky běžely a z dětí, které si hrály na dvoře, byli dospělí.', 'Musíme vyhrát, protože teď běží o všechno.', 'Zapni rádio, právě tam běží můj oblíbený pořad.', 'Celou cestu na zastávku jsem běžela, abych stihla autobus.', 'Když to uslyšel, běžel mu mráz po zádech.', 'Pračka běží už dvě hodiny, asi se porouchala.']),
]);
