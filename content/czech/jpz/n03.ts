// Test nanečisto z češtiny 3. Stavba, typy úloh a bodování podle JPZ 2026, 2. náhradní termín (Cermat). Texty jsou naše.
import { match, mc, multi, ord, tbl, test, txt, verse, vt, yn, zsd } from './kit';

const LENOST = vt('Výchozí text k úlohám 1–3', `${verse(`Paní Lenost u nás bydlí,
rozvaluje se na židli,
nevyženeš ji ze dveří,
s námi obědvá i večeří.
Každý z nás to tiše ví,
že bez ní se špatně spí.

Jen občas v nás se cosi hne:
vyrazit ven, kde slunce je,
vylézt na vrchol nejvyšší hory,
skočit z mola do zátoky,
*****,
a smát se bez příčiny,
zavolat do kraje: Tady jsem!
Svět je můj a já jsem v něm!

<b>Leč</b> sotva vstaneme ze židle,
Lenost se usměje mile:
„Kam byste chodili, milí?
Sedněte si na chvíli.“`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const LANOVKA = vt('Výchozí text k úlohám 7–11', `<b>(1)</b> Pohodlnou cestu na vrchol Petřína, během níž překonáte výškový rozdíl zhruba 130 metrů, vám nabízí lanová dráha. Na svou první jízdu se vydala v létě 1891 v rámci Jubilejní zemské výstavy. Tehdy ji poháněla voda: vůz v horní stanici se naplnil vodou, a protože byl těžší, táhl druhý vůz vzhůru.<br>Během první světové války byl provoz zastaven a obnoven až v roce 1932, kdy dráha dostala elektrický pohon. V roce 1965 ji poškodil sesuv půdy a další jízdy umožnila až rekonstrukce dokončená v roce 1985. Trasu mezi ••••• (Újezdem a Petřínem) dnes lanovka urazí zhruba za pět minut a zastavuje i v mezistanici Nebozízek, odkud je jeden z nejkrásnějších výhledů na Prahu.<br><b>(2)</b> Chcete-li si prohlédnout Prahu z výšky, vystoupejte na Petřínskou rozhlednu. Počítejte s tím, že na vrchol vede 299 schodů, výhled ale stojí za to. Rozhodně to zkuste. Pro návštěvníky, kteří schody nezvládnou, je tu výtah za příplatek. Vstupné v roce 2026:${tbl([['', 'vstupné', 'příplatek za výtah'], ['dospělí', '150 Kč', '150 Kč'], ['senioři', '100 Kč', '60 Kč'], ['děti 6–15 let', '80 Kč', '50 Kč']])}<span class="small muted">(Ceny jsou pro účely úlohy upraveny.)</span>`);

const HRAD = (extra = '') => vt('Výchozí texty k úlohám 18–23', `<b>TEXT 1</b><br><b>(1)</b> Ti herci si snad myslí, že mám čas na hlouposti, pomyslí si paní kastelánka. Tak třeba ten MLADÝ RYTÍŘ ve zbrojnici. „Pomozte mi z toho ven,“ volá na ni už asi podesáté. Mluví sice rozčileně, ale slušně, to se musí nechat. Jen pořád opakuje: „Vytáhněte mě z téhle zatracené plechovky!“<br>„To není plechovka, pane <b>herče</b>,“ pronese kastelánka unaveným, ale vlídným hlasem. „Je to pravá zbroj z 16. století. Má v hledí otvory, <b>abyste</b> viděl a mohl dýchat, takže vám nic nehrozí…“<br>„Nic nehrozí?“ Muž stojící v <u>těžké</u> zbroji se náhle začne smát.<br>„Můžete chodit i hýbat rukama. A nekřičte pořád. Za hodinu začíná představení a vy jste jeho ZLATÝ HŘEB,“ vysvětluje kastelánka.<br>„Představení? A kdy mě z toho dostanete?“<br>„Až přijde kovář.“<br>„Kovář? Vždyť vám pořád opakuju, že nejsem herec!“<br>„To není pravda. Podle seznamu hrajete rytíře Bořivoje,“ odpoví kastelánka <u>přísným</u> tónem a na papír si poznamená: *****<br>„Nejsem žádný Bořivoj! Proč nikdo na tomhle hradě nechápe, že jsem si tu zbroj jen zkusil, když se průvodkyně nedívala? Jsem turista a jmenuju se Dvořák!“<br><b>(2)</b> Kastelánka vidí, jak se mu rozčilením blýskají oči. Zhluboka se nadechne a ironicky pronese: „Spousta našich herců se dělá důležitá. Představte si, že u nás jednou hrál i jeden, co tvrdil, že je opravdový král! Zajímalo by mě, jestli vám to někdo potvrdí.“<br>„Zavolejte pokladní!“ požaduje rytíř. „Prodala mi vstupenku a určitě si mě pamatuje.“<br><b>(3)</b> Zavolat pokladní? A jak? Jako by tady na hradě byl signál. Ten muž si snad myslí, pomyslí si kastelánka, že ho kvůli téhle historce pustíme z představení. „Klid,“ zašeptá, jako by uklidňovala dítě. Je jí ho trochu líto. Zdá se jí totiž, že kdyby nebyl tak <u>vážně</u> zmatený, byl by to milý mladík.${extra}`);
const DEF = '<br><br><b>TEXT 2</b><br>Sousloví je ustálené spojení dvou nebo více slov, které se používá jako jeden celek s vlastním významem, např. <i>hrubá mouka</i>. Žádnou část sousloví nelze nahradit synonymem, význam by se změnil nebo by vzniklo nezvyklé spojení (např. <i>drsná mouka</i>).';

const TUZKA = vt('Výchozí text k úlohám 25–28', 'Víte, jak vznikla tužka? Její příběh začíná v 16. století v Anglii, kde pastevci u městečka Borrowdale objevili ložisko podivné černé hmoty. Zjistili, že se s <b>ní</b> dají značit ovce. Hmotě se začalo říkat olovo, ačkoli šlo o grafit.<br>Grafit se zprvu jen obaloval provázkem nebo vkládal do dřívek. Kvalitní anglický grafit byl ale vzácný a ve Francii, která tehdy s Anglií válčila, ho brzy začalo chybět. <u>Francouzský vynálezce Nicolas-Jacques Conté začal experimentovat s jílem, jelikož ve Francii chyběl anglický grafit.</u> Roku 1795 smíchal práškový grafit s jílem a směs vypálil. Tvrdost tuhy šla měnit podle poměru obou látek. Conté si <b>svůj</b> postup nechal patentovat a používá se dodnes.<br>Významnou roli v dějinách tužky hraje i firma Koh-i-noor. Založil ji roku 1790 ve Vídni Josef Hardtmuth, v roce 1848 pak firma přesídlila do Českých Budějovic. V 19. století se tužka dál zdokonalovala, například *****. Tužky se vyrábějí dodnes, i když dnes píšeme hlavně na klávesnici.');

export const CJN3 = test('cjn3', '3', 'Test nanečisto z češtiny 3', 'Podle 2. náhradního termínu 2026.', [
  mc('1', 'c5.4', `${LENOST}To, o čem se píše ve výchozím textu, lze zobecnit. Které zobecňující tvrzení je v souladu s textem?`,
    ['Člověk nikdy netouží něco podniknout.', 'Člověk má sklon dát přednost pohodlí, i když ho občas láká něco podniknout.', 'Člověk se lenosti nikdy nepoddá.', 'Člověk věří, že může žít úplně bez odpočinku.'], 'B',
    'Lidi občas něco láká („vylézt na vrchol hory…“), ale Lenost je usadí zpátky do židle. Ostatní tvrzení textu odporují.'),
  mc('2', 'c5.1', `${LENOST}Na vynechané místo (*****) patří <b>osmislabičný</b> verš, který se <b>rýmuje</b> s bezprostředně následujícím veršem. Který verš to je?`,
    ['toulat se lesem přes bažiny', 'běhat bosky lesní cestou', 'běhat bosky přes mokřiny', 'toulat se lesem v létě'], 'C',
    '<b>bě-hat bos-ky přes mo-kři-ny</b> = 8 slabik a rýmuje se s „příčiny“. Možnost A má 9 slabik, B a D se nerýmují.'),
  mc('3', 'c4.1', `${LENOST}Která možnost nejlépe vystihuje slovo <b>leč</b>, vyznačené v textu tučně?`,
    ['Toto slovo, jehož synonymem je slovo <i>ale</i>, se často používá i v běžné mluvě.', 'Toto slovo, jehož synonymem je slovo <i>ani</i>, se často používá i v běžné mluvě.', 'Toto slovo, jehož synonymem je slovo <i>ale</i>, se v běžné mluvě spíše nepoužívá.', 'Toto slovo, jehož synonymem je slovo <i>ani</i>, se v běžné mluvě spíše nepoužívá.'], 'C',
    '<b>Leč</b> = ale (odporovací spojka). Je knižní, v běžné mluvě ho skoro nikdo neřekne.'),
  mc('4', 'c1.4', `${vt('Výchozí text k úloze 4', 'Naše firma nabízí nejspolehlivější stěhování v celém kraji. Zavolejte nám a sbavte se starostí.')}Které z následujících tvrzení je pravdivé?`,
    ['Výchozí text je zapsán pravopisně správně.', 'Text obsahuje chybu: místo <i>stěhování</i> má být <i>stěhovaní</i>.', 'Text obsahuje chybu: místo <i>sbavte</i> má být <i>zbavte</i>.', 'Text obsahuje chybu: místo <i>zavolejte</i> má být <i>zavolejtě</i>.'], 'C',
    'Zbavit se něčeho = předpona <b>z-</b> (zbavit, zbytek). Předpona s- znamená pohyb dolů, z povrchu nebo dohromady.'),
  txt('5.1', 'c4.6', 'Napiš současné spisovné slovo, které není vlastním jménem a odpovídá zadání: <b>podstatné jméno</b>, které je v 1. pádě čísla jednotného <b>čtyřslabičné</b>, je příbuzné se slovem <b>MRÁZ</b>, skloňuje se podle vzoru <b>STAVENÍ</b> a <b>obsahuje předponu</b>.', ['omrznutí', 'zamrznutí', 'promrznutí', 'umrznutí', 'přimrznutí', 'rozmrznutí', 'rozmrazení', 'zamrazení', 'umrazení'], 'Např. <b>omrznutí</b> (o-mrz-nu-tí) nebo <b>zamrznutí</b>, <b>rozmrazení</b>.'),
  txt('5.2', 'c4.6', 'Napiš současné spisovné slovo, které není vlastním jménem a odpovídá zadání: <b>přídavné jméno</b>, které je v 1. pádě čísla jednotného <b>dvouslabičné</b>, je příbuzné se slovem <b>VYSVĚTLIT</b>, skloňuje se podle vzoru <b>MLADÝ</b> a <b>neobsahuje předponu</b>.', ['světlý'], '<b>světlý</b> (svět-lý). Světelný má tři slabiky.'),
  match('6', 'c2.6', 'Přiřaď k jednotlivým trojicím sloves (6.1–6.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['vybrat – vybíhat – vypít', 'B', 'vybrat (dok.), vybíhat (nedok.), vypít (dok.) – dokonavé je první a třetí.'],
    ['přinést – přidat – přicházet', 'E', 'přinést, přidat (co udělat?) – dokonavá; přicházet (co dělat?) – nedokonavé.'],
    ['dohánět – dopsat – dohlížet', 'A', 'dohánět, dohlížet – nedokonavá; jen dopsat je dokonavé.'],
  ], ['V této trojici je pouze jedno sloveso dokonavé, konkrétně to druhé.', 'V této trojici jsou dvě slovesa dokonavá, konkrétně první a třetí.', 'V této trojici je pouze jedno sloveso dokonavé, konkrétně to první.', 'V této trojici jsou dvě slovesa dokonavá, konkrétně druhé a třetí.', 'V této trojici jsou dvě slovesa dokonavá, konkrétně první a druhé.']),
  yn('7', 'c6.1', `${LANOVKA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Lanová dráha na Petřín poprvé jezdila v 19. století.', 'A', 'V létě 1891 – to je 19. století.'],
    ['Od roku 1891 jezdila lanovka bez přerušení až do roku 1965.', 'N', 'Za první světové války byl provoz zastaven.'],
    ['Z mezistanice Nebozízek je nejkrásnější výhled na Prahu.', 'N', 'Text říká „jeden z nejkrásnějších“.'],
    ['Elektrický pohon dostala dráha víc než 40 let po své první jízdě.', 'A', '1891 → 1932 je 41 let.'],
  ]),
  mc('8', 'c2.1', `${LANOVKA}Ve kterém úseku textu <b>není</b> předložka?`,
    ['během níž překonáte', 'Rozhodně to zkuste', 'v rámci Jubilejní zemské výstavy', 'odkud je jeden z nejkrásnějších'], 'B',
    '<b>během</b>, <b>v</b>, <b>z</b> jsou předložky. „Rozhodně to zkuste“ předložku nemá.'),
  mc('9', 'c6.7', `${LANOVKA}<b>Tvrzení:</b> Pokud v roce 2026 vystoupá na rozhlednu dospělý s osmiletým dítětem a oba pojedou výtahem, *****.<br>Co je nutné doplnit, aby tvrzení odpovídalo textu?`,
    ['zaplatí dohromady méně než 400 Kč', 'zaplatí dohromady 430 Kč', 'dospělý zaplatí přesně dvakrát víc než dítě', 'dospělý zaplatí stejně jako dva senioři'], 'B',
    'Dospělý 150 + 150 = 300 Kč, dítě 80 + 50 = 130 Kč, dohromady <b>430 Kč</b>. Dva senioři by zaplatili 2 × 160 = 320 Kč.'),
  mc('10', 'c6.3', `${LANOVKA}Které tvrzení nejlépe odpovídá druhé části textu?`,
    ['Autor zpochybňuje, že výstup na rozhlednu je náročný, a proto ho čtenářům přikazuje.', 'Autor připouští, že výstup na rozhlednu je náročný, ale i tak ho čtenářům doporučuje.', 'Autor zpochybňuje, že výstup na rozhlednu je náročný, a proto ho čtenářům doporučuje.', 'Autor připouští, že výstup na rozhlednu je náročný, ale i tak ho čtenářům přikazuje.'], 'B',
    '„Počítejte s tím, že na vrchol vede 299 schodů“ = připouští náročnost. „Rozhodně to zkuste“ je rada, ne příkaz.'),
  txt('11.1', 'c2.5', `${LANOVKA}Na vynechané místo (•••••) v první části je nutné doplnit spojení <b>obě stanice</b> ve správném tvaru. Napiš správný tvar slova <b>obě</b>.`, ['oběma'], 'Mezi (kým, čím?) <b>oběma</b> stanicemi – 7. pád.'),
  txt('11.2', 'c2.2', `${LANOVKA}Na vynechané místo (•••••) v první části je nutné doplnit spojení <b>obě stanice</b> ve správném tvaru. Napiš správný tvar slova <b>stanice</b>.`, ['stanicemi'], 'Mezi oběma <b>stanicemi</b> – 7. pád množného čísla.'),
  yn('12', 'c3.6', 'Rozhodni o každém větném celku, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Bratr zaspal a tak, mu ujel autobus.', 'N', 'Správně: Bratr zaspal, a tak mu ujel autobus. Čárka patří před „a tak“.'],
    ['Zpívá si potichu, aby nikoho nevzbudil a přitom vaří snídani.', 'N', 'Vedlejší věta „aby nikoho nevzbudil“ končí, za ní chybí čárka: …nevzbudil, a přitom…'],
    ['Věřil, že vyhraje, brzy se však ukázalo, že soupeř je silnější.', 'A', 'Všechny čárky jsou správně.'],
    ['Koupili jsme nové pneumatiky, díky kterým se na zimní cesty, lépe připravíme.', 'N', 'Čárka uvnitř vedlejší věty (před „lépe“) tam nepatří.'],
  ]),
  zsd('13', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['Stovky fanoušků se včera účastnily slavnostního přivítání olympijských vítězů.', ['stovky'], ['se účastnily', 'účastnily se'], 'Kdo se účastnil? <b>stovky</b> (fanoušků je přívlastek). Přísudek <b>se účastnily</b> – stovky jsou rodu ženského.'],
    ['Prohlídka podzemních chodeb pod historickým centrem města byla pro děti velkým dobrodružstvím.', ['prohlídka'], ['byla dobrodružstvím'], 'Podmět <b>prohlídka</b>, přísudek jmenný <b>byla dobrodružstvím</b>.'],
  ]),
  ord('14', 'Seřaď jednotlivé části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Když vystrčila hlavu otvorem, nic neviděla. Rozsvítila baterku. Kužel světla přejel po starých kufrech, krabicích s vánočními ozdobami a rozbitém houpacím koni.',
    'Místo odpovědi se ozvalo tiché zakňučení. Natálka udělala pár kroků a posvítila za truhlu. Na staré dece tam ležela hubená fena a k ní se tiskla tři malá štěňata.',
    'Škrab, škrab. Tiché zvuky probudily Natálku uprostřed noci. Chvíli nehybně ležela a poslouchala. Něco se ozývalo přímo nad jejím pokojem – na půdě.',
    '„Vy jste se tu schovávali před zimou, viďte?“ usmála se Natálka. Fena na ni chvíli nedůvěřivě hleděla, pak ale opatrně zavrtěla ocasem.',
    'Vzala z nočního stolku baterku a po špičkách vyšla na chodbu. Žebřík na půdu byl vysunutý. Natálka se zhluboka nadechla a začala opatrně stoupat nahoru.',
    'Vtom se v rohu něco pohnulo. Natálka sebou trhla a málem upustila baterku. Za dědovou truhlou se zaleskly dvě oči. „Kdo je tam?“ zašeptala.',
  ], 'CEAFBD', 'Zvuky v noci (C) → baterka a žebřík (E) → rozsvítí na půdě (A) → oči za truhlou (F) → fena se štěňaty (B) → Natálka se usměje (D).'),
  mc('15', 'c3.6', '<b>Větný celek:</b> *****, kterým bychom se při výběru běžeckých bot měli řídit, je pohodlí, nikoli značka.<br>Kterou možnost je nutné doplnit, aby byl větný celek gramaticky správný?',
    ['Hlavního měřítka', 'K hlavnímu měřítku', 'Hlavním měřítkem', 'Mezi hlavní měřítka'], 'C',
    '<b>Hlavním měřítkem</b>, kterým bychom se měli řídit, je pohodlí. (Pohodlí je čím? hlavním měřítkem – 7. pád ve jmenném přísudku.)'),
  mc('16', 'c6.6', `${vt('Text 1', 'Hledáme posilu do kuchyně: kuchaře nebo kuchařku na hlavní pracovní poměr. Požadujeme ochotu pracovat i o víkendech. Životopisy posílejte na prace@restauraceulipy.cz.')}${vt('Text 2', 'Úklidová služba Čistota: úklid domácností, kanceláří i společných prostor domů. Uklízíme i o víkendech a svátcích. Objednávky na www.uklid-cistota.cz.')}Které tvrzení nejlépe vystihuje oba texty? (Oba texty jsou kompletní.)`,
    ['Účelem TEXTU 1 je sehnat zaměstnance na konkrétní pozici, účelem TEXTU 2 je nabídnout konkrétní službu.', 'Účelem obou textů je nabídnout konkrétní službu.', 'Účelem obou textů je sehnat zaměstnance na konkrétní pozici.', 'Účelem TEXTU 1 je nabídnout konkrétní službu, účelem TEXTU 2 je sehnat zaměstnance.'], 'A',
    'Restaurace hledá kuchaře (inzerát na práci). Úklidová služba nabízí, co umí (reklama na službu).'),
  multi('17', 'c1.7', `${vt('Výchozí text k úloze 17', 'Ve škole jsme měli za úkol představit v referátu místo, které souvisí s našimi zájmy. <u>Odmalička</u> mě fascinují letadla, proto jsem si vybral leteckou expozici Národního technického muzea, kterou jsem loni navštívil.<br>Expozice ukazuje desítky strojů s nejrůznějšími systémi řízení, od prvních kluzáků až po proudová letadla. Kromě skutečných letadel jsou tu k vidění i předměty, které kdysi patřily slavným letcům. Za zmínku stojí třeba věci z Kašparovi <u>pozůstalosti</u>. Jan Kašpar byl prvním českým pilotem a jeho letoun měl křídla potažená plátěnným materiálem. Zaujalo mě také, že první skušební lety se často konaly brzy ráno, kdy nefoukal vítr.')}Najdi v textu čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru). Podtržené výrazy jsou zapsány správně.`, ['systémy', 'Kašparovy', 'plátěným', 'zkušební'], 4,
    '<b>systémy</b> (s čím? 7. pád množného čísla, vzor hrad), <b>Kašparovy</b> (čí pozůstalosti? přivlastňovací, ženský rod -y), <b>plátěným</b> (plátno → plátěný, jedno n), <b>zkušební</b> (zkusit).'),
  yn('18', 'c6.1', `${HRAD()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Muž si podle svých slov zbroj vyzkoušel ve chvíli, kdy se průvodkyně nedívala.', 'A', '„jsem si tu zbroj jen zkusil, když se průvodkyně nedívala“'],
    ['Představení na hradě mělo začít přibližně za hodinu.', 'A', '„Za hodinu začíná představení“'],
    ['Muž se začal smát, protože se mu ulevilo, že mu ve zbroji nic nehrozí.', 'N', 'Smál se ironicky, ulehčení z textu nevyplývá.'],
    ['Muž chtěl, aby jeho totožnost potvrdila pokladní, zatímco kastelánka chtěla, aby ji potvrdil kovář.', 'N', 'Kovář měl muže ze zbroje dostat, ne potvrdit, kdo je.'],
  ]),
  txt('19.1', 'c3.2', `${HRAD()}Vypiš z druhé části TEXTU 1 <b>příslovečné určení místa</b>. (Jen tento větný člen.)`, ['u nás'], 'Hrál (kde?) <b>u nás</b>.'),
  txt('19.2', 'c3.2', `${HRAD()}Vypiš z druhé části TEXTU 1 <b>příslovečné určení času</b>. (Jen tento větný člen.)`, ['jednou'], 'Hrál (kdy?) <b>jednou</b>.'),
  mc('20', 'c4.5', `${HRAD(DEF)}Které tvrzení o slovních spojeních zapsaných v TEXTU 1 velkými písmeny je pravdivé? (Řeš podle definice v TEXTU 2.)`,
    ['Pouze jedno z těchto spojení je sousloví, a to mladý rytíř.', 'Pouze jedno z těchto spojení je sousloví, a to zlatý hřeb.', 'Obě spojení, mladý rytíř i zlatý hřeb, jsou sousloví.', 'Ani mladý rytíř, ani zlatý hřeb nejsou sousloví.'], 'B',
    '<b>Zlatý hřeb</b> (= vrchol programu) je ustálené spojení, „zlatý hřebík“ by význam změnil. „Mladý rytíř“ je volné spojení: lze říct i „mladičký rytíř“.'),
  mc('21', 'c4.1', `${HRAD()}Které tvrzení o slovech podtržených v TEXTU 1 <b>není</b> pravdivé?`,
    ['Slovo přísný je v textu užito ve významu vyznačující se přísností.', 'Slovo vážně je v textu užito ve významu opravdu, velmi.', 'Slovo těžký je v textu užito ve významu obtížný, náročný.', 'Všechna podtržená slova jsou přídavná jména nebo příslovce.'], 'C',
    'Těžká zbroj = mající velkou váhu, ne „obtížná“. Ostatní tvrzení platí.'),
  mc('22', 'c6.5', `${HRAD()}Která možnost nejspíše patří na vynechané místo (*****) v TEXTU 1?`,
    ['Tvrdí, že je turista.', 'Přiznává, že je herec.', 'Tvrdím, že je turista.', 'Přiznávám, že je herec.'], 'A',
    'Kastelánka si zapisuje o muži (3. osoba): tvrdí, že je turista. On nic nepřiznává.'),
  mc('23', 'c2.7', `${HRAD()}Které tvrzení o výrazech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['Výraz abyste i výraz herče jsou v kontextu spisovné.', 'Výraz abyste i výraz herče jsou v kontextu nespisovné.', 'Výraz abyste je spisovný, výraz herče nespisovný (spisovně by bylo herci).', 'Výraz abyste je nespisovný (spisovně aby jste), výraz herče je spisovný.'], 'A',
    '<b>abyste</b> je správně (aby jste je chyba). <b>Herče</b> je spisovný 5. pád od herec (jako chlapec → chlapče).'),
  multi('24', 'c4.6', `${vt('Výchozí text k úloze 24', 'pozvánka · pomeranč · podnikatel · pomocník · politik · portrét · pozdrav · podpis · poezie · polštář · podmořský · porcelán')}Vypiš z textu tři slova, z nichž každé obsahuje předponu <b>po-</b>.`, ['pozvánka', 'pomocník', 'pozdrav'], 3,
    '<b>po-zvánka</b> (zvát), <b>po-mocník</b> (moc), <b>po-zdrav</b> (zdravit). Podnikatel, podpis, podmořský mají předponu pod-, ostatní slova předponu nemají.'),
  yn('25', 'c6.1', `${TUZKA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Pastevci u Borrowdale používali grafit ke značení ovcí.', 'A', '„se s ní dají značit ovce“'],
    ['Firma Koh-i-noor byla založena v Českých Budějovicích.', 'N', 'Byla založena ve Vídni, do Budějovic se přesunula později.'],
    ['Conté vymyslel nový postup výroby tuh v 18. století.', 'A', 'Rok 1795 patří do 18. století.'],
    ['Ve Francii byl v době války s Anglií kvalitní grafit snadno k dostání.', 'N', 'Text říká, že ho ve Francii brzy začalo chybět.'],
  ]),
  mc('26', 'c3.4', `${TUZKA}Které tvrzení o souvětí podtrženém v textu je pravdivé?`,
    ['Vedlejší věta vyjadřuje způsob, jak Conté experimentoval s jílem.', 'Vedlejší věta vyjadřuje podmínku, za které Conté experimentoval.', 'Vedlejší věta vyjadřuje příčinu toho, proč Conté začal experimentovat s jílem.', 'Vedlejší věta vyjadřuje účel, kvůli kterému chyběl grafit.'], 'C',
    '<b>jelikož</b> ve Francii chyběl grafit = proč? Je to vedlejší věta příčinná.'),
  mc('27', 'c2.6', `${TUZKA}Na vynechané místo (*****) patří úsek se slovesem <b>patentovat</b> ve tvaru 3. osoby čísla jednotného, způsobu oznamovacího, času minulého, <b>rodu trpného</b>. Který to je?`,
    ['v USA by si tužku s gumou na konci roku 1858 nechal patentovat Hymen Lipman', 'v USA byla roku 1858 patentována tužka s gumou na konci', 'v USA se tužka s gumou na konci patentuje od roku 1858', 'v USA patentoval tužku s gumou na konci roku 1858 Hymen Lipman'], 'B',
    '<b>byla patentována</b> – minulý čas, trpný rod (tužku patentoval někdo jiný). A je podmiňovací způsob, C přítomný čas, D činný rod.'),
  mc('28', 'c6.5', `${TUZKA}Které tvrzení o zájmenech tučně vyznačených v textu je pravdivé (vezmeme-li v potaz i smysl)?`,
    ['Zájmeno svůj přivlastňuje něco Contému, zájmeno ní zastupuje slovo hmota.', 'Zájmeno svůj přivlastňuje něco Francii, zájmeno ní zastupuje slovo hmota.', 'Zájmeno svůj přivlastňuje něco Contému, zájmeno ní zastupuje slovo Anglie.', 'Zájmeno svůj přivlastňuje něco Francii, zájmeno ní zastupuje slovo Anglie.'], 'A',
    'Conté si nechal patentovat <b>svůj</b> (Contého) postup. Značit ovce šlo s <b>ní</b> = s tou černou hmotou.'),
  mc('29', 'c1.4', 'Která z následujících vět je zapsána pravopisně správně?',
    ['Bratr zběhl ze schodů do sklepa.', 'Celá třída se proti tomu vzbouřila.', 'Stromy už zhazovaly listí.', 'Sestra si zpravila náladu čokoládou.'], 'B',
    '<b>vzbouřit se</b> (vz- = nahoru, proti). Správně: <b>sběhl</b> ze schodů (dolů), <b>shazovaly</b> (dolů), <b>spravila</b> (opravit).'),
  match('30', 'c2.2', 'Přiřaď k jednotlivým definicím (30.1–30.4) příklad (A–F), který patří na vynechané místo. Posuzuj jen spisovné tvary. Žádnou možnost nepřiřazuj víckrát.', [
    ['Podstatná jména typu I (např. <i>auto</i>, *****) mají v 6. pádě čísla jednotného dva tvary: na -ě i na -u.', 'B', '<b>mléko</b>: v mléce i v mléku.'],
    ['Podstatná jména typu II (např. <i>mango</i>, *****) se skloňují podle vzoru město, v 6. pádě čísla množného ale končí na -ách.', 'D', '<b>tričko</b>: v tričkách (ne v tričkech).'],
    ['Podstatná jména typu III (např. <i>vejce</i>, *****) se skloňují podle vzoru moře, ve 2. pádě čísla množného ale končí na souhlásku.', 'E', '<b>hřiště</b>: bez hřišť (ne hřiští).'],
    ['Podstatná jména typu IV (např. <i>sklo</i>, *****) se skloňují podle vzoru město a ve 2. pádě čísla množného mají vkladné e.', 'A', '<b>okno</b>: bez oken.'],
  ], ['okno', 'mléko', 'náměstí', 'tričko', 'hřiště', 'moře']),
]);
