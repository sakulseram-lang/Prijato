// Test nanečisto z češtiny 18. Stejná stavba jako test 6, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn } from './kit';

const MESTO = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Město usíná pomalu,
lampy si zívají na rohu,
tramvaj jede prázdná
jako stará krabice od bot.

(2) Jen v jednom okně ještě svítí,
tam někdo píše dopis,
a kočka na zídce si myslí,
že celé město patří jí.

(3) Až ráno přijde pekař
a s ním vůně rohlíků,
město se protáhne, zívne
a začne nový den.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const BOBR = vt('Výchozí text k úlohám 6–10', `<b>(1)</b> Bobr evropský je největší evropský hlodavec. Váží až třicet kilogramů a jeho ocas je plochý jako pádlo. V Česku byl v 19. století vyhuben, dnes se sem ale vrátil a žije u mnoha řek.<br><b>(2)</b> Bobři jsou vynikající stavitelé. Ostrými zuby dokážou pokácet i silný strom. Z větví a bahna stavějí hráze, které zadržují vodu. Za hrází vznikne jezírko, v němž si bobr postaví hrad. <b>Ten</b> je přístupný jen pod vodou, a tak je bobr v bezpečí před nepřáteli.<br><b>(3)</b> Lidé mají na bobry různé názory. Rybáři a majitelé lesů si stěžují na pokácené stromy a zatopené louky. Ochránci přírody naopak tvrdí, že bobří hráze zadržují vodu v krajině, a tak zmírňují sucho.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const LISKA = (extra = '') => vt('Výchozí texty k úlohám 17–22', `<b>TEXT 1</b><br><b>(1)</b> Liška se jednou chlubila ostatním zvířatům: „Jsem nejchytřejší v celém lese. Znám sto způsobů, jak utéct psům.“ Ježek, který seděl opodál, jen řekl: „Já znám jen jeden.“ <u>Zvířata se ježkovi hlasitě vysmála.</u><br><b>(2)</b> Najednou se z houští ozval štěkot. Myslivcovi psi! Liška začala horečně přemýšlet, který ze svých sta způsobů použít. Než se rozhodla, psi ji málem chytili. Jen taktak <u>utekla do nory</u>. Ježek se zatím stočil do klubíčka a psi od něj s kňučením odběhli.<br><b>(3)</b> Lepší je jedna rada, kterou umíš použít, než sto, které neumíš.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>${extra}`);
const PRIS = '<br><b>TEXT 2</b><br><b>Pýcha předchází pád.</b> – Kdo se moc chlubí, často dopadne špatně.<br><b>Kdo jinému jámu kopá, sám do ní padá.</b> – Kdo chce druhému uškodit, uškodí sám sobě.<br><b>Darovanému koni na zuby nehleď.</b> – Dar nemáme kritizovat.';

const SMICH = vt('Výchozí text k úlohám 24–27', 'Smích je zdravý. Když se smějeme, tělo vyplavuje látky, které zlepšují náladu a snižují bolest. Smích je také <b>nakažlivý</b>: stačí slyšet někoho se smát a <b>začneme</b> se smát také. Děti se prý smějí až třistakrát denně, dospělí jen asi dvacetkrát. Podle mě bychom se měli smát častěji. Smích nic nestojí a může nám <b>zlepšit</b> celý den. Vědci dokonce zkoumají, zda smích pomáhá při léčbě některých nemocí.');

export const CJN18 = test('cjn18', '18', 'Test nanečisto z češtiny 18', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.5', 'Ve které možnosti jsou obě slova zapsána pravopisně správně?',
    ['mněsto – oběd', 'pěkně – obvjazek', 'věda – rozumně', 'mňe – svět'], 'C',
    'Správně: <b>věda, rozumně</b>. Chyby: město, obvazek, mně.'),
  mc('2', 'c5.4', `${MESTO}Které tvrzení odpovídá výchozímu textu?`,
    ['Ve všech oknech je už tma.', 'V jednom okně ještě svítí.', 'Tramvaj je plná lidí.', 'Pekař přichází večer.'], 'B',
    '„Jen v jednom okně ještě svítí“.'),
  mc('3', 'c5.2', `${MESTO}Ve kterém verši je <b>zosobnění</b>?`,
    ['tramvaj jede prázdná', 'lampy si zívají na rohu', 'jako stará krabice od bot', 'tam někdo píše dopis'], 'B',
    'Lampy zívají jako lidé = zosobnění. „Jako krabice“ je přirovnání.'),
  mc('4', 'c2.1', `${MESTO}Které tvrzení o slovech z druhé části textu je pravdivé?`,
    ['Slovo <i>jednom</i> je číslovka.', 'Slovo <i>ještě</i> je spojka.', 'Slovo <i>celé</i> je zájmeno.', 'Slovo <i>jí</i> je podstatné jméno.'], 'A',
    'V <b>jednom</b> okně – číslovka. Ještě je příslovce, celé přídavné jméno, jí zájmeno.'),
  match('5', 'c3.1', 'Přiřaď k větám (5.1–5.3) odpovídající tvrzení (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Přišel pozdě.', 'B', 'Podmět (on) je jen v tvaru slovesa.'],
    ['Sníh a led pokryly silnici.', 'A', 'Co pokrylo? <b>sníh a led</b>.'],
    ['Babička vařila a pekla.', 'C', 'Dva přísudky: <b>vařila a pekla</b>.'],
  ], ['Podmět je několikanásobný.', 'Podmět je nevyjádřený.', 'Přísudek je několikanásobný.', 'Přísudek je jmenný se sponou.', 'Podmět je vyjádřen zájmenem.']),
  yn('6', 'c6.1', `${BOBR}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Bobr je největší evropský hlodavec.', 'A', 'První věta.'],
    ['Bobr v Česku nikdy dřív nežil.', 'N', 'Byl tu vyhuben, takže dřív žil.'],
    ['Do bobřího hradu se dá dostat jen pod vodou.', 'A', 'Je přístupný jen pod vodou.'],
    ['Všichni lidé bobry vítají.', 'N', 'Rybáři a majitelé lesů si stěžují.'],
  ]),
  multi('7', 'c2.2', `${BOBR}Vypiš z druhé části textu tři podstatná jména <b>rodu mužského neživotného</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['zuby', 'strom', 'hrad'], 3,
    '<b>zuby</b>, <b>strom</b>, <b>hrad</b>. Stavitelé a bobr jsou životní; hráze a voda ženského rodu.'),
  mc('8', 'c3.6', `${BOBR}Které tvrzení o čárce v souvětí <i>Z větví a bahna stavějí hráze, které zadržují vodu</i> je pravdivé?`,
    ['Čárka odděluje vedlejší větu, která rozvíjí slovo hráze.', 'Čárka je zbytečná, obě věty jsou hlavní.', 'Čárka chybí ještě před spojkou a.', 'Čárka má být za slovem větví.'], 'A',
    'Hráze (jaké?) <b>které zadržují vodu</b> – vedlejší věta se odděluje čárkou.'),
  mc('9', 'c6.5', `${BOBR}K čemu v textu odkazuje tučně vyznačené zájmeno <i>Ten</i>?`,
    ['k bobrovi', 'k hradu', 'k jezírku', 'ke stromu'], 'B',
    'Bobr si postaví hrad. <b>Ten</b> (hrad) je přístupný pod vodou.'),
  mc('10', 'c4.3', `${BOBR}Které tvrzení je pravdivé?`,
    ['Výraz hlodavec je nadřazený výrazu bobr.', 'Výraz bobr je nadřazený výrazu hlodavec.', 'Výrazy hráz a jezírko jsou synonyma.', 'Výraz strom je podřazený výrazu větev.'], 'A',
    'Bobr je druh <b>hlodavce</b>.'),
  yn('11', 'c1.3', 'Rozhodni o každé větě, zda je zapsána pravopisně správně (ANO), nebo ne (NE).', [
    ['Holubi seděli na střeše.', 'A', 'Holubi (životné) → -li.'],
    ['Listy padaly ze stromů.', 'A', 'Listy (neživotné) → -ly.'],
    ['Dívky a chlapci zpívaly.', 'N', 'Je tam mužský životný rod → <b>zpívali</b>.'],
    ['Slepice a kohouti se procházeli po dvoře.', 'A', 'Kohouti (životné) → -li.'],
  ]),
  ord('12', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Vybrala si dívka v brýlích, která ihned začala číst první stránku.',
    'Za týden se mi kniha vrátila. Uvnitř byl vzkaz: Děkuji, byla skvělá!',
    'Ve škole máme novou knihobudku. Je to stará telefonní budka plná knih.',
    'Pravidlo je jednoduché: knihu si vezmeš, a až ji přečteš, vrátíš ji nebo přineseš jinou.',
    'Já jsem tam minulý týden dal svou oblíbenou knihu o drakovi.',
    'Druhý den jsem viděl, jak si ji někdo bere.',
  ], 'CDEFAB', 'Knihobudka (C) → pravidlo (D) → dal jsem knihu (E) → někdo ji bere (F) → dívka v brýlích (A) → vrátila se se vzkazem (B).'),
  mc('13', 'c6.3', `${vt('Výchozí text k úloze 13', 'Většina lidí si myslí, že pavouci jsou škodliví. Opak je pravdou. Pavouci každý rok zničí obrovské množství hmyzu, včetně komárů a much. Bez nich by nás hmyz doslova zaplavil. Příště tedy pavouka v koutě nezabíjejte.')}Která možnost nejlépe vystihuje hlavní myšlenku textu?`,
    ['Pavouci jsou nebezpeční.', 'Pavouci jsou užiteční, protože hubí hmyz.', 'Komáři jsou užitečnější než pavouci.', 'Pavouky je třeba vyhánět z bytu.'], 'B',
    'Text vysvětluje, že pavouci jsou užiteční.'),
  mc('14', 'c3.5', 'Ve kterém souvětí je mezi větami poměr <b>vylučovací</b>?',
    ['Buď se začneš učit, nebo dostaneš pětku.', 'Prší, a proto zůstaneme doma.', 'Chtěl jít ven, ale musel se učit.', 'Vstal a šel do školy.'], 'A',
    '<b>buď – nebo</b> = vylučovací.'),
  multi('15', 'c1.1', `${vt('Výchozí text k úloze 15', 'Na procházce jsme potkali sousedova ps_ka. Byl ch_trý a měl b_strá očka. Táta ř_kal, že z něj bude dobrý hlídač. Pak jsme šli po s_lnici kolem starého ml_na k v_hlídce.')}Napiš správně (celé, ve stejném tvaru) všechna slova, do kterých patří <b>y</b> nebo <b>ý</b>.`, ['chytrý', 'bystrá', 'mlýna', 'vyhlídce'], 4,
    '<b>chytrý, bystrá, mlýna, vyhlídce</b> (vyjmenovaná slova a předpona vy-). Psíka, říkal, silnici se píšou s i/í.'),
  txt('16.1', 'c4.6', 'Utvoř od slova <b>pes</b> zdrobnělinu (1. pád jednotného čísla).', ['pejsek', 'psík'], 'pes → <b>pejsek</b>.'),
  txt('16.2', 'c4.6', 'Utvoř od slova <b>zima</b> přídavné jméno (1. pád jednotného čísla, rod mužský).', ['zimní'], 'zima → <b>zimní</b>.'),
  yn('17', 'c6.1', `${LISKA()}Rozhodni o každém tvrzení, zda z TEXTU 1 jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Liška tvrdila, že zná sto způsobů útěku.', 'A', 'Přímo v textu.'],
    ['Ježek se lišce vysmál.', 'N', 'Zvířata se vysmála ježkovi.'],
    ['Psi lišku chytili.', 'N', 'Málem, ale utekla do nory.'],
    ['Ježek se před psy stočil do klubíčka.', 'A', 'Přímo v textu.'],
  ]),
  multi('18', 'c3.2', `${LISKA()}Z prvního podtrženého úseku vypiš <b>podmět</b> a <b>příslovečné určení způsobu</b>, z druhého <b>příslovečné určení místa</b> (jen podstatné jméno).`, ['zvířata', 'hlasitě', 'nory'], 3,
    'Kdo se vysmál? <b>zvířata</b>; jak? <b>hlasitě</b>; utekla kam? do <b>nory</b>.'),
  mc('19', 'c5.4', `${LISKA()}Které tvrzení o TEXTU 1 je pravdivé?`,
    ['Příběh vypráví ježek v 1. osobě.', 'Příběh vypráví vypravěč ve 3. osobě a končí ponaučením.', 'Text je psán ve verších.', 'Text nemá žádnou přímou řeč.'], 'B',
    'Vypravěč ve 3. osobě, na konci ponaučení.'),
  mc('20', 'c4.5', `${LISKA(PRIS)}Které přísloví z TEXTU 2 se nejlépe hodí k lišce z TEXTU 1?`,
    ['Pýcha předchází pád.', 'Kdo jinému jámu kopá, sám do ní padá.', 'Darovanému koni na zuby nehleď.', 'Žádné z nich.'], 'A',
    'Liška se chlubila a pak málem neutekla.'),
  mc('21', 'c4.4', `${LISKA()}Které slovo z TEXTU 1 je <b>citově zabarvené</b>?`,
    ['klubíčka', 'štěkot', 'nory', 'psi'], 'A',
    '<b>Klubíčko</b> je zdrobnělina.'),
  mc('22', 'c5.3', `${LISKA()}Který žánr nejlépe odpovídá TEXTU 1?`,
    ['pověst', 'bajka', 'balada', 'povídka'], 'B',
    'Zvířata jednají jako lidé a na konci je ponaučení → <b>bajka</b>.'),
  mc('23', 'c3.6', 'Ve kterém souvětí je správně zapsána interpunkce?',
    ['Řekl mi, že má hlad, a že půjde domů.', 'Ptala se, jestli přijdeš.', 'Ten kluk co tu včera byl, je můj bratranec.', 'Když jsme dojedli šli jsme ven.'], 'B',
    'A: …hlad a že – bez čárky. C: kluk<b>,</b> co tu… D: …dojedli<b>,</b> šli.'),
  yn('24', 'c6.1', `${SMICH}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Smích může snižovat bolest.', 'A', 'Látky snižují bolest.'],
    ['Dospělí se smějí častěji než děti.', 'N', 'Děti se smějí častěji.'],
    ['Smích je nakažlivý.', 'A', 'Přímo v textu.'],
    ['Vědci dokázali, že smích vyléčí každou nemoc.', 'N', 'Teprve zkoumají.'],
  ]),
  mc('25', 'c6.3', `${SMICH}Ve které větě autor vyjadřuje <b>svůj názor</b>?`,
    ['Smích je také nakažlivý.', 'Podle mě bychom se měli smát častěji.', 'Vědci dokonce zkoumají, zda smích pomáhá při léčbě.', 'Děti se prý smějí až třistakrát denně.'], 'B',
    '<b>Podle mě</b> uvádí názor.'),
  mc('26', 'c4.2', `${SMICH}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova nakažlivý je přenosný, antonymem slova zlepšit je zhoršit.', 'Synonymem slova nakažlivý je zdravý, antonymem slova zlepšit je zhoršit.', 'Synonymem slova nakažlivý je přenosný, antonymem slova zlepšit je vylepšit.', 'Synonymem slova nakažlivý je zdravý, antonymem slova zlepšit je vylepšit.'], 'A',
    'Nakažlivý = <b>přenosný</b>; zlepšit × <b>zhoršit</b>.'),
  mc('27', 'c2.6', `${SMICH}Které tvrzení o slovesném tvaru <i>začneme</i> z textu je pravdivé?`,
    ['Je v čase přítomném.', 'Je v čase minulém.', 'Je v čase budoucím.', 'Je v rozkazovacím způsobu.'], 'C',
    '<b>Začít</b> je dokonavé sloveso, tvar začneme vyjadřuje budoucnost.'),
  txt('28.1', 'c2.4', 'Napiš 2. stupeň přídavného jména <b>malý</b>.', ['menší'], 'malý – <b>menší</b> – nejmenší.'),
  txt('28.2', 'c2.4', 'Napiš 3. stupeň příslovce <b>dobře</b>.', ['nejlépe', 'nejlíp'], 'dobře – lépe – <b>nejlépe</b>.'),
  txt('29', 'c4.5', 'Doplň chybějící slovo do ustáleného spojení (1 slovo):<br>Když uslyšel ve sklepě rachot, srdce mu spadlo až do *****.', ['kalhot'], 'Srdce spadlo do <b>kalhot</b> = velmi se vylekal.'),
  match('30', 'c4.6', 'Přiřaď ke slovům (30.1–30.4) způsob, jakým vznikla (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['přepsat', 'A', 'psát + předpona <b>pře-</b>.'],
    ['kolečko', 'B', 'kolo + přípona <b>-ečko</b>.'],
    ['čtyřlístek', 'C', 'čtyři + list = <b>skládání</b>.'],
    ['MHD', 'D', 'městská hromadná doprava = <b>zkratka</b>.'],
  ], ['odvozování předponou', 'odvozování příponou', 'skládání', 'zkratka', 'přejímání z cizího jazyka']),
]);
