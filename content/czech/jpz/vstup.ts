// Vstupní test z češtiny. Stavba, typy úloh a bodování podle JPZ 2026, 1. řádný termín (Cermat). Texty jsou naše.
import { bq, match, mc, multi, odst, ord, test, txt, verse, vt, yn, zsd } from './kit';

const T1 = bq('Kamenný most u mlynářovy chalupy se před zvědavými turisti uchránit nepodařilo. Jejich bezohledné chování bude řešit obecní úřad.');

const BASEN = vt('Výchozí text k úlohám 2–4', `${verse(`Nad smrtí rytíře, jenž v boji padl,
dnes slzí třída, slzí celý svět…
Ten osud! Vždyť tak mladý v trávě uvadl
a slzy čtenářů <b>ho</b> nevrátí zpět!

Však nechme <b>ho</b> žít! Ať se z boje vrátí,
ať ožení se, ztloustne, zleniví,
ať denně s ženou hádá se, kdo platí,
a pět dětí ať klid mu otráví…

„Fuj!“ zvoláš, čtenáři. Ano, to je ono:
i nuda bývá tragédie – jenom tichá.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const KOLO = vt('Text 1', odst(
  'Jízdní kolo dnes patří k levným a praktickým prostředkům pro cestování. Málokdo si však uvědomuje, že jeho historie je poměrně krátká: první nepohodlné a neobratné stroje, které se dnešním kolům jen vzdáleně podobaly, vznikly teprve na začátku 19. století.',
  'Za předchůdce kola se považuje tzv. drezína, kterou roku 1817 sestrojil německý <b>vynálezce</b> Karl Drais. Byla vyrobena ze dřeva a neměla pedály – <b>jezdec</b> se odrážel nohama od země. Přesto na ní Drais údajně urazil asi 14 kilometrů za necelou hodinu.',
  'O několik desetiletí později se objevily stroje s pedály připevněnými přímo k přednímu kolu. Aby jezdec dosáhl vyšší rychlosti, přední kolo se postupně zvětšovalo, až mělo průměr i přes metr a půl. Jízda na takovém kole byla nebezpečná, protože při pádu jezdec letěl z velké výšky. Nejvíce se tato kola pravděpodobně rozšířila v Anglii.',
  'Skutečný průlom přinesl roku 1885 Angličan John Kemp Starley. Jeho tzv. bezpečnostní kolo mělo dvě stejně velká kola a řetěz, který poháněl zadní kolo. O tři roky později si skotský zvěrolékař John Boyd Dunlop nechal patentovat nafukovací pneumatiku, kterou prý původně vymyslel pro tříkolku svého <b>syna</b>. Jízda na kole tak byla poprvé ***** pohodlná. Kolo se brzy stalo ***** módou a jezdili na něm muži i ženy.',
  'Dnes má kolo nadšené <b>příznivce</b> i kritiky. Podle některých řidičů cyklisté zbytečně zdržují provoz. Ať tak či onak, kolo zůstává levným, zdravým a ekologickým dopravním prostředkem.',
));
const DEF = vt('Text 2', 'Činitelské jméno (např. <i>pekař</i>) je podstatné jméno utvořené ze slovesa a označující osobu podle činnosti, kterou tato osoba dělá (pekař je člověk, který peče).');

const ROZHLEDNA = vt('Výchozí text k úloze 18', `Rozhledna na vrchu Hradiště patří k oblíbeným cílům turistů z celého kraje. Dřevěnná stavba vysoká přes dvacet metrů byla postavena teprve před pěti lety, přesto ji už navštívily tisíce lidí. Rozhledna byla sbudována z modřínového dřeva, které dobře odolává dešti.<br>Z výhlídkové plošiny je za jasného počasí vidět až do Krkonoš. Výstup po stošedesáti schodech však vyžaduje dobrou kondici, a tak si s sebou <u>vezměte</u> dostatek vody. Cestou k rozhledně minete také malou kapli a studánku s pitnou vodou.<br>Místo si oblíbily i fotografové, kteří sem chodí hlavně při západu slunce.`);

const PRIBEH = vt('Výchozí text k úlohám 19–23', odst(
  'Zapnu si bundu až ke krku a vydám se přes parkoviště k hlavní budově. Než dojdu k recepci sportovního gymnázia, kde můj otec, trenér Novák, vede plavecký oddíl, buší mi srdce. To je výsledek mé přípravy: po třech bazénech se mi točí hlava. Jsem úplně bez šance.<br>Dnes se tu koná talentová zkouška. Desítky uchazečů trénují od pěti let. Já jsem začala loni v létě. Škola rozhodně není pro slabé povahy. Každý student, ať už se věnuje plavání, atletice, gymnastice, nebo hokeji, tu stráví čtyři roky tvrdou dřinou.',
  '„Vždyť ji ženeš do neštěstí!“ ozve se z otcovy kanceláře známý hlas. „Celý život chtěla kreslit, ne závodit.“ Jen jeden člověk se s tátou odváží hádat. Teta Hana.<br>Vejdu dovnitř. Táta se na mě přísně podívá: „Eliško, jsi dcera <b>plavce</b> a dnes je zkouška. Jestli teď odejdeš, budeš toho celý život litovat.“<br>Sevře se mi žaludek. Vím, co mě čeká: uchazeč musí uplavat 400 metrů v časovém limitu a pak skočit <b>z desetimetrové věže</b>.<br>„Poslat Elišku na tu věž je šílenství. Bojí se výšek. Navíc je o rok mladší než ostatní. Kolik dětí každý rok zkoušku nezvládne? Polovina? Chceš, aby skončila jako já?“ zvolá teta Hana.',
  'Vzpomínka na tetino zraněné koleno, kvůli kterému musela skončit se závoděním, zabolí.<br>Táta zatne zuby: „Hano, prosím tě, odejdi.“<br>Když teta odejde, táta mi řekne: „Zvládneš to. Odpoledne už budeš studentkou.“<br>***** neuspěju. To ***** ani jeden z nás nahlas neřekne.',
));

const DRONY = vt('Výchozí text k úlohám 26–29', `${odst(
  'V roce 2024 se několik českých měst rozhodlo nahradit tradiční novoroční ohňostroj světelnou show dronů. Organizátoři tak vyšli vstříc lidem, kterým vadí hluk petard, i majitelům zvířat. Pokud máte doma psa, jistě víte, jak špatně snáší výbuchy během silvestrovské <b>noci</b>.',
  'Dron je (zjednodušeně řečeno) malé bezpilotní létající zařízení. Při světelné show je každý dron vybaven barevnou <b>diodou</b>¹ a jeho let řídí počítač podle předem připraveného <b>programu</b>. Diváci tak na obloze sledují obrazce, které se <u>plynule</u> mění. Rekordy v počtu dronů se přitom stále posouvají: při zahájení zimních olympijských her v jihokorejském Pchjongčchangu roku 2018 jich <u>současně</u> létalo přes 1 200.',
  'Drony mají i své nevýhody. Show je závislá na počasí: v případě silného <b>větru</b> nebo deště se musí zrušit. A nečekejte, že vás taková podívaná vyjde levněji. Podle organizátorů stojí zhruba stejně jako velký ohňostroj.',
)}<p class="small muted" style="margin:6px 0 0">¹ dioda = malý zdroj světla</p>`);

const FIG = ['Ty jsi mé slunce, jasný den,<br>ty jsi můj klid i krásný sen,<br>bez tebe svět by pustý byl<br>a já bych v něm jen bloudil.',
  'Ve stráni stojí starý dub,<br>vítr mu v koruně zpívá,<br>pod ním se schází celá ves,<br>když slunce zapadává.',
  'Leť, leť, ptáčku, přes hory,<br>nes pozdrav mé matince,<br>pověz jí, že se vrátím zpět,<br>až rozkvete zas jabloňový květ.',
  'Pojď se mnou dolů k řece,<br>k řece, kde vrby stojí,<br>tam ti povím, co mě trápí<br>a proč se lásky bojím.',
  'Měsíček svítí nad krajem,<br>pole se v rose koupou,<br>my dva jdem tiše domů<br>a hvězdy nad námi kroužou.',
  'Už zvony zvoní nad vsí k večeru,<br>já sedím sama u stolu k večeru<br>a čekám, kdy se vrátíš z hor,<br>kdy zaklepeš na náš starý dvůr.'];

export const CJ_VSTUP = test('cjvstup', null, 'Vstupní test z češtiny', 'Vstupní test podle stavby JPZ 2026: 30 úloh, 50 bodů, 60 minut.', [
  mc('1', 'c1.2', `${vt('Výchozí text k úloze 1', T1)}Co je nutné udělat, aby byl výchozí text pravopisně správný?`,
    ['slovo <i>kamenný</i> opravit na <i>kamený</i>', 'slovo <i>mlynářovy</i> opravit na <i>mlynářovi</i>', 'slovo <i>turisti</i> opravit na <i>turisty</i>', 'slovo <i>bezohledné</i> opravit na <i>bezohlédné</i>'], 'C',
    'Před kým? <b>turisty</b> (7. pád množného čísla má koncovku -y). Kamenný má nn (kámen + -ný), mlynářovy chalupy je přivlastňovací přídavné jméno ženského rodu (-y).'),
  mc('2', 'c5.4', `${BASEN}Které z následujících tvrzení odpovídá výchozímu textu?`,
    ['Ten, kdo v textu promlouvá, odsuzuje rytíře za to, že se hádal se ženou.', 'Ten, kdo v textu promlouvá, si představuje, jaký by byl život rytíře, kdyby z boje přežil.', 'Ten, kdo v textu promlouvá, oslovuje jedno z rytířových dětí a lituje ho.', 'Ten, kdo v textu promlouvá, tvrdí, že čtenáři rytíře nikdy neměli rádi.'], 'B',
    '„Však nechme ho žít! Ať se z boje vrátí…“ – mluvčí si představuje, jak by rytíř žil dál. Hádky a děti jsou jen v jeho představě.'),
  mc('3', 'c2.5', `${BASEN}Co je ve výchozím textu vyznačeno tučně?`,
    ['dvakrát stejný tvar téhož slovesa', 'dvakrát stejný tvar téhož zájmena', 'v první sloce tvar zájmena, v druhé sloce tvar slovesa', 'v první sloce tvar slovesa, v druhé sloce tvar zájmena'], 'B',
    'V obou slokách je <b>ho</b> = koho? zájmeno <i>on</i> ve 4. pádě (nevrátí koho, nechme koho).'),
  mc('4', 'c5.1', `${BASEN}Které z následujících tvrzení odpovídá výchozímu textu?`,
    ['Liché verše první sloky se rýmují jak spolu, tak s lichými verši druhé sloky.', 'Liché verše první sloky se rýmují spolu, nikoli však s lichými verši druhé sloky.', 'Liché verše první sloky se spolu nerýmují, totéž platí pro liché verše druhé sloky.', 'Liché verše první sloky se spolu nerýmují, totéž však neplatí pro liché verše druhé sloky.'], 'B',
    'První sloka: padl – uvadl (rým). Druhá sloka: vrátí – platí (rým). Padl a vrátí se ale nerýmují.'),
  zsd('5', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['Po skončení rekonstrukce se zájem turistů o prohlídky zámeckých sklepení výrazně zvýšil.', ['zájem'], ['se zvýšil', 'zvýšil se'], 'Co se zvýšilo? <b>zájem</b> (ne turisté, to je přívlastek). Přísudek je zvratné sloveso i se <b>se</b>: <b>se zvýšil</b>.'],
    ['Nečekaná změna jízdního řádu byla pro většinu cestujících nepříjemnou komplikací.', ['změna'], ['byla komplikací'], 'Podmět <b>změna</b>, přísudek jmenný se sponou: <b>byla komplikací</b> (holý, bez přívlastku).'],
  ]),
  match('6', 'c2.6', 'Přiřaď k jednotlivým tvrzením (6.1–6.3) odpovídající trojici sloves (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['V této trojici jsou všechna slovesa nedokonavá.', 'A', 'pracovat, stavět, rozdávat: co dělat? – všechna nedokonavá.'],
    ['V této trojici jsou první dvě slovesa dokonavá a třetí je nedokonavé.', 'E', 'prodat, přinést (co udělat?) – dokonavá; vyprávět (co dělat?) – nedokonavé.'],
    ['V této trojici jsou první dvě slovesa nedokonavá a třetí je dokonavé.', 'C', 'přemýšlet, hledat (co dělat?) – nedokonavá; objevit (co udělat?) – dokonavé.'],
  ], ['pracovat – stavět – rozdávat', 'napsat – běhat – dokončit', 'přemýšlet – hledat – objevit', 'zavolat – vybírat – prohrát', 'prodat – přinést – vyprávět']),
  txt('7.1', 'c2.7', `${vt('Výchozí text k úloze 7', 'Starosta reagoval na připomínky ***** občany obce. Na besedě jsme se věnovali i problémům ••••• s dopravou v centru.')}Napiš náležitý spisovný tvar slova <b>vznesený</b>, který patří na první vynechané místo (*****).`, ['vznesené'], 'Připomínky (jaké?) <b>vznesené</b> občany – rod ženský, množné číslo, 4. pád.'),
  txt('7.2', 'c2.7', `${vt('Výchozí text k úloze 7', 'Starosta reagoval na připomínky ***** občany obce. Na besedě jsme se věnovali i problémům ••••• s dopravou v centru.')}Napiš náležitý spisovný tvar slova <b>související</b>, který patří na druhé vynechané místo (•••••).`, ['souvisejícím'], 'Věnovali jsme se (komu, čemu?) problémům <b>souvisejícím</b> – 3. pád množného čísla.'),
  yn('8', 'c6.1', `${KOLO}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Drezína, kterou sestrojil Karl Drais, neměla pedály.', 'A', 'V textu: „neměla pedály – jezdec se odrážel nohama“.'],
    ['Karl Drais na drezíně ujel 14 kilometrů přesně za jednu hodinu.', 'N', 'Text říká „za necelou hodinu“ a navíc „údajně“.'],
    ['Bezpečnostní kolo vzniklo dříve než nafukovací pneumatika, kterou si nechal patentovat J. B. Dunlop.', 'A', 'Kolo 1885, pneumatika „o tři roky později“ (1888).'],
    ['Přední kolo strojů s pedály na předním kole mělo vždy průměr přes metr a půl.', 'N', 'Kolo se zvětšovalo postupně, „až mělo i přes metr a půl“ – ne vždy.'],
  ]),
  multi('9', 'c4.6', `${KOLO}Vypiš z první části TEXTU 1 dvě přídavná jména, z nichž každé obsahuje předponu.`, ['nepohodlné', 'neobratné'], 2,
    '<b>ne-pohodlné</b> a <b>ne-obratné</b> mají předponu ne-. Jízdní, levným, praktickým, krátká, první, dnešním předponu nemají.'),
  mc('10', 'c4.6', `${KOLO}${DEF}Které tvrzení o slovech vyznačených tučně v TEXTU 1 je pravdivé? (Řeš podle definice v TEXTU 2.)`,
    ['Všechna tato slova jsou činitelská jména.', 'Celkem dvě z těchto slov jsou činitelská jména, a to vynálezce a jezdec.', 'Celkem dvě z těchto slov jsou činitelská jména, a to vynálezce a příznivce.', 'Celkem dvě z těchto slov jsou činitelská jména, a to jezdec a příznivce.'], 'B',
    'Vynálezce (kdo vynalézá) a jezdec (kdo jezdí) jsou utvořeny ze sloves. Příznivec je od slova přízeň (podstatné jméno), syn není odvozen vůbec.'),
  mc('11', 'c6.2', `${KOLO}Které tvrzení je podle třetí části TEXTU 1 <b>nejméně jisté</b>?`,
    ['Pedály byly u těchto strojů připevněny k přednímu kolu.', 'Přední kolo mělo někdy průměr přes metr a půl.', 'Tato kola se nejvíce rozšířila v Anglii.', 'Při pádu z takového kola hrozilo nebezpečí.'], 'C',
    'O Anglii text říká „pravděpodobně“ – je to jen domněnka. Ostatní text uvádí jako fakt.'),
  mc('12', 'c4.1', `${KOLO}Ve čtvrté části TEXTU 1 jsou vynechána dvě místa (*****): na první patří slovo s významem <i>poměrně, do jisté míry</i>, na druhé slovo s významem <i>týkající se velkého množství lidí</i>. Ve které možnosti jsou obě tato slova?`,
    ['relativně – masovou', 'relativně – exkluzivní', 'absolutně – masovou', 'absolutně – exkluzivní'], 'A',
    'Relativně = poměrně. Masový = hromadný, týkající se mnoha lidí. Absolutně = úplně, exkluzivní = výjimečný, jen pro někoho.'),
  mc('13', 'c6.3', `${KOLO}<p><b>Tvrzení č. 1:</b> Z páté části TEXTU 1 vyplývá, že ne všichni mají ke kolu kladný vztah.<br><b>Tvrzení č. 2:</b> V páté části se autor manipulativně snaží přesvědčit čtenáře, že cyklisté zdržují provoz.</p>Je některé z tvrzení pravdivé?`,
    ['Pravdivé je pouze tvrzení č. 1.', 'Pravdivé je pouze tvrzení č. 2.', 'Pravdivé je každé z těchto tvrzení.', 'Pravdivé není žádné z těchto tvrzení.'], 'A',
    'Text zmiňuje kritiky kola (tvrzení 1 platí). Názor řidičů ale autor jen uvádí („podle některých řidičů“), nepodsouvá ho – tvrzení 2 neplatí.'),
  yn('14', 'c3.6', 'Rozhodni o každém větném celku, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Každý balík, který přijde na adresu školy musí převzít školník.', 'N', 'Vedlejší věta vložená do hlavní se odděluje z obou stran: …školy, musí převzít…'],
    ['Po dlouhém dni stráveném v práci, šel rovnou spát.', 'N', '„Stráveném v práci“ je jen rozvitý přívlastek, není to věta – čárka tam nepatří.'],
    ['Zeptal se mě, kdy přijedu a jestli zůstanu přes víkend.', 'A', 'Dvě vedlejší věty spojené slučovacím „a“ se čárkou neoddělují.'],
    ['Situace je vážná, ne-li přímo kritická.', 'A', 'Před „ne-li“ se píše čárka.'],
  ]),
  ord('15', 'Seřaď jednotlivé části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Po dvou hodinách konečně uviděla mezi stromy střechu chaty. Před vchodem stál vysoký muž s šedivým plnovousem a štípal dříví. Jana k němu zamířila.',
    'Když Jana vystoupila z autobusu v malé horské vesnici, zjistila, že na chatu, kde měla celé léto pracovat, nevede žádná silnice. Jediná cesta stoupala lesem a na jejím začátku stála cedule s nápisem Chata Pod Skálou – 4 km.',
    '„S tímhle jste šla až sem?“ zeptal se nevěřícně. Jana přikývla. Muž se poprvé usmál. „Tak to se tu neztratíte,“ řekl a podal jí ruku.',
    'Vydala se tedy pěšky. Kufr na kolečkách, který si kvůli cestě koupila, se na kamenité stezce ukázal jako naprosto nevhodný. Každých pár metrů se zasekl o kořen a Jana ho musela zvedat.',
    '„Jsem Karel, vedoucí chaty,“ dodal. „Pojďte dál, uvařím vám čaj. A ten kufr si příště nechte doma.“',
    '„Dobrý den, jsem Jana, nová brigádnice,“ představila se. Muž položil sekeru, otřel si čelo a beze slova si ji změřil od hlavy až k patě. Pak se podíval na její kufr.',
  ], 'BDAFCE', 'Příjezd (B) → „vydala se tedy pěšky“ (D) → po dvou hodinách uvidí chatu a muže (A) → představí se, muž se dívá na kufr (F) → „S tímhle jste šla?“ (C) → muž se představí (E).'),
  mc('16', 'c3.6', '<b>Větný celek:</b> Stará tovární hala se po rozsáhlé rekonstrukci ***** výstavy moderního umění.<br>Kterou možnost je nutné doplnit na vynechané místo, aby byl větný celek gramaticky správný?',
    ['stala místem, kde se pořádá', 'proměnila v místo, pořádajícím', 'stala místem, kde se pořádají', 'proměnila v místo, pořádajících'], 'C',
    'Výstavy (množné číslo) se <b>pořádají</b>. Tvary „pořádajícím, pořádajících“ se k „místo“ nehodí.'),
  mc('17', 'c6.6', `${vt('Výňatek', 'Vikingové byli skandinávští mořeplavci, kteří v 8.–11. století podnikali výpravy do mnoha částí Evropy. Pocházeli z území dnešního Norska, Švédska a Dánska. Živili se zemědělstvím, rybolovem a obchodem, proslavili se však hlavně jako nájezdníci. K plavbě používali štíhlé dřevěné lodě, které mohly plout po moři i po řekách. Kolem roku 1000 doplul Leif Eriksson k pobřeží Severní Ameriky, tedy zhruba o 500 let dříve než Kryštof Kolumbus.')}${vt('Výpisky', 'Vikingové<br>• PŮVOD: Skandinávie (Norsko, Švédsko, Dánsko)<br>• OBDOBÍ: 8.–11. stol.<br>• OBŽIVA: zemědělství, rybolov, obchod, nájezdy<br>• LODĚ: plavba po moři i po řekách<br>• *****')}Která možnost nejlépe vystihuje charakter výňatku a zároveň obsahuje výpisek, který patří na vynechané místo? (Patří tam jen výpisek, který odpovídá výňatku.)`,
    ['Výňatek má znaky úvahy (např. subjektivitu). Na vynechané místo patří výpisek DOPLUTÍ K SEV. AMERICE: cca r. 1000.', 'Výňatek má znaky úvahy (např. subjektivitu). Na vynechané místo patří výpisek DOPLUTÍ K SEV. AMERICE: 1492.', 'Výňatek má znaky odborného textu (objektivitu, věcnost). Na vynechané místo patří výpisek DOPLUTÍ K SEV. AMERICE: cca r. 1000.', 'Výňatek má znaky odborného textu (objektivitu, věcnost). Na vynechané místo patří výpisek DOPLUTÍ K SEV. AMERICE: 1492.'], 'C',
    'Text je věcný, bez názorů autora – odborný (výkladový). Leif Eriksson doplul kolem roku 1000; rok 1492 patří Kolumbovi.'),
  multi('18', 'c1.7', `${ROZHLEDNA}Najdi v textu čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru, jako jsou v textu). Podtržené slovo je zapsáno správně.`, ['dřevěná', 'zbudována', 'vyhlídkové', 'oblíbili'], 4,
    'Dřevěná (dřevo + -ěný, jedno n), zbudována (předpona z-, budovat se z ničeho nic), vyhlídkové (vy-hlídka, krátké y), oblíbili (fotografové – rod mužský životný). Tisíce navštívily a vezměte jsou správně.'),
  yn('19', 'c6.1', `${PRIBEH}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Každý student sportovního gymnázia se během studia věnuje plavání, atletice, gymnastice i hokeji.', 'N', 'Text říká „ať už se věnuje plavání, atletice… nebo hokeji“ – jednomu z nich.'],
    ['Teta Hana tvrdí, že talentovou zkoušku každý rok nezvládne přesně polovina dětí.', 'N', 'Teta se jen ptá: „Polovina?“ Nic netvrdí.'],
    ['Uchazeč musí při zkoušce skočit z věže vysoké deset metrů.', 'A', '„…a pak skočit z desetimetrové věže“.'],
    ['Eliška se na zkoušku připravovala déle než ostatní uchazeči.', 'N', 'Naopak: ostatní trénují od pěti let, ona začala loni.'],
  ]),
  txt('20.1', 'c3.2', `${PRIBEH}Napiš druh větného členu <b>plavce</b> (ve spojení <i>dcera plavce</i>). Piš slovem, bez zkratek.`, ['přívlastek', 'přívlastek neshodný', 'neshodný přívlastek'], 'Dcera (čí? jaká?) plavce – rozvíjí podstatné jméno, je to <b>přívlastek</b>.'),
  txt('20.2', 'c3.2', `${PRIBEH}Napiš druh větného členu <b>z desetimetrové věže</b>. Piš slovem, bez zkratek; druh příslovečného určení upřesni.`, ['příslovečné určení místa'], 'Skočit (odkud?) z věže – <b>příslovečné určení místa</b>.'),
  mc('21', 'c6.5', `${PRIBEH}Které tvrzení odpovídá výchozímu textu?`,
    ['V druhé části textu promlouvají přímou řečí celkem dvě postavy, a to teta Hana a Eliščin otec.', 'V druhé části textu promlouvají přímou řečí celkem tři postavy, a to teta Hana, otec a Eliška.', 'V druhé části textu promlouvají přímou řečí celkem tři postavy, a to teta Hana, Eliščin otec a trenér Novák.', 'V druhé části textu promlouvají přímou řečí celkem čtyři postavy, a to teta Hana, otec, Eliška a trenér Novák.'], 'A',
    'Mluví teta Hana a táta. Trenér Novák je táta (stejná postava). Eliška v druhé části nahlas nepromluví.'),
  mc('22', 'c3.5', `${PRIBEH}Na obě vynechaná místa (*****) ve třetí části je nutné doplnit slovo tak, aby byl větný celek gramaticky správný a text smysluplný. Ve které možnosti jsou obě slova?`,
    ['Pokud – ovšem', 'Anebo – ovšem', 'Pokud – jenže', 'Anebo – jenže'], 'B',
    '„<b>Anebo</b> neuspěju.“ – „Pokud neuspěju.“ by nebyla celá věta. „To <b>ovšem</b> ani jeden…“ – „jenže“ musí stát na začátku věty.'),
  mc('23', 'c5.3', `${PRIBEH}Které tvrzení <b>neodpovídá</b> výchozímu textu?`,
    ['Jde o prózu.', 'Text je vyprávěn v er-formě (ve 3. osobě).', 'Jde o umělecký text.', 'Text vypráví postava jménem Eliška.'], 'B',
    'Vypráví Eliška v 1. osobě (zapnu si, vydám se) – je to ich-forma, ne er-forma.'),
  mc('24', 'c1.1', 'Která možnost obsahuje slovo zapsané s pravopisnou chybou?',
    ['dirigent, politik, nikotin', 'titulek, diskuse, gymnastika', 'dynamika, tyran, motyka', 'medicína, dyskotéka, turista'], 'D',
    'Správně <b>diskotéka</b>. V přejatých slovech se di, ti, ni čte tvrdě, ale píše se i.'),
  multi('25', 'c2.7', `${vt('Výchozí text k úloze 25', '1. Pomozte mi s tím.<br>2. Děti si umyly ruce.<br>3. Oni to nechtěj vidět.<br>4. Petře, vezmi si deštník.<br>5. Nekupujte zbytečnosti.<br>6. Ivo, nebreč.<br>7. Soused to včera opravil.<br>8. Pes to sněd celé.<br>9. S ním byste to zvládli.<br>10. Lehněte si na chvíli.<br>11. Vemte si ještě jeden.<br>12. Ony to vědí.')}Ve třech větách je nespisovný tvar slovesa. Napiš čísla těchto vět.`, ['3', '8', '11'], 3,
    'Spisovně: nechtějí (3), snědl (8), vezměte (11).'),
  yn('26', 'c6.1', `${DRONY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Show dronů se úplně poprvé konala roku 2018 v Pchjongčchangu.', 'N', 'Text říká jen, že tam létalo přes 1 200 dronů, ne že to byla první show.'],
    ['Let dronů při světelné show řídí počítač.', 'A', '„jeho let řídí počítač podle předem připraveného programu“'],
    ['Při zahájení zimních olympijských her v roce 2018 létalo současně více než tisíc dronů.', 'A', 'Přes 1 200 je víc než tisíc.'],
    ['Česká města v roce 2024 uspořádala úplně první novoroční show dronů v Česku.', 'N', 'Zda to bylo poprvé, text neříká.'],
  ]),
  mc('27', 'c4.2', `${DRONY}Které tvrzení je pravdivé? (Slova <i>plynule</i> a <i>současně</i> jsou v textu podtržena.)`,
    ['Slova plynule a trhaně jsou v kontextu textu antonyma, totéž platí pro slova současně a zároveň.', 'Slova plynule a trhaně nejsou v kontextu textu antonyma, totéž platí pro slova současně a zároveň.', 'Slova plynule a trhaně nejsou v kontextu textu antonyma, slova současně a zároveň ale antonyma jsou.', 'Slova plynule a trhaně jsou v kontextu textu antonyma, slova současně a zároveň však antonyma nejsou.'], 'D',
    'Plynule × trhaně jsou opaky (antonyma). Současně = zároveň mají stejný význam (synonyma).'),
  mc('28', 'c6.3', `${DRONY}Ve kterých odstavcích je alespoň jeden větný celek, v němž se autor přímo obrací na čtenáře?`,
    ['v každém ze tří odstavců', 'celkem ve dvou odstavcích, a to v prvním a druhém', 'celkem ve dvou odstavcích, a to v prvním a třetím', 'celkem ve dvou odstavcích, a to v druhém a třetím'], 'C',
    '(1) „Pokud máte doma psa, jistě víte…“ (3) „A nečekejte, že vás…“ Ve druhém odstavci čtenáře neoslovuje.'),
  mc('29', 'c2.2', `${DRONY}Které z tučně vyznačených podstatných jmen <b>není</b> v textu užito ve 2. pádě čísla jednotného?`,
    ['noci', 'programu', 'diodou', 'větru'], 'C',
    'Vybaven (čím?) <b>diodou</b> – 7. pád. Během (koho, čeho?) noci, podle programu, v případě větru – 2. pád.'),
  match('30', 'c5.2', 'Přiřaď k jednotlivým definicím (30.1–30.4) úryvek (A–F), který patří na vynechané místo. Žádnou možnost nepřiřazuj víckrát.', [
    ['Básnický prostředek typu I: v rámci jednoho verše se opakuje totéž slovo ve stejném tvaru. Vyskytuje se v úryvku *****.', 'C', '„<b>Leť, leť</b>, ptáčku“ – stejné slovo hned za sebou v jednom verši.'],
    ['Básnický prostředek typu II: opakování téhož slova či slov na samém konci po sobě jdoucích veršů. Vyskytuje se v úryvku *****.', 'F', 'Dva verše za sebou končí „<b>k večeru</b>“.'],
    ['Básnický prostředek typu III: opakování téhož slova či slov na samém začátku po sobě jdoucích veršů. Vyskytuje se v úryvku *****.', 'A', 'Dva verše za sebou začínají „<b>ty jsi</b>“ (anafora).'],
    ['Básnický prostředek typu IV: slovo či slova z konce jednoho verše se opakují na začátku hned následujícího verše. Vyskytuje se v úryvku *****.', 'D', '„…dolů <b>k řece</b>, / <b>k řece</b>, kde vrby stojí“.'],
  ], FIG.map((f) => `<br>${f}`)),
]);
