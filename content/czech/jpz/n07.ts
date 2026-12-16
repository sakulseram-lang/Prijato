// Test nanečisto z češtiny 7. Stavba, typy úloh a bodování podle JPZ 2025, 2. náhradní termín (Cermat). Texty jsou naše.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const LAVICKA = vt('Výchozí texty k úlohám 2–4', `<b>TEXT 1</b><br>${verse(`(1) Pod lípou stojí lavička,
dědeček na ní dřímá,
je <u>zdráv</u>, jen trochu unavený,
a vítr mu vlasy čechrá.

(2) Babička z kuchyně vyjde ven
v zástěře, s hrnkem kávy,
kos na komíně zpívá zas
a čmelák bzučí v trávě.

(3) Sedne si k němu, je <u>spokojena</u>,
nic neříká, jen se dívá,
<b>jak slunce si lehlo na střechy
a pomalu je zahřívá.</b>

(4) Dědeček se probudí, usměje se:
„To jsem si zdříml, co?“
A ona mu podá hrnek kávy
jako už tisíckrát předtím.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p><br><b>TEXT 2</b><br>Některá přídavná jména mají jak dlouhé tvary (např. <i>zdravý, zdravá</i>), tak krátké tvary (např. <i>zdráv, zdráva</i>). Dlouhé tvary mají v koncovce dlouhou samohlásku (např. <i>zdrav-ý</i>), krátké tvary dlouhou samohlásku v koncovce nemají.<br><i>Pozn. Koncovka je část slova na jeho konci, která se při skloňování mění.</i>`);

const METRO = vt('Výchozí text k úlohám 6–10', `<b>(1)</b> Myšlenka podzemní dráhy se v Praze objevila už roku 1898, kdy přišel s návrhem poslanec Ladislav Rott. Návrh byl ale odmítnut, protože <b>ho</b> radní považovali za příliš drahý. Lidé se tak dál vozili tramvajemi, <b>jež</b> byly v té době nejrychlejším dopravním prostředkem ve městě. Později se počítalo s podzemní tramvají, v roce 1967 však padlo rozhodnutí stavět metro.<br><b>(2)</b> Stavba první trasy začala ještě téhož roku. Tunely se razily ve skále i pod Vltavou a místy stavbu komplikovalo měkké podloží. <u>Stanice navrhovali přední architekti a jejich výzdoba byla svěřena výtvarníkům.</u> První úsek trasy C mezi stanicemi Sokolovská (dnes Florenc) a Kačerov byl otevřen v květnu 1974. Měl devět stanic a délku asi 6,6 km. V roce 1978 přibyla trasa A a v roce 1985 trasa B. Metro dnes propojuje většinu městských čtvrtí a několik vlakových nádraží, na letiště však zatím nevede. Nejhlouběji leží stanice Náměstí Míru, asi 53 metrů pod povrchem.<br><b>(3)</b> V srpnu 2002 zasáhla Prahu povodeň a voda zatopila 19 stanic. Na některých úsecích se jezdilo až po půl roce. Dnes metro denně přepraví přes milion cestujících. V některých stanicích najdete i drobné OBCHODY (TJ. TRAFIKY, PEKÁRNY A KVĚTINÁŘSTVÍ).<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const CUKR = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br><b>(1)</b> Při našem jarním výletu do Florencie zažil Pavel menší dobrodružství. Naproti našemu penzionu byla cukrárna, kde měli ve vitríně spoustu dortíků. Já, Ondra a Pavel jsme kolem chodili denně a Pavel pokaždé tvrdil, že takový dortík by udělal radost jeho babičce. Na babičku myslel celou cestu: každý den jí volal a z každého města jí posílal pohlednici. Podle mě to trochu přehání. Jakožto vnuk odmítám takový vzor následovat.<br>Jednou ve čtvrtek se Pavel vydal do té cukrárny. Čekali jsme na něj v penzionu dvě hodiny. Když se vrátil, nesl jen jednu velkou cuketu a na naše otázky odpovídal <b>stroze</b>. Až večer v kupé vlaku do Říma, když jsme zůstali sami, Pavel spustil: „Víš, Kubo, ti Italové jsou <b>zvláštní</b>. Netvrdím, že mluvím italsky plynně, ale <b>obvykle</b> se domluvím docela <b>srozumitelně</b>. Prodavačka se usmála <u>a co prý si přeju</u>. Ukážu na dortík a řeknu, že k němu chci ještě sáček cukru. Ona vykulila oči a odběhla dozadu. Vrátila se s cuketou. Tak jí to vysvětluju znovu. <u>‚Ale já chci cukr,‘ povídám jí důrazně.</u> Ona jen ukazuje na cuketu. Nakonec jsem ji zaplatil a odešel bez dortíku. Pak jsem dvě hodiny bloudil městem, abych se uklidnil.“<br><b>(2)</b> „A jak jsi tomu sladkému prášku říkal?“ zeptal jsem se zvědavě.<br>„No, zucchina. Tak se to přece řekne, ne?“<br>„To je právě ta zelená zelenina, co nosíš v tašce. Bílý cukr se řekne zucchero.“<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const NESKL = '<br><b>TEXT 2</b><br>Nesklonná podstatná jména mají ve všech pádech obou čísel stejný tvar. Většinou jde o přejatá slova zakončená na samohlásku, např. <i>menu</i> (menu bylo zajímavé, sestavil jsem menu, v menu byly chyby).';

const PLAST = vt('Výchozí text k úlohám 25–28', '<b>(1)</b> Japonským vědcům se v roce 2016 podařilo najít bakterii, která dokáže rozkládat plast. Objevili ji ve vzorcích kalu odebraných u závodu na recyklaci plastových lahví. ***** velkému překvapení vědců bakterie tenkou plastovou fólii rozložila zhruba za šest týdnů. Na silnější plast však byla příliš pomalá. ***** jde o důležitý objev.<br>Plastové lahve se v přírodě rozkládají stovky let. Dosud se proto vědci snažili hlavně omezit jejich výrobu a zlepšit recyklaci. V roce 2018 zkoumal tým britských a amerických vědců enzym, který bakterie k rozkladu plastu používá, a nečekaně vytvořil jeho <b>účinnější</b> verzi.<br><b>(2)</b> „Je to <b>zásadní</b> krok. Pokud se nám podaří enzym dál vylepšit, mohli bychom jednou plasty recyklovat stále dokola,“ uvedl v jednom rozhovoru člen výzkumného týmu. Novinářům také vysvětlil, že výzkum potrvá ještě mnoho let.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test podle skutečného objevu.)</p>');

export const CJN7 = test('cjn7', '7', 'Test nanečisto z češtiny 7', 'Podle 2. náhradního termínu 2025.', [
  mc('1', 'c1.1', 'Která z následujících vět <b>není</b> zapsána pravopisně správně?',
    ['Obrovské billboardy lákaly kolemjdoucí na nový muzikál.', 'Včerejší představení bylo vyprodané do posledního místa.', 'Na výlet do hor si s sebou vzal nové boty s protiskluzovou podrážkou.', 'Zítřejší vyhlášení výsledků proběhne ve školní tělocvyčně.'], 'D',
    'Správně <b>tělocvičně</b> – po č se píše vždy i.'),
  mc('2', 'c5.4', `${LAVICKA}Které z následujících tvrzení odpovídá TEXTU 1?`,
    ['Dědečka probudil zpěv kosa na komíně.', 'Babička přinesla ven hrnek kávy, který pak podala dědečkovi.', 'Babička dědečkovi vyprávěla, co nového u sousedů.', 'Dědeček přesně určil, jak dlouho spal.'], 'B',
    'Babička vyjde „s hrnkem kávy“ a v poslední sloce „mu podá hrnek kávy“. Proč se dědeček probudil, text neříká; babička nic neříká.'),
  mc('3', 'c2.4', `${LAVICKA}Které tvrzení o dvou přídavných jménech podtržených v TEXTU 1 je pravdivé? (Řeš podle TEXTU 2.)`,
    ['Jak zdráv, tak spokojena jsou krátké tvary.', 'Ani zdráv, ani spokojena nejsou krátké tvary.', 'Pouze zdráv je krátký tvar přídavného jména.', 'Pouze spokojena je krátký tvar přídavného jména.'], 'A',
    '<b>zdráv</b> (dlouhý tvar zdravý) i <b>spokojena</b> (dlouhý tvar spokojená) nemají v koncovce dlouhou samohlásku – oba jsou krátké.'),
  mc('4', 'c5.2', `${LAVICKA}Které tvrzení o verších tučně vyznačených ve třetí sloce TEXTU 1 je pravdivé?`,
    ['Pomocí personifikace je zde vyjádřeno, že slunce svítí a hřeje na střechy.', 'Pomocí personifikace je zde vyjádřeno, že slunce zapadlo za střechy.', 'Přímo, tj. bez personifikace, je zde vyjádřeno, že slunce svítí a hřeje na střechy.', 'Přímo, tj. bez personifikace, je zde vyjádřeno, že slunce zapadlo za střechy.'], 'A',
    'Slunce si „lehlo“ jako člověk = personifikace. Znamená to, že na střechy svítí a „pomalu je zahřívá“.'),
  match('5', 'c3.3', 'Přiřaď k jednotlivým souvětím (5.1–5.4) odpovídající tvrzení (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Zavolala mu, aby cestou domů nezapomněl koupit mléko.', 'A', 'Zavolala (proč?) / aby nezapomněl – dvě věty, druhá rozvíjí sloveso.'],
    ['Sestra neumí plavat, a proto se rozhodla, že se přihlásí do kurzu.', 'E', 'Neumí plavat / a proto se rozhodla / (co?) že se přihlásí – třetí věta rozvíjí sloveso druhé věty.'],
    ['Ztratil jsem klíče od sklepa, které mi včera půjčila babička.', 'B', 'Klíče (které?) které mi půjčila – druhá věta rozvíjí podstatné jméno.'],
    ['Když jsme přišli domů, našli jsme na stole dopis, který nám poslal strýc.', 'F', 'Když jsme přišli / našli jsme dopis / (jaký?) který nám poslal strýc – třetí rozvíjí podstatné jméno druhé věty.'],
  ], ['Toto souvětí se skládá ze dvou vět: druhá věta rozvíjí sloveso z první věty.', 'Toto souvětí se skládá ze dvou vět: druhá věta rozvíjí podstatné jméno z první věty.', 'Toto souvětí se skládá ze tří vět: druhá věta rozvíjí sloveso z první věty.', 'Toto souvětí se skládá ze tří vět: druhá věta rozvíjí podstatné jméno z první věty.', 'Toto souvětí se skládá ze tří vět: třetí věta rozvíjí sloveso z druhé věty.', 'Toto souvětí se skládá ze tří vět: třetí věta rozvíjí podstatné jméno z druhé věty.']),
  yn('6', 'c6.1', `${METRO}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Metro začalo v Praze jezdit víc než 70 let poté, co se objevila myšlenka podzemní dráhy.', 'A', '1898 → 1974 je 76 let.'],
    ['Trasa B byla otevřena dříve než trasa A.', 'N', 'A v roce 1978, B až v roce 1985.'],
    ['Při povodni v roce 2002 byla zatopena většina stanic metra.', 'N', 'Text uvádí 19 stanic, ale neříká, kolik jich bylo celkem.'],
    ['Stanice Florenc se dříve jmenovala Sokolovská.', 'A', '„Sokolovská (dnes Florenc)“'],
  ]),
  mc('7', 'c6.5', `${METRO}Které tvrzení o zájmenech tučně vyznačených v textu je pravdivé, vezmeme-li v potaz i smysl sdělení?`,
    ['Zájmeno <i>ho</i> odkazuje ke slovu Rott, zájmeno <i>jež</i> odkazuje ke slovu tramvaje.', 'Zájmeno <i>ho</i> odkazuje ke slovu návrh, zájmeno <i>jež</i> odkazuje ke slovu lidé.', 'Zájmeno <i>ho</i> odkazuje ke slovu návrh, zájmeno <i>jež</i> odkazuje ke slovu tramvaje.', 'Zájmeno <i>ho</i> odkazuje ke slovu Rott, zájmeno <i>jež</i> odkazuje ke slovu lidé.'], 'C',
    'Radní považovali za drahý <b>návrh</b>. Nejrychlejším prostředkem byly <b>tramvaje</b>, ne lidé.'),
  mc('8', 'c2.6', `${METRO}V souvětí podtrženém v textu jsou užita slovesa <i>navrhovat</i> a <i>svěřit</i>. Které tvrzení o nich je pravdivé?`,
    ['Obě slovesa jsou užita v činném rodě.', 'Obě slovesa jsou užita v trpném rodě.', 'Sloveso navrhovat je užito v činném rodě, sloveso svěřit v trpném rodě.', 'Sloveso navrhovat je užito v trpném rodě, sloveso svěřit v činném rodě.'], 'C',
    'Architekti <b>navrhovali</b> (dělali to sami) = činný rod. Výzdoba <b>byla svěřena</b> = trpný rod.'),
  mc('9', 'c4.3', `${METRO}Které tvrzení o úseku zapsaném v textu velkými písmeny je pravdivé?`,
    ['Slovo obchod je v tomto úseku významově nadřazené pouze jednomu slovu, a to pekárna.', 'Slovo obchod je v tomto úseku významově nadřazené celkem dvěma slovům, a to trafika a pekárna.', 'Slovo obchod je v tomto úseku významově nadřazené celkem třem slovům, a to trafika, pekárna a květinářství.', 'Slovo obchod není v tomto úseku významově nadřazené žádnému slovu.'], 'C',
    'Trafika, pekárna i květinářství jsou druhy <b>obchodů</b>.'),
  multi('10', 'c2.2', `${METRO}Vypiš z druhé části textu tři podstatná jména <b>rodu středního</b>, která jsou v 1. pádě čísla jednotného <b>tříslabičná</b>. (Vlastní jména neposuzuj.)`, ['podloží', 'nádraží', 'letiště'], 3,
    '<b>podloží</b> (pod-lo-ží), <b>nádraží</b> (ná-dra-ží), <b>letiště</b> (le-tiš-tě). Metro a místo mají jen dvě slabiky.'),
  yn('11', 'c1.5', 'Rozhodni o každém souvětí, zda je zapsáno pravopisně správně (ANO), nebo ne (NE).', [
    ['Uhlově černé vlasy jí padaly do čela a zakrývaly jí oči.', 'A', 'Vše je správně.'],
    ['Když to aspoň nezkusíš, nikdy se nedozvíš, jestli to umíš.', 'A', 'Vše je správně.'],
    ['Dřevěnné chaloupky na kraji lesa byly skromné, ale útulné.', 'N', 'Správně <b>dřevěné</b> (dřevo + -ěný).'],
    ['Balík nám dosud nepřišel, sestra zřejmně napsala špatnou adresu.', 'N', 'Správně <b>zřejmě</b> (zřejmý → zřejmě).'],
  ]),
  txt('12', 'c4.5', 'Na vynechané místo v české pranostice doplň příslušné <b>sloveso</b> v náležitém tvaru.<br>Medardova kápě, čtyřicet dní *****.', ['kape'], 'Medardova kápě, čtyřicet dní <b>kape</b>.'),
  ord('13', 'Seřaď jednotlivé části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Bouře mi vzala všechno – batoh, mapu i odvahu. Třásl jsem se zimou a styděl se, že jsem tak hloupě zabloudil. Stařec ale beze slova sundal z věšáku huňatý kožich a přehodil mi ho přes ramena.',
    'Pak je pustil a povzdechl si. Věděl jsem, že do hor každou zimu vyrazí spousta odvážlivců a mnozí se vrátí s omrzlinami, protože nemají správné vybavení.',
    'Kožich byl těžký a voněl kouřem a senem. Stařec mě posadil ke kamnům a dlouho si mě prohlížel: „Odkud jsi, chlapče?“',
    '„Tak koho nám to dnes vánice přivála až ke dveřím?“ zabručel stařec, když mě našel ležet na prahu chalupy. Pokusil jsem se vstát, ale nohy mě neposlouchaly.',
    'Mně pomohlo jen to, že jsem měl dědovy vlněné rukavice. Proto mi stařec dovolil zůstat, i když měl v chalupě sotva dost jídla pro sebe. Teplé ruce jsou totiž v horách to nejdůležitější.',
    'Nedokázal jsem odpovědět. Jméno naší vesnice mi z hlavy zmizelo jako stopa ve sněhu. Jen jsem mlčky zíral do ohně. „Ukaž ruce,“ řekl stařec a vzal mé zmrzlé prsty do svých dlaní.',
  ], 'DACFBE', 'Stařec najde chlapce (D) → dá mu kožich (A) → kožich, otázka „Odkud jsi?“ (C) → neodpoví, „Ukaž ruce“ (F) → pustí je, povzdech (B) → rukavice, smí zůstat (E).'),
  mc('14', 'c6.6', `${vt('Výchozí text k úloze 14', 'Druhý díl animáku Lišák Bruno je proti legendárnímu prvnímu dílu jen slabým odvarem. Bruno je sice stejně vychytralý a jeho dabér odvádí podobný výkon jako minule, sám ale film neutáhne. Chybí tu přestřelky s jezevcem Hugem (vzpomeňte na scénu s ukradenou slaninou) i bláznivé nápady sovy Agáty. Tenhle díl by zkrátka nezachránil ani celý kurník slepic.')}Která možnost nejlépe vystihuje výchozí text?`,
    ['Tento text, jehož účelem je formou pozitivního komentáře doporučit druhý díl filmu, je adresován čtenáři, který se v dané oblasti alespoň trochu orientuje.', 'Tento text, jehož účelem je zhodnotit druhý díl filmu, je adresován nezasvěcenému čtenáři, jenž všechny potřebné informace získá až po přečtení textu.', 'Tento text, jehož účelem je zhodnotit druhý díl filmu, je adresován čtenáři, který se v dané oblasti alespoň trochu orientuje.', 'Tento text, jehož účelem je formou pozitivního komentáře doporučit druhý díl filmu, je adresován nezasvěcenému čtenáři, jenž všechny potřebné informace získá až po přečtení textu.'], 'C',
    'Recenze film hodnotí (spíš kriticky, „slabý odvar“). Odkazuje na scény z prvního dílu („vzpomeňte na…“), takže počítá se čtenářem, který první díl zná.'),
  mc('15', 'c3.3', '<b>Souvětí:</b> Ten muž, který stojí u vchodu, je naším novým trenérem.<br>Která možnost je gramaticky správnou <b>větou jednoduchou</b>, jež zachovává význam souvětí?',
    ['Ten muž, stojící u vchodu, náš nový trenér.', 'Ten muž stojí u vchodu a naším novým trenérem.', 'Ten muž stojící u vchodu je naším novým trenérem.', 'Ten muž je naším novým trenérem a stojící u vchodu.'], 'C',
    'Vedlejší větu „který stojí u vchodu“ nahradí přívlastek <b>stojící u vchodu</b>. A nemá přísudek, B a D jsou chybné.'),
  multi('16', 'c1.7', `${vt('Výchozí text k úloze 16', 'Hrady byly v minulosti nejen sídly šlechty, ale i důležitými pevnostmy. Ty nejstarší se u nás začaly stavět ve 13. století. Většina z nich stála na kopcích nebo skalních ostrožnách, odkud měli obránci dobrý rozhled do kraje.<br>V 16. století mnoho šlechticů opustilo nepohodlné hrady a nechalo si postavit zámky. Ty měly velká okna, prostorné sály a rozlehlé zahrady. Nejeden zámek se stal centrem kulturního života: konali se tu plesy, divadelní představení a koncerty, na které se sjížděli hosté z daleka.<br>Mnoho hradů naopak zchátralo a proměnilo se ve zříceniny. Dnes jsou ale vyhledávaným cílem vyletníků.')}Najdi v textu čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru). Dvě slova, která patří k sobě, se počítají jako jedno.`, ['pevnostmi', 'konaly', 'zdaleka', 'výletníků'], 4,
    '<b>pevnostmi</b> (vzor kost: kostmi), <b>konaly</b> (plesy – neživotné), <b>zdaleka</b> (příslovce, píše se dohromady), <b>výletníků</b> (výlet, dlouhé ý).'),
  txt('17.1', 'c4.6', 'Napiš současné spisovné slovo, které není vlastním jménem a odpovídá zadání: <b>podstatné jméno</b>, které je v 1. pádě čísla jednotného <b>dvouslabičné</b>, je příbuzné se slovem <b>PSÁT</b>, skloňuje se podle vzoru <b>HRAD</b> a <b>obsahuje předponu</b>.', ['podpis', 'nápis', 'zápis', 'popis', 'opis', 'přepis', 'výpis', 'rozpis', 'dopis', 'předpis', 'úpis', 'odpis', 'zápis', 'soupis', 'průpis'], 'Např. <b>podpis</b>, <b>nápis</b>, <b>zápis</b>, <b>popis</b>.'),
  txt('17.2', 'c4.6', 'Napiš současné spisovné slovo, které není vlastním jménem a odpovídá zadání: <b>podstatné jméno</b>, které je v 1. pádě čísla jednotného <b>dvouslabičné</b>, je příbuzné se slovem <b>HRÁT</b>, skloňuje se podle vzoru <b>MUŽ</b> a <b>neobsahuje předponu</b>.', ['herec'], '<b>herec</b> (he-rec) – herce, herci jako muž. Hráč má jen jednu slabiku.'),
  yn('18', 'c6.1', `${CUKR()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Pavel posílal babičce z každého města pohlednici.', 'A', '„z každého města jí posílal pohlednici“'],
    ['Florencie byla první zastávkou jejich výletu.', 'N', 'O pořadí zastávek text nic neříká.'],
    ['Pavel začal o příhodě z cukrárny vyprávět ve čtvrtek večer.', 'A', 'Do cukrárny šel ve čtvrtek a „až večer v kupé“ začal vyprávět.'],
    ['Pavel si v cukrárně nakonec koupil i dortík.', 'N', 'Odešel bez dortíku.'],
  ]),
  multi('19', 'c3.2', `${CUKR()}Vypiš z druhé části TEXTU 1 tři <b>přívlastky vyjádřené přídavným jménem</b>. (Jen tyto větné členy.)`, ['sladkému', 'zelená', 'bílý'], 3,
    'tomu (jakému?) <b>sladkému</b> prášku, (jaká?) <b>zelená</b> zelenina, (jaký?) <b>bílý</b> cukr. „Ta“ je zájmeno, „zvědavě“ příslovce.'),
  mc('20', 'c4.2', `${CUKR()}Ve které možnosti je dvojice slov, jež jsou v kontextu TEXTU 1 <b>antonymy</b>? (První slovo je z textu, kde je vyznačené tučně.)`,
    ['stroze – úsečně', 'zvláštní – divní', 'obvykle – neobvykle', 'srozumitelně – nesrozumitelně'], 'D',
    '<b>Srozumitelně × nesrozumitelně</b>. Pozor: „obvykle“ tu znamená „většinou“, „neobvykle“ znamená „zvláštně“ – nejsou to opaky. Ostatní dvojice jsou synonyma.'),
  mc('21', 'c6.5', `${CUKR()}Které tvrzení o dvou úsecích podtržených v TEXTU 1 je pravdivé?`,
    ['V prvním úseku Pavel reprodukuje slova, jimiž reaguje na prodavačku, v druhém úseku pomocí přímé řeči svou promluvu.', 'V prvním úseku Pavel reprodukuje promluvu prodavačky, v druhém úseku pomocí nepřímé řeči slova, jimiž reaguje na Kubu.', 'V prvním úseku Pavel reprodukuje slova, jimiž reaguje na prodavačku, v druhém úseku pomocí nepřímé řeči slova, jimiž reaguje na Kubu.', 'V prvním úseku Pavel reprodukuje promluvu prodavačky, v druhém úseku pomocí přímé řeči svou promluvu.'], 'D',
    '„Co prý si přeju“ – to se ptala prodavačka. „‚Ale já chci cukr,‘ povídám jí“ – Pavel cituje sám sebe v přímé řeči.'),
  mc('22', 'c2.3', `${CUKR(NESKL)}Ve kterém úseku TEXTU 1 se vyskytuje nesklonné podstatné jméno? (Řeš podle TEXTU 2.)`,
    ['naproti našemu penzionu byla cukrárna', 'kde měli ve vitríně spoustu dortíků', 'až večer v kupé vlaku do Říma', 'na naše otázky odpovídal stroze'], 'C',
    '<b>Kupé</b> má ve všech pádech stejný tvar (to kupé, v kupé, s kupé). Penzion, vitrína i otázka se skloňují.'),
  mc('23', 'c5.3', `${CUKR()}Která možnost nejlépe vystihuje TEXT 1?`,
    ['Text vykazuje znaky nonsensové literatury a jeho součástí je podrobný popis dortíků.', 'Text vykazuje znaky humoristické literatury a jeho součástí je podrobný popis dortíků.', 'Text vykazuje znaky nonsensové literatury a podrobný popis dortíků jeho součástí není.', 'Text vykazuje znaky humoristické literatury a podrobný popis dortíků jeho součástí není.'], 'D',
    'Vtipná příhoda ze skutečného světa = humor (nonsens by byl nesmyslný, absurdní svět). Dortíky text jen zmiňuje, nepopisuje.'),
  mc('24', 'c3.6', 'Ve kterém z následujících větných celků je <b>správně</b> zapsána interpunkce?',
    ['Lidé, kteří hodně cestují naše kufry, často chválí.', 'Zejména v zimě, kdy je venku mráz, potřebujeme víc spánku.', 'Kup si lístky včas, nejlépe hned zítra lístky, se rychle vyprodají.', 'Po té nepříjemné zkušenosti, ho už nikdo nepřemluví, aby jel znovu.'], 'B',
    'Vedlejší věta „kdy je venku mráz“ je oddělena z obou stran. V ostatních větách jsou čárky na špatných místech.'),
  yn('25', 'c6.1', `${PLAST}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Bakterie dokáže rozložit tenkou plastovou fólii zhruba za šest dní.', 'N', 'Za šest týdnů.'],
    ['Bakterii rozkládající plast objevili britští a američtí vědci.', 'N', 'Objevili ji japonští vědci, britsko-americký tým zkoumal až její enzym.'],
    ['Silnější plast bakterie rozkládá rychleji než tenkou fólii.', 'N', 'Na silnější plast byla příliš pomalá.'],
    ['Účinnější verze enzymu vznikla, aniž by ji vědci cíleně vytvářeli.', 'A', 'Tým ji vytvořil „nečekaně“.'],
  ]),
  mc('26', 'c3.5', `${PLAST}Na každé ze dvou vynechaných míst (*****) v první části textu je nutné doplnit slovo tak, aby byl větný celek gramaticky správný a text smysluplný. Ve které možnosti jsou obě slova?`,
    ['Díky – Přestože', 'Díky – Přesto', 'K – Přesto', 'K – Přestože'], 'C',
    '<b>K</b> velkému překvapení (díky překvapení nedává smysl). <b>Přesto</b> jde o důležitý objev („přestože jde o objev“ by byla neúplná věta).'),
  mc('27', 'c4.2', `${PLAST}<b>Tvrzení:</b> Slovo <i>zásadní</i> má v textu význam ••••• a synonymem slova <i>účinný</i> je v kontextu textu slovo •••••.<br>Která dvě slova je nutné doplnit, aby tvrzení bylo pravdivé?`,
    ['zásadový – efektivní', 'podstatný – efektivní', 'podstatný – afektovaný', 'zásadový – afektovaný'], 'B',
    'Zásadní krok = <b>podstatný</b>, důležitý (zásadový je člověk, který má pevné zásady). Účinný = <b>efektivní</b> (afektovaný = strojený).'),
  mc('28', 'c6.3', `${PLAST}Která možnost nejlépe vystihuje druhou část textu?`,
    ['Autor textu cituje slova člena výzkumného týmu a dodává k nim vlastní názor.', 'Autor textu cituje slova člena výzkumného týmu, vlastní názor však nedodává.', 'Autor textu cituje rozhovor, který sám vedl s členem týmu, a dodává k němu vlastní názor.', 'Autor textu cituje rozhovor, který sám vedl s členem týmu, vlastní názor však nedodává.'], 'B',
    'Citát pochází z „jednoho rozhovoru“ – nevíme, že ho vedl autor. Vlastní hodnocení autor nepřidává, jen převypráví, co vědec řekl.'),
  txt('29.1', 'c2.4', `${vt('Výchozí text k úloze 29', 'Porota ocenila především knihy ***** pro mladší čtenáře. O našich •••••, kteří se soutěže zúčastnili, mluvila s uznáním.')}Napiš náležitý spisovný tvar slova <b>určený</b>, který patří na první vynechané místo (*****).`, ['určené'], 'Ocenila (co?) knihy (jaké?) <b>určené</b> – 4. pád množného čísla, rod ženský.'),
  txt('29.2', 'c2.2', `${vt('Výchozí text k úloze 29', 'Porota ocenila především knihy ***** pro mladší čtenáře. O našich •••••, kteří se soutěže zúčastnili, mluvila s uznáním.')}Napiš náležitý spisovný tvar slova <b>žák</b>, který patří na druhé vynechané místo (•••••).`, ['žácích'], 'O (kom?) našich <b>žácích</b> – v 6. pádě množného čísla se k mění na c (jako vlk – o vlcích).'),
  match('30', 'c4.6', 'Přiřaď k jednotlivým slovům (30.1–30.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['popřemýšlet', 'D', '<b>po-pře-mýšl-et</b>: dvě slabičné předpony, kořen mýšl má 4 hlásky.'],
    ['odhodit', 'A', '<b>od-hod-it</b>: jedna slabičná předpona.'],
    ['dozapisovat', 'C', '<b>do-za-pis-ovat</b>: dvě slabičné předpony, kořen pis má 3 hlásky.'],
  ], ['Toto slovo má pouze jednu předponu a ta je slabičná.', 'Toto slovo má pouze jednu předponu a ta je neslabičná.', 'Toto slovo, jehož kořen má tři hlásky, má dvě předpony: obě jsou slabičné.', 'Toto slovo, jehož kořen má čtyři hlásky, má dvě předpony: obě jsou slabičné.', 'Toto slovo, jehož kořen má čtyři hlásky, má dvě předpony: jedna z nich je neslabičná.']),
]);
