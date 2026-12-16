// Test nanečisto z češtiny 6. Stavba, typy úloh a bodování podle JPZ 2025, 1. náhradní termín (Cermat). Texty jsou naše.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const SOVA = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Když nad lesem se bouřka valila,
do dutiny staré lípy se skryla
sova a s ní vrabčák malý,
oba se hromu tiše báli.
Však sotva déšť jen ustal,
vrabčák se smát hned začal:
„<u>Oči máš velké jako dva talíře</u>,
peří jak z roztrhané peřiny,
a ten tvůj zobák křivý!“
Sova jen z listu kapku vody <b>pila</b>
a víčka pomalu zavřela.

(2) Tak smál se vrabčák do šumění listí
a sova klímala, to je jisté.
Vtom stín přelétl nad pasekou,
<u>jestřáb se snesl rychle k zemi</u>
a vrabčák, sotva zapípal,
do trní se ze všech sil schoval.
A sova? Ta jen oči otevřela
a tiše, moudře se usmála.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const HODINY = vt('Výchozí text k úlohám 6–10', `<b>(1)</b> Dříve než lidé vynalezli hodiny, řídili se sluncem. Den začínal jeho východem a končil západem. Takové měření ale nebylo přesné, a navíc v zimě, kdy jsou dny krátké, <b>jim</b> moc nepomáhalo. Proto začali hledat způsoby, jak čas změřit přesněji.<br><b>(2)</b> K nejstarším měřidlům času patří sluneční hodiny. V Egyptě se jimi čas určoval už kolem roku 1500 př. n. l. Tenkrát šlo o jednoduchou tyč, <b>jejíž</b> stín ukazoval, kolik času uplynulo. Za zatažené oblohy nebo v noci však sluneční hodiny nefungovaly. Proto se používaly i vodní hodiny. Lidé nalili vodu do nádoby s malým otvorem a sledovali, za jakou dobu vyteče. Ve starověkém Řecku tak u soudu měřili délku projevů: každý řečník měl na svou řeč tolik času, kolik trvalo vytečení jedné nádoby.<br><b>(3)</b> Mechanické hodiny se v Evropě objevily ve 13. století. Byly tak velké a těžké, že se umisťovaly do věží kostelů a radnic. <u>Z kovu se vyráběla ozubená kolečka, která poháněla ručičky.</u> Kolem roku 1510 sestrojil norimberský zámečník Peter Henlein hodiny tak malé, že se daly nosit u sebe. Náramkové hodinky se rozšířily až během první světové války, kdy vojáci potřebovali mít volné ruce.<br>První zpráva KTERÁ SE TÝKÁ HODIN V ČECHÁCH pochází ze 14. století. Podle knihy POPISUJÍCÍ DĚJINY HODINÁŘSTVÍ ale nemusí být ta nejstarší.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const NELA = (extra = '') => vt('Výchozí texty k úlohám 17–22', `<b>TEXT 1</b><br><b>(1)</b> Nela vystoupila z vlaku v malém městě na Šumavě. Když zjistila, že autobus do dědovy vesnice jede až večer, zarazila se. Pak si ale vzpomněla, že s oddílem chodí i dvacetikilometrové túry, a vyrazila pěšky. Do vesnice dorazila krátce před setměním. Dědův dům stál na kraji lesa a vypadal jako stará mlýnice. Nela byla unavená a <b>ukňouraná</b>, ale ve dveřích se rozhodla, že nic nedá najevo.<br>„Ahoj, dědo,“ pozdravila.<br>„Kolikrát ti mám říkat, že jsem Vojta,“ <b>zabručel</b> děda.<br>„Ahoj, Vojto.“<br>„Jdeš pozdě. Měla jsi tu být před hodinou.“<br>„Neměl jsi mě vyzvednout na nádraží?“<br>„Kdo nedojde sám z nádraží, se mnou na Javor nepůjde.“<br>Vojtěch Kříž byl vynálezce a jeho dílna byla plná podivných strojů. Nelu zaujaly hlavně létající model vrány a hodiny, které šly pozpátku. Nelina máma měla ze svého otce trochu strach, její děti to ale viděly jinak: Nela i její sestra schovávaly každý článek, v němž se psalo o dědových vynálezech.<br>Po večeři jí děda vysvětlil, že ji vezme na výpravu na Javor, kde se prý v noci objevuje <u>tajemné světlo</u>. Výpravu povede <u>zkušený horolezec</u> Petr Lom.<br>„Máma říkala, že žádné světlo neexistuje,“ namítla Nela.<br>„Fotku s podpisem od něj nemáme. Říká se ale, že svítí tak jasně, že lidé v jeho blízkosti oslepnou nebo zapomenou, kudy přišli,“ odpověděl děda. „Vezmi si lékárničku na <u>první pomoc</u>. Čeká nás <u>dlouhá cesta</u>.“<br><b>(2)</b> „Myslíš, že je nebezpečné?“<br>„Ne, Nelo, myslím, že je roztomilé. Nikoho nepálí, nic nezapaluje. Jen lidi potichu odvede do bažin a nechá je tam,“ odpověděl ironicky děda a s úsměvem jí podal deku. „A teď spát. Vyrážíme brzy ráno.“<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const SOUSLOVI = '<br><b>TEXT 2</b><br>Sousloví je ustálené spojení dvou nebo více slov, které se používá jako jeden celek s vlastním významem, např. <i>koupila si zubní pastu</i>. Žádnou část sousloví nelze nahradit synonymem, význam by se změnil nebo by vzniklo velmi nezvyklé spojení, např. <i>koupila si zubovou pastu</i>.';

const BOULDER = vt('Výchozí text k úlohám 24–27', 'Bouldering je druh lezení, při kterém se leze bez lana na NÍZKÉ skály nebo umělé stěny, obvykle do výšky pěti metrů. Pod stěnou leží MĚKKÉ žíněnky. Když lezec <b>spadne</b>, dopadne na ně.<br>Kolébkou boulderingu jsou pískovcové skály v lese Fontainebleau nedaleko Paříže, kde lezci trénovali už koncem 19. století. Skutečnou popularitu však bouldering získal až v 50. a 60. letech 20. století díky Američanovi Johnu Gillovi. Ten začal používat magnézium – bílý prášek, jímž si gymnasté sušili ruce.<br>Lezecké cesty, kterým se říká bouldery, se liší obtížností. Ve Francii se obtížnost značí čísly od 1 do 9, ve světě se často používá stupnice V0 až V17. Nejtěžší bouldery zvládnou jen ti NEJZKUŠENĚJŠÍ lezci. Od roku 2020 je bouldering součástí olympijských her.<br>K lezení potřebujete jen lezečky, tedy úzké boty s gumovou podrážkou, a sáček s magnéziem. Lezci <b>používají</b> i kartáček na čištění chytů. Bez dozoru je dětem lezení na stěně často ZAKÁZÁNO. <u>Jestli hledáte sport, při kterém se zapotíte a zároveň potrápíte hlavu, bouldering rozhodně vyzkoušejte.</u>');

export const CJN6 = test('cjn6', '6', 'Test nanečisto z češtiny 6', 'Podle 1. náhradního termínu 2025.', [
  mc('1', 'c1.5', `${vt('Výchozí text k úloze 1', 'Po návratu z tábora jsme zjistili, že jsme tam zapoměli spacák i baterku.')}Která z následujících úprav odstraní pravopisnou chybu z výchozího textu?`,
    ['když místo <i>zjistili</i> napíšeme <i>zjistily</i>', 'když místo <i>z tábora</i> napíšeme <i>s tábora</i>', 'když místo <i>zapoměli</i> napíšeme <i>zapomněli</i>', 'když místo <i>baterku</i> napíšeme <i>batérku</i>'], 'C',
    '<b>zapomněli</b> – slovo je příbuzné s pamětí (pomněnka, upomínka), píše se mn.'),
  mc('2', 'c5.4', `${SOVA}Které z následujících tvrzení odpovídá výchozímu textu?`,
    ['Během bouřky se vrabčák smál, zatímco sova se bála.', 'Vrabčák se sově posmíval a terčem jeho posměchu byly mimo jiné její oči.', 'Jestřáb vrabčáka chytil, a proto se sova usmála.', 'Sova se rozesmála, až když jestřáb odletěl z paseky.'], 'B',
    'Vrabčák se smál jejím očím („jako dva talíře“), peří i zobáku. Za bouřky se báli oba, vrabčák se jestřábovi schoval do trní.'),
  mc('3', 'c5.2', `${SOVA}Které z následujících tvrzení o dvou verších podtržených ve výchozím textu je pravdivé?`,
    ['V každém z těchto veršů se vyskytuje přirovnání.', 'V žádném z těchto veršů se nevyskytuje přirovnání.', 'Přirovnání se vyskytuje ve verši z první části textu, nikoli však ve verši z druhé části.', 'Přirovnání se vyskytuje ve verši z druhé části textu, nikoli však ve verši z první části.'], 'C',
    '„Oči máš velké <b>jako</b> dva talíře“ je přirovnání. „Jestřáb se snesl rychle k zemi“ nic nepřirovnává.'),
  mc('4', 'c2.1', `${SOVA}Které z následujících tvrzení je pravdivé? (Výraz <i>pila</i> je ve výchozím textu vyznačen tučně.)`,
    ['Výraz <i>pila</i> je jak ve výchozím textu, tak ve větě <i>Pila na dřevo se zasekla</i> tvarem slovesa.', 'Výraz <i>pila</i> je ve výchozím textu tvarem podstatného jména, ale ve větě <i>Pila na dřevo se zasekla</i> je tvarem slovesa.', 'Výraz <i>pila</i> je jak ve výchozím textu, tak ve větě <i>Pila na dřevo se zasekla</i> tvarem podstatného jména.', 'Výraz <i>pila</i> je ve výchozím textu tvarem slovesa, ale ve větě <i>Pila na dřevo se zasekla</i> je tvarem podstatného jména.'], 'D',
    'Sova vodu <b>pila</b> (sloveso pít). Pila na dřevo je nástroj (podstatné jméno).'),
  match('5', 'c3.1', 'Přiřaď k jednotlivým větám (5.1–5.4) odpovídající tvrzení (A–F). Žádnou možnost nepřiřazuj víckrát.', [
    ['Včera jsme na výletě viděli jak srnky, tak zajíce.', 'A', 'Kdo viděl? (my) – podmět nevyjádřený, přísudek <b>viděli jsme</b> je slovesný.'],
    ['Trenér i hráči byli z výsledku zápasu nadšení.', 'D', 'Podmět <b>trenér i hráči</b> (několikanásobný), přísudek <b>byli nadšení</b> (jmenný se sponou).'],
    ['Babiččina zahrada byla vždycky plná květin.', 'F', 'Podmět <b>zahrada</b>, přísudek <b>byla plná</b> (jmenný se sponou).'],
    ['Mezi nejlepší závodnice letos patřila jak Jana, tak Petra.', 'C', 'Podmět <b>Jana, Petra</b> (několikanásobný), přísudek <b>patřila</b> (slovesný).'],
  ], ['Tato věta obsahuje podmět nevyjádřený a přísudek slovesný.', 'Tato věta obsahuje podmět nevyjádřený a přísudek jmenný se sponou.', 'Tato věta obsahuje podmět vyjádřený, a to několikanásobný, a přísudek slovesný.', 'Tato věta obsahuje podmět vyjádřený, a to několikanásobný, a přísudek jmenný se sponou.', 'Tato věta obsahuje podmět vyjádřený, nikoli však několikanásobný, a přísudek slovesný.', 'Tato věta obsahuje podmět vyjádřený, nikoli však několikanásobný, a přísudek jmenný se sponou.']),
  yn('6', 'c6.1', `${HODINY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Vodní hodiny se používaly i v době, kdy sluneční hodiny nefungovaly.', 'A', 'Sluneční v noci nefungovaly, „proto se používaly i vodní hodiny“.'],
    ['Sluneční hodiny se v Egyptě používaly dříve, než se v Evropě objevily mechanické hodiny.', 'A', '1500 př. n. l. je dávno před 13. stoletím.'],
    ['Peter Henlein sestrojil první mechanické hodiny v Evropě.', 'N', 'Mechanické hodiny tu byly už od 13. století, Henlein sestrojil malé hodiny.'],
    ['Náramkové hodinky vynalezli vojáci během první světové války.', 'N', 'Text říká jen, že se tehdy rozšířily.'],
  ]),
  multi('7', 'c2.2', `${HODINY}Vypiš z druhé části textu tři <b>dvouslabičná</b> podstatná jména, která jsou v textu užita ve <b>4. pádě</b>.`, ['vodu', 'dobu', 'délku'], 3,
    'Nalili (co?) <b>vodu</b>, za (co?) jakou <b>dobu</b>, měřili (co?) <b>délku</b>. Tyč a řeč jsou také ve 4. pádě, ale mají jen jednu slabiku.'),
  mc('8', 'c3.6', `${HODINY}Které tvrzení o dvou úsecích zapsaných v textu velkými písmeny je pravdivé?`,
    ['Oba úseky by měly být odděleny čárkami.', 'Žádný z úseků by neměl být oddělen čárkami.', 'První úsek by měl být oddělen čárkami, druhý ne.', 'Druhý úsek by měl být oddělen čárkami, první ne.'], 'C',
    '<b>…zpráva, která se týká hodin v Čechách, pochází…</b> je vložená vedlejší věta (má sloveso „týká se“). Úsek „popisující dějiny hodinářství“ nemá sloveso v určitém tvaru a určuje, o jakou knihu jde – čárky nepatří.'),
  mc('9', 'c6.5', `${HODINY}Které tvrzení o zájmenech tučně vyznačených v textu je pravdivé, vezmeme-li v potaz i smysl sdělení?`,
    ['Zájmeno <i>jim</i> odkazuje ke slovu dny, zájmeno <i>jejíž</i> odkazuje ke slovu tyč.', 'Zájmeno <i>jim</i> odkazuje ke slovu lidé, zájmeno <i>jejíž</i> odkazuje ke slovu tyč.', 'Zájmeno <i>jim</i> odkazuje ke slovu lidé, zájmeno <i>jejíž</i> odkazuje ke slovu hodiny.', 'Zájmeno <i>jim</i> odkazuje ke slovu dny, zájmeno <i>jejíž</i> odkazuje ke slovu hodiny.'], 'B',
    'Měření nepomáhalo <b>lidem</b> (dnům nic pomáhat nemůže). Stín patřil <b>tyči</b>.'),
  mc('10', 'c4.3', `${HODINY}Ve které možnosti jsou vztahy mezi slovy nejpodobnější vztahům <b>KOV – KOLEČKO – POHÁNĚT</b> (podle podtrženého úseku textu)? Pořadí slov musí odpovídat.`,
    ['mouka – pec – péct', 'dům – cihla – stavět', 'vlna – svetr – hřát', 'zlato – prsten – opravit'], 'C',
    'Z kovu je kolečko a to pohání ručičky. Z vlny je svetr a ten hřeje: <b>materiál – výrobek – co výrobek dělá</b>.'),
  yn('11', 'c1.3', 'Rozhodni o každém souvětí, zda je zapsáno pravopisně správně (ANO), nebo ne (NE).', [
    ['Na horách jsme viděli kamzíky, kteří se pásli na strmé stráni.', 'A', 'Kamzíci (životné) se pásli – správně.'],
    ['Poškozené vagony se rychle opravili, a tak mohl vlak brzy odjet.', 'N', 'Vagony (neživotné) se opravily.'],
    ['Na krku se jí třpytil náhrdelník s drobnými perlami.', 'A', 'Vše je správně.'],
    ['Vesty jsou vybaveny bombičkou, která je v případě potřeby sama nafoukne.', 'A', 'Vše je správně.'],
  ]),
  ord('12', 'Seřaď jednotlivé části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    '„Kde jste ji našli?“ zajímalo mě. „Pomohlo by mi to s určením stáří. Ležela v zemi? Ve sklepě? Byla něčím zabalená?“',
    '„Paní Horáková, předpokládám,“ řekl muž v obleku a podal mi ruku. „Jsem doktor Malý z ministerstva a tohle je pan Kos, lesník.“ Pozvala jsem je dál.',
    '„To vám nemohu říct,“ odpověděl doktor Malý. Lesník se zavrtěl, jako by chtěl něco dodat, ale jen sklopil oči. „Potřebuju vědět jen jedno: je ta mapa pravá?“',
    'Čekali před dveřmi mé dílny. Podivná dvojice: jeden v obleku a s kufříkem, druhý v pracovní bundě a zablácených botách.',
    'Doktor Malý otevřel kufřík a opatrně vytáhl složený pergamen. Když ho rozložil, ucítila jsem pach plísně a kouře. „Co vy na to?“ zeptal se.',
    'Uklidila jsem ze stolu štětce a lahvičky s lakem a všichni jsme se posadili. „Psal jste, že se mám podívat na nějakou mapu. Předpokládám, že je hodně stará.“',
  ], 'DBFEAC', 'Dvojice před dveřmi (D) → představení (B) → posadí se (F) → pergamen (E) → kde jste ji našli (A) → to vám nemohu říct (C).'),
  mc('13', 'c6.3', `${vt('Výchozí text k úloze 13', 'V září 2025 vyšel třetí díl fantasy série Strážci mlhy. Kniha má 420 stran a navazuje přímo na předchozí díl. Začátek je bohužel zbytečně pomalý a některé postavy působí ploše. Druhá polovina je ale napínavá a závěr patří k tomu nejlepšímu, co autorka napsala.')}Která možnost nejlépe vystihuje výchozí text?`,
    ['Autor textu uvádí nejen fakta, ale i své názory, v žádné pasáži se však na čtenáře přímo neobrací.', 'Autor textu uvádí pouze své názory, nikoli fakta, v žádné pasáži se však na čtenáře přímo neobrací.', 'Autor textu uvádí nejen fakta, ale i své názory a v některých pasážích se přímo obrací na čtenáře.', 'Autor textu uvádí pouze své názory, nikoli fakta, a v některých pasážích se přímo obrací na čtenáře.'], 'A',
    'Fakta: rok vydání, 420 stran, třetí díl. Názory: pomalý začátek, ploché postavy, napínavá druhá polovina. Na čtenáře se nikde neobrací (žádné „vy“, žádný rozkaz).'),
  mc('14', 'c3.5', '<b>Tvrzení:</b> Obsah první a druhé věty je v odporu, třetí věta rozvíjí druhou větu.<br>Pro které souvětí platí výše uvedené tvrzení? (Každé souvětí se skládá ze tří vět.)',
    ['Chtěl jsem jít ven, ale pršelo, a tak jsem zůstal doma.', 'Byl unavený, ale nešel spát, dokud nedopsal úkol.', 'Myslel jsem, že film bude nudný, ale nakonec se mi líbil.', 'Kdyby nepršelo, šli bychom ven, ale musíme se učit.'], 'B',
    'Byl unavený × <b>ale</b> nešel spát (odpor) / nešel spát (dokdy?) <b>dokud nedopsal úkol</b> – třetí věta rozvíjí druhou. U A je třetí věta hlavní (důsledek).'),
  multi('15', 'c1.1', `${vt('Výchozí text k úloze 15', 'Matěj se odmalička díval na noční oblohu. Děda mu ukazoval souhvězdý Velkého vozu i Orionu a vyprávěl mu o vzdálených planetách. Když bylo Matějovi deset, dostal k narozeninám první dalekohlet. Od té doby trávil jasné noci na zahradě. Každé pozorovaní pečlivě zapisoval do sešitu a kreslil, jak se mění tvar Měsíce. V osmé třídě sestavyl s kamarády malou hvězdárnu na půdě školy. Pan ředitel byl tak nadšený, že ji otevřel i pro veřejnost.')}Najdi v textu čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['souhvězdí', 'dalekohled', 'pozorování', 'sestavil'], 4,
    '<b>souhvězdí</b> (vzor stavení), <b>dalekohled</b> (hledět), <b>pozorování</b> (vzor stavení, dlouhé í i á), <b>sestavil</b> (koncovka -il v minulém čase).'),
  txt('16.1', 'c4.6', 'Napiš současné spisovné slovo, které není vlastním jménem a odpovídá zadání: <b>podstatné jméno</b>, které je v 1. pádě čísla jednotného <b>tříslabičné</b>, je příbuzné se slovem <b>VESELÝ</b>, skloňuje se podle vzoru <b>KOST</b> a <b>neobsahuje předponu</b>.', ['veselost'], '<b>veselost</b> (ve-se-lost) – jako kost.'),
  txt('16.2', 'c4.6', 'Napiš současné spisovné slovo, které není vlastním jménem a odpovídá zadání: <b>podstatné jméno</b>, které je v 1. pádě čísla jednotného <b>jednoslabičné</b>, je příbuzné se slovem <b>RŮST</b>, skloňuje se podle vzoru <b>HRAD</b> a <b>obsahuje předponu</b>.', ['vzrůst', 'srůst'], '<b>vzrůst</b> (předpona vz-, jedna slabika).'),
  yn('17', 'c6.1', `${NELA()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['V dědově dílně byly mimo jiné hodiny, které šly pozpátku.', 'A', '„hodiny, které šly pozpátku“'],
    ['Nela dorazila do vesnice až po setmění.', 'N', 'Dorazila krátce před setměním.'],
    ['Autobus z nádraží do dědovy vesnice jezdí jen jednou denně.', 'N', 'Víme jen, že jede až večer.'],
    ['Výpravu na Javor povede děda Vojta.', 'N', 'Povede ji horolezec Petr Lom.'],
  ]),
  multi('18', 'c3.2', `${NELA()}Vypiš z druhé části TEXTU 1 tři <b>příslovečná určení způsobu</b>. (Jen tyto větné členy.)`, ['potichu', 'ironicky', 's úsměvem'], 3,
    'Odvede (jak?) <b>potichu</b>, odpověděl (jak?) <b>ironicky</b>, podal (jak?) <b>s úsměvem</b>. „Brzy ráno“ je určení času, „tam“ místa.'),
  mc('19', 'c5.4', `${NELA()}Která z následujících možností odpovídá TEXTU 1?`,
    ['Nela má nejspíše jednoho sourozence a Vojta je jejím dědou z matčiny strany.', 'Nela má nejspíše jednoho sourozence a Vojta je jejím dědou z otcovy strany.', 'Nela má určitě dva sourozence a Vojta je jejím dědou z matčiny strany.', 'Nela má určitě dva sourozence a Vojta je jejím dědou z otcovy strany.'], 'A',
    '„Nelina máma měla ze svého otce strach“ → děda z matčiny strany. „Nela i její sestra“ → nejspíš jedna sestra (o dalších dětech text nemluví).'),
  mc('20', 'c4.5', `${NELA(SOUSLOVI)}Které ze slovních spojení podtržených v TEXTU 1 je souslovím? (Řeš podle definice v TEXTU 2.)`,
    ['tajemné světlo', 'zkušený horolezec', 'první pomoc', 'dlouhá cesta'], 'C',
    '<b>První pomoc</b> je ustálený název. „Prvotní pomoc“ by zněla divně. Ostatní spojení jsou volná (tajuplné světlo, dlouhatánská cesta…).'),
  mc('21', 'c4.4', `${NELA()}Které tvrzení o dvou slovech tučně vyznačených v TEXTU 1 je pravdivé?`,
    ['Pouze slovo ukňouraná je v textu citově zabarvené.', 'Pouze slovo zabručel je v textu citově zabarvené.', 'Jak slovo ukňouraná, tak slovo zabručel jsou v textu citově zabarvené.', 'Ani slovo ukňouraná, ani slovo zabručel nejsou v textu citově zabarvené.'], 'A',
    '<b>Ukňouraná</b> je expresivní (hanlivě laskavé). „Zabručel“ jen neutrálně popisuje, jak děda mluvil.'),
  mc('22', 'c5.3', `${NELA()}Která možnost vystihuje TEXT 1?`,
    ['Jde o epický text, který vypráví Nela.', 'Jde o lyrický text, který vypráví Nela.', 'Jde o epický text, který Nela nevypráví.', 'Jde o lyrický text, který Nela nevypráví.'], 'C',
    'Text má děj a postavy = epika. Vypravěč mluví o Nele ve 3. osobě („Nela vystoupila“), sama nevypráví.'),
  mc('23', 'c3.6', 'Ve kterém z následujících větných celků je <b>správně</b> zapsána interpunkce?',
    ['Ten film nebyl, ani zdaleka tak dobrý, jak jsme čekali.', 'Dárek, který jsem dostala od tety mi udělal velkou radost.', 'Úkol odevzdejte nejpozději, v pátek a to e-mailem.', 'Jsem si jistá, Petře, že to zvládneš.'], 'D',
    'Oslovení <b>Petře</b> se odděluje z obou stran. U A čárka za „nebyl“ nepatří, u B chybí za „tety“, u C je špatně za „nejpozději“ a chybí před „a to“.'),
  yn('24', 'c6.1', `${BOULDER}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Bouldering vznikl ve Spojených státech.', 'N', 'Kolébkou jsou skály u Paříže.'],
    ['Lezci ve Fontainebleau trénovali už v 19. století.', 'A', '„už koncem 19. století“'],
    ['Na olympijských hrách v roce 2016 byl bouldering součástí programu.', 'N', 'Je součástí her až od roku 2020.'],
    ['Magnézium používali gymnasté dříve, než ho začal používat John Gill.', 'A', 'Gill začal používat prášek, „jímž si gymnasté sušili ruce“.'],
  ]),
  mc('25', 'c6.3', `${BOULDER}Která z následujících možností nejlépe vystihuje výchozí text?`,
    ['Hlavním účelem textu je nabídnout čtenářům kurz boulderingu. Podtržené souvětí obsahuje varování.', 'Hlavním účelem textu je poskytnout čtenářům základní informace o boulderingu. V podtrženém souvětí autor doporučuje čtenářům, aby bouldering vyzkoušeli.', 'Hlavním účelem textu je nabídnout čtenářům kurz boulderingu. Podtržené souvětí obsahuje doporučení.', 'Hlavním účelem textu je poskytnout čtenářům základní informace o boulderingu. V podtrženém souvětí autor varuje čtenáře před boulderingem.'], 'B',
    'Text o boulderingu informuje, nic neprodává. „Bouldering rozhodně vyzkoušejte“ je doporučení.'),
  mc('26', 'c4.2', `${BOULDER}Ve které možnosti je dvojice slov, jež jsou v kontextu textu <b>antonymy</b>? (První slovo je z textu, kde je zapsané velkými písmeny.)`,
    ['měkké – pružné', 'nejzkušenější – nejznámější', 'nízké – vysoké', 'zakázáno – zamítnuto'], 'C',
    '<b>Nízké × vysoké</b> jsou opaky. Ostatní dvojice opačný význam nemají.'),
  mc('27', 'c2.6', `${BOULDER}Které tvrzení o dvou slovesných tvarech tučně vyznačených v textu je pravdivé?`,
    ['Tvar <i>používají</i> je vždy tvarem množného čísla; tvar <i>spadne</i> je vždy tvarem jednotného čísla.', 'Tvar <i>používají</i> je vždy tvarem množného čísla; tvar <i>spadne</i> je v textu tvarem jednotného čísla, ale v jiném textu může být tvarem množného čísla.', 'Tvar <i>používají</i> je v textu tvarem množného čísla, ale v jiném textu může být tvarem jednotného čísla; tvar <i>spadne</i> je vždy tvarem jednotného čísla.', 'Oba tvary mohou být v jiném textu tvarem jiného čísla než v tomto textu.'], 'A',
    'Jednotné číslo je <i>používá</i>, množné <i>používají</i>. Množné číslo od <i>spadne</i> je <i>spadnou</i>. Oba tvary jsou tedy jednoznačné. (Pozor na tvary jako <i>liší se</i> nebo <i>prosí</i>, ty jsou stejné v obou číslech.)'),
  txt('28.1', 'c2.4', `${vt('Výchozí text k úloze 28', 'Z výrobků ***** v našem obchodě je nejoblíbenější čaj z Cejlonu. Podrobnosti najdete v letáku ••••• k objednávce.')}Napiš náležitý spisovný tvar slova <b>nabízený</b>, který patří na první vynechané místo (*****).`, ['nabízených'], 'Z výrobků (jakých?) <b>nabízených</b> – 2. pád množného čísla.'),
  txt('28.2', 'c2.4', `${vt('Výchozí text k úloze 28', 'Z výrobků ***** v našem obchodě je nejoblíbenější čaj z Cejlonu. Podrobnosti najdete v letáku ••••• k objednávce.')}Napiš náležitý spisovný tvar slova <b>přiložený</b>, který patří na druhé vynechané místo (•••••).`, ['přiloženém'], 'V letáku (jakém?) <b>přiloženém</b> – 6. pád.'),
  txt('29', 'c4.5', 'Na vynechané místo v české pranostice doplň příslušné <b>podstatné jméno</b> v náležitém tvaru.<br>Na svatého Martina kouřívá se z *****.', ['komína'], 'Pranostika: Na svatého Martina kouřívá se z <b>komína</b>.'),
  match('30', 'c4.6', 'Přiřaď k jednotlivým tvrzením (30.1–30.3) odpovídající dvojici slov (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Každé z těchto slov má pouze jednu předponu, a to slabičnou.', 'D', '<b>pře-stavět</b>, <b>od-nést</b> – obě předpony mají samohlásku.'],
    ['Každé z těchto slov má pouze jednu předponu: první slovo ji má neslabičnou a druhé slabičnou.', 'A', '<b>s-balit</b> (neslabičná), <b>roz-trhat</b> (slabičná).'],
    ['Každé z těchto slov má pouze jednu předponu: první slovo ji má slabičnou a druhé neslabičnou.', 'C', '<b>do-psat</b> (slabičná), <b>v-jet</b> (neslabičná).'],
  ], ['sbalit – roztrhat', 'nedopsaný – převyprávět', 'dopsat – vjet', 'přestavět – odnést', 'vzlétnout – zmizet']),
]);
