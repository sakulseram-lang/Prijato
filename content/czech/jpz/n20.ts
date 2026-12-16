// Test nanečisto z češtiny 20. Stejná stavba jako vstupní test, nové texty a úlohy.
import { match, mc, multi, ord, test, txt, verse, vt, yn, zsd } from './kit';

const POLE = vt('Výchozí text k úlohám 2–4', `${verse(`(1) Traktor brázdí černou zem,
za ním letí racci,
sedlák seje obilí
a slunce hřeje záda.

(2) Za týden už vyrazí
první zelené klíčky,
za měsíc se pole zelená
jako veliký koberec.

(3) A v létě, až obilí zezlátne,
přijede kombajn, ten obr,
a za ním zůstanou jen balíky
jako zlaté kostky cukru.`)}<p class="small muted" style="margin:6px 0 0">(Báseň napsaná pro tento test.)</p>`);

const HOUBY = vt('Výchozí text k úlohám 8–13', `<b>(1)</b> Česko je národ houbařů. Podle průzkumů chodí na houby asi dvě třetiny obyvatel. Nejoblíbenější jsou hřiby, kterým se lidově říká praváky.<br><b>(2)</b> Houbaření má ale svá pravidla. Sbírat bychom měli jen houby, které dobře známe. Některé jedovaté houby, například muchomůrka zelená, se dají snadno splést s jedlými. Otrava může být i smrtelná.<br><b>(3)</b> Houby bychom neměli vytrhávat, ale opatrně vykroutit nebo uříznout. Podhoubí v zemi tak zůstane nepoškozené a houby porostou dál. Podle mě je houbaření nejlepší způsob, jak strávit podzimní den.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const ONDRA = vt('Výchozí text k úlohám 19–23', `<b>(1)</b> Ondra se přihlásil do recitační soutěže jen proto, že ho paní učitelka přemluvila. Vybral si báseň o drakovi, která měla dvanáct slok.<br><b>(2)</b> Celý týden ji odříkával: v koupelně, v autobuse, i když venčil psa. <u>Pes ho přitom pozorně poslouchal.</u><br><b>(3)</b> V den soutěže se Ondrovi třásla kolena. Když přišel na řadu, zapomněl hned první verš. V sále bylo ticho. Pak si vzpomněl na psa, který ho vždycky poslouchal, a tak se uklidnil. Představil si, že recituje jen <b>jemu</b>. <u>Báseň dořekl bez jediné chyby.</u><br><b>(4)</b> Ondra nevyhrál, ale porota mu udělila zvláštní cenu za odvahu.<p class="small muted" style="margin:6px 0 0">(Text napsaný pro tento test.)</p>`);

const MIKRO = vt('Výchozí text k úlohám 26–28', 'Mikrovlnná trouba ohřívá jídlo pomocí vln, které rozkmitají molekuly vody. Tím vzniká teplo. Proto se nejrychleji ohřeje jídlo, které obsahuje hodně vody. Do mikrovlnky nepatří kovové nádobí ani alobal: kov vlny odráží a mohou vzniknout jiskry. Mikrovlnku vynalezl Američan Percy Spencer náhodou. Pracoval s radarem a všiml si, že se mu v kapse <b>roztekla</b> čokoládová tyčinka. Dnes je mikrovlnka skoro v každé domácnosti a <b>ušetří</b> nám spoustu času.');

export const CJN20 = test('cjn20', '20', 'Test nanečisto z češtiny 20', 'Stejná stavba jako u přijímaček.', [
  mc('1', 'c1.2', 'Ve které větě je chyba v koncovce?',
    ['Na louce se pásli koně.', 'Viděli jsme velké ryby.', 'Kluci si hráli s míči.', 'Staré stromi v parku pokáceli.'], 'D',
    'Správně <b>stromy</b> (vzor hrad).'),
  mc('2', 'c5.4', `${POLE}Které tvrzení odpovídá výchozímu textu?`,
    ['Za traktorem letí racci.', 'Obilí seje kombajn.', 'Pole se zazelená až v létě.', 'Po žních zůstanou na poli kostky cukru.'], 'A',
    '„za ním letí racci“. Balíky jsou jen přirovnány ke kostkám cukru.'),
  mc('3', 'c2.5', `${POLE}Které slovo z druhé části textu je <b>číslovka</b>?`,
    ['první', 'zelené', 'už', 'jako'], 'A',
    '<b>první</b> – číslovka řadová.'),
  mc('4', 'c5.1', `${POLE}Které tvrzení o výchozím textu je pravdivé?`,
    ['Text má tři sloky po čtyřech verších a verše se nerýmují.', 'Text má čtyři sloky po třech verších.', 'Rýmuje se vždy první a druhý verš.', 'Text je psán v próze.'], 'A',
    'Tři sloky, čtyři verše, konce veršů se nerýmují.'),
  zsd('5', 'Vypiš z každé věty základní skladební dvojici. (Piš pravopisně správně.)', [
    ['V lednu zamrzl rybník za naší vesnicí.', ['rybník'], ['zamrzl'], 'Co zamrzlo? <b>rybník</b>.'],
    ['Moje starší sestra je vynikající plavkyně.', ['sestra'], ['je plavkyně'], 'Podmět <b>sestra</b>, přísudek se sponou <b>je plavkyně</b>.'],
  ]),
  match('6', 'c2.6', 'Přiřaď k tvrzením (6.1–6.3) odpovídající trojici sloves (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Všechna slovesa jsou ve 3. osobě čísla množného.', 'A', 'oni píšou, šli, budou hrát.'],
    ['Všechna slovesa jsou v rozkazovacím způsobu.', 'B', 'běž, napište, jezme.'],
    ['Všechna slovesa jsou v podmiňovacím způsobu.', 'C', 'šel by, psala bych, hráli bychom.'],
  ], ['píšou, šli, budou hrát', 'běž, napište, jezme', 'šel by, psala bych, hráli bychom', 'psát, jít, hrát', 'píšu, jdu, hraju']),
  txt('7.1', 'c2.7', 'Napiš spisovný tvar: Šel jsem ven s <b>kamarádama</b>.', ['kamarády'], 'S <b>kamarády</b>.'),
  txt('7.2', 'c2.7', 'Napiš spisovný tvar: To je <b>dobrej</b> nápad.', ['dobrý'], 'Spisovně <b>dobrý</b>.'),
  yn('8', 'c6.1', `${HOUBY}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Na houby chodí většina Čechů.', 'A', 'Dvě třetiny = víc než polovina.'],
    ['Muchomůrka zelená je jedlá.', 'N', 'Je jedovatá.'],
    ['Houby se mají vytrhávat i s podhoubím.', 'N', 'Mají se vykroutit nebo uříznout.'],
    ['Hřibům se lidově říká praváky.', 'A', 'Přímo v textu.'],
  ]),
  multi('9', 'c4.6', `${HOUBY}Vypiš ze třetí části textu dvě slova s předponou <b>vy-</b>.`, ['vytrhávat', 'vykroutit'], 2,
    '<b>vy</b>-trhávat, <b>vy</b>-kroutit.'),
  mc('10', 'c4.6', `${HOUBY}Které slovo z textu má <b>stejný kořen</b> jako slovo houba?`,
    ['hřiby', 'podhoubí', 'muchomůrka', 'otrava'], 'B',
    'pod-<b>houb</b>-í.'),
  mc('11', 'c6.2', `${HOUBY}Která věta z textu je <b>názorem</b> pisatele, nikoli faktem?`,
    ['Nejoblíbenější jsou hřiby.', 'Otrava může být i smrtelná.', 'Podle mě je houbaření nejlepší způsob, jak strávit podzimní den.', 'Muchomůrka zelená se dá snadno splést s jedlými houbami.'], 'C',
    '<b>Podle mě</b> uvádí názor.'),
  mc('12', 'c4.1', `${HOUBY}Co znamená slovo <i>praváky</i> v textu?`,
    ['jedovaté houby', 'lidový název pro hřiby', 'lidé, kteří píšou pravou rukou', 'houbaři'], 'B',
    '„hřiby, kterým se lidově říká praváky“.'),
  mc('13', 'c6.3', `${HOUBY}Která možnost nejlépe vystihuje téma druhé části textu?`,
    ['kolik lidí chodí na houby', 'nebezpečí záměny jedovatých a jedlých hub', 'jak houby správně uříznout', 'jak houby uvařit'], 'B',
    'Druhá část mluví o jedovatých houbách a otravě.'),
  yn('14', 'c3.6', 'Rozhodni o každém souvětí, zda je v něm správně zapsána interpunkce (ANO), nebo ne (NE).', [
    ['Zeptej se, kdy přijede autobus.', 'A', 'Správně.'],
    ['Kdo nic nedělá nic nezkazí.', 'N', 'Chybí čárka: …nedělá<b>,</b> nic nezkazí.'],
    ['Přišel pozdě, a proto nestihl začátek.', 'A', 'Před <b>a proto</b> čárka.'],
    ['Koupil si chleba a, rohlíky.', 'N', 'Za <b>a</b> čárka nepatří.'],
  ]),
  ord('15', 'Seřaď části textu (A–F) tak, aby byla dodržena textová návaznost.', [
    'Když jsme dorazili k vodopádu, slunce už zapadalo.',
    'Domů jsme se vrátili za tmy, ale nikdo nelitoval. Vodopád byl nádherný.',
    'V sobotu ráno jsme se s rodiči vydali na výlet k vodopádu.',
    'Cestou jsme se ale zamotali v lese a chodili dvě hodiny dokola.',
    'Nakonec nás na správnou cestu navedl starý houbař, kterého jsme potkali.',
    'Táta tvrdil, že cestu zná nazpaměť, a mapu nechal v autě.',
  ], 'CFDEAB', 'Výlet (C) → táta nechal mapu (F) → zamotali se (D) → houbař (E) → u vodopádu (A) → návrat (B).'),
  mc('16', 'c3.6', 'Ve kterém souvětí je chyba v interpunkci?',
    ['Nevím, proč pláče.', 'Až zazvoní, otevři.', 'Ten obraz, který visí v obýváku, namaloval děda.', 'Myslela si že, to zvládne.'], 'D',
    'Správně: Myslela si<b>,</b> že to zvládne.'),
  mc('17', 'c6.6', `${vt('Výchozí text k úloze 17', 'Sopka je místo, kde se na povrch Země dostává žhavé roztavené horninové těsto zvané magma. Když vyteče na povrch, nazývá se láva. Sopky vznikají hlavně tam, kde se k sobě přibližují nebo od sebe vzdalují litosférické desky.')}Který slohový útvar výchozí text představuje?`,
    ['výklad', 'vypravování', 'pozvánka', 'charakteristika'], 'A',
    'Text věcně vysvětluje jev → <b>výklad</b>.'),
  multi('18', 'c1.7', `${vt('Výchozí text k úloze 18', 'Minulou neděli jsme byly s tátou a bratrem v aquaparku. Nejvíc se mi líbil tobogán, po kterém jsem sjel asi desetkrát. Bratr se ze začátku bál, ale pak nechtěl odejít. Táta zatím odpočíval ve vířivce. Na obět jsme si dali hranolky. Domu jsme jeli až večer a v autě jsme oba usnuly.')}Najdi čtyři slova zapsaná s pravopisnou chybou a napiš je správně (ve stejném tvaru).`, ['byli', 'oběd', 'domů', 'usnuli'], 4,
    '<b>byli</b>, <b>usnuli</b> (táta a bratr → -li), <b>oběd</b>, <b>domů</b>.'),
  yn('19', 'c6.1', `${ONDRA}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Ondra se přihlásil do soutěže sám od sebe.', 'N', 'Přemluvila ho učitelka.'],
    ['Báseň měla dvanáct slok.', 'A', 'Přímo v textu.'],
    ['Ondra zapomněl první verš.', 'A', 'Přímo v textu.'],
    ['Ondra soutěž vyhrál.', 'N', 'Nevyhrál, dostal zvláštní cenu.'],
  ]),
  txt('20.1', 'c3.2', `${ONDRA}Z prvního podtrženého úseku vypiš <b>příslovečné určení způsobu</b>.`, ['pozorně'], 'Poslouchal (jak?) <b>pozorně</b>.'),
  txt('20.2', 'c3.2', `${ONDRA}Z druhého podtrženého úseku vypiš <b>předmět</b>.`, ['báseň'], 'Dořekl (koho, co?) <b>báseň</b>.'),
  mc('21', 'c6.5', `${ONDRA}Ke komu odkazuje tučně vyznačené slovo <i>jemu</i> ve třetí části textu?`,
    ['k Ondrovi', 'k psovi', 'k porotě', 'k drakovi z básně'], 'B',
    'Představil si, že recituje jen <b>psovi</b>.'),
  mc('22', 'c3.5', `${ONDRA}Jaký je významový poměr mezi hlavními větami v souvětí <i>Pak si vzpomněl na psa, který ho vždycky poslouchal, a tak se uklidnil</i>?`,
    ['slučovací', 'odporovací', 'důsledkový', 'vylučovací'], 'C',
    '<b>a tak</b> uvádí důsledek.'),
  mc('23', 'c5.3', `${ONDRA}Které tvrzení o výchozím textu je pravdivé?`,
    ['Je to báseň o drakovi.', 'Je to krátká próza vyprávěná ve 3. osobě.', 'Je to bajka s ponaučením.', 'Je to divadelní hra.'], 'B',
    'Próza, vypravěč ve 3. osobě (přihlásil se, vybral si).'),
  mc('24', 'c1.1', 'Ve které možnosti jsou všechna slova zapsána pravopisně správně?',
    ['pytel, kopyto, netopýr', 'pitel, kopito, netopír', 'pytel, kopito, netopýr', 'pitel, kopyto, netopír'], 'A',
    'Vše vyjmenovaná slova po p: <b>pytel, kopyto, netopýr</b>.'),
  multi('25', 'c2.7', `${vt('Výchozí text k úloze 25', 'Včera jsme byli s klukama na koupališti. Voda byla studená, ale stejně jsme se koupali. Pak sme si koupili velkou zmrzlinu a sedli si na starou deku. Domů jsme šli až večír.')}Vypiš z textu tři slova, která <b>nejsou spisovná</b>. Piš je ve tvaru, v jakém jsou v textu.`, ['klukama', 'sme', 'večír'], 3,
    '<b>klukama</b> → kluky, <b>sme</b> → jsme, <b>večír</b> → večer.'),
  yn('26', 'c6.1', `${MIKRO}Rozhodni o každém tvrzení, zda z textu jednoznačně vyplývá (ANO), nebo ne (NE).`, [
    ['Mikrovlnka ohřívá jídlo pomocí vln.', 'A', 'Přímo v textu.'],
    ['Nejrychleji se ohřeje suché jídlo.', 'N', 'Jídlo s hodně vodou.'],
    ['Alobal do mikrovlnky patří.', 'N', 'Nepatří.'],
    ['Mikrovlnka byla vynalezena náhodou.', 'A', 'Přímo v textu.'],
  ]),
  mc('27', 'c4.2', `${MIKRO}Které tvrzení o slovech tučně vyznačených v textu je pravdivé?`,
    ['Synonymem slova roztekla je rozpustila, antonymem slova ušetří je promrhá.', 'Synonymem slova roztekla je ztuhla, antonymem slova ušetří je promrhá.', 'Synonymem slova roztekla je rozpustila, antonymem slova ušetří je uspoří.', 'Synonymem slova roztekla je ztuhla, antonymem slova ušetří je uspoří.'], 'A',
    'Roztekla se = <b>rozpustila</b>; ušetří × <b>promrhá</b>.'),
  mc('28', 'c6.3', `${MIKRO}Co je hlavním cílem textu?`,
    ['vysvětlit, jak funguje mikrovlnná trouba a jak vznikla', 'prodat čtenáři mikrovlnnou troubu', 'pobavit čtenáře příběhem o čokoládě', 'varovat před radary'], 'A',
    'Text vysvětluje princip, rizika i vznik.'),
  mc('29', 'c2.2', 'Ve které větě je podstatné jméno <b>vlak</b> v 7. pádě?',
    ['Jeli jsme vlakem.', 'Bez vlaku se tam nedostaneš.', 'Čekali jsme na vlak.', 'Mluvili jsme o vlaku.'], 'A',
    'Kým, čím? <b>vlakem</b> – 7. pád.'),
  match('30', 'c5.2', 'Přiřaď k ukázkám (30.1–30.4) básnický prostředek, který obsahují (A–E). Žádnou možnost nepřiřazuj víckrát.', [
    ['Měsíc se usmíval na spící zem.', 'B', 'Měsíc se usmívá jako člověk = zosobnění.'],
    ['Běžel rychle jako vítr.', 'A', '<b>jako</b> vítr = přirovnání.'],
    ['Bílé peří padalo z nebe na střechy.', 'C', 'Sníh je nazván peřím (bez slova jako) = metafora.'],
    ['Hej, hej, hej, kdo to jde?', 'D', 'Opakování slova.'],
  ], ['přirovnání', 'zosobnění', 'metafora', 'opakování slova', 'rým']),
]);
