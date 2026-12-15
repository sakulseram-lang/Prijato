import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

const IY = ['i', 'y'];

export const M1A: CzLesson[] = [
  // ───────────────────────── 1.1 ─────────────────────────
  {
    id: '1.1', name: 'i/y v kořenech',
    steps: [
      step('Jak se rozhoduje', 'i, nebo y? Nejdřív se podívej, jaké písmeno stojí před ním', [
        p('V češtině se <b>i/í</b> a <b>y/ý</b> vyslovují stejně. Správné písmeno proto nepoznáš sluchem, ale podle pravidel. Vždycky začni jednou otázkou: <b>jaká souhláska stojí těsně před tím i/y?</b>'),
        box('Čtyři skupiny souhlásek', [
          '<b>b, l, m, p, s, v, z</b> (a f v cizích slovech) = <b>obojetné</b>. Může tam být i, nebo y. Rozhodují <b>vyjmenovaná slova</b> (viz další krok).',
          '<b>h, ch, k, r</b> = tvrdé. V českých slovech píšeme <b>y/ý</b>: hýbat, chyba, kyselý, ryba.',
          '<b>d, t, n</b> = podle výslovnosti. <b>dy, ty, ny</b> se čtou tvrdě (dýně, týden, nyní), <b>di, ti, ni</b> měkce (dítě, ticho, nic).',
          '<b>ž, š, č, ř, c, j</b> = měkké. Píšeme <b>i/í</b>: život, šije, čistý, řidič, cizí, jídlo.',
        ]),
        mem(L('1. Po <b>ž, š, č, ř, c, j</b> je vždy <b>i</b>. Výjimky jsou jen pár cizích slov: <b>cyklus, cyklista, cypřiš</b>.', '2. Po <b>h, ch, k, r</b> je v českých slovech <b>y</b>. V cizích slovech bývá i: kilo, kino, riziko, chirurg.', '3. Po <b>b, l, m, p, s, v, z</b> je <b>y jen ve vyjmenovaných slovech</b> a slovech od nich odvozených. Všude jinde je <b>i</b>.')),
        p('Nejvíc se chybuje u skupiny <b>b, l, m, p, s, v, z</b>. Proto se jí věnuje celá tahle lekce.'),
        p('<b>Příklad:</b> slovo <b>B_lina</b> je město v Čechách. Za <b>b</b> je i/y, ale slovo <b>Bílina</b> není vyjmenované ani od žádného vyjmenovaného nepochází (nemá nic společného se slovem být). Proto píšeme <b>i</b>. Totéž platí pro <b>bílý, bída, bitva, blízko</b>.'),
      ], [
        ex('doplň i/y', 'Doplň i nebo y: <i>b_t, z_ma, B_lina.</i>', [['Je to vyjmenované slovo, nebo slovo od něj odvozené?', L('být: ano, po b → <b>y</b>', 'zima: ne (zima není vyjmenované slovo) → <b>i</b>', 'Bílina: ne (je to jen město, které se tak jmenuje) → <b>i</b>')]], 'být, zima, Bílina'),
        ex('doplň i/y', 'Doplň i nebo y: <i>ž_vot, ch_ba, d_m.</i>', [['Podívej se na souhlásku před i/y.', L('ž je měkké → <b>i</b>: život', 'ch je tvrdé → <b>y</b>: chyba', 'd + dým se čte tvrdě → <b>ý</b>: dým')]], 'život, chyba, dým'),
      ]),
      step('Vyjmenovaná slova', 'Všechna vyjmenovaná slova (a ta nejčastější od nich odvozená)', [
        p('Vyjmenovaná slova se musíš naučit <b>zpaměti</b>. Odvozená slova (příbuzná) mají stejné písmeno jako slovo, od kterého jsou odvozena. Tady je kompletní seznam podle písmen:'),
        box('Po B', ['<b>být</b> (býval, přibývat, zbývat, nabýt, dobýt)', '<b>bydlet</b> (bydliště), <b>obyvatel</b>, <b>byt</b>', '<b>nábytek, dobytek, příbytek</b>', '<b>obyčej</b> (obyčejný), <b>byl</b>, <b>bylina</b>, <b>býlí</b>', '<b>kobyla, býk, babyka</b>', '<b>Přibyslav, Bydžov, Bystřice, Byzanc, Libye</b>', '<b>bystrý</b>, <b>bystřina</b>']),
        box('Po L', ['<b>slyšet</b> (slyšel, neslyšný, slyšitelný)', '<b>mlýn</b> (mlýnek, mlynář)', '<b>blýskat se</b> (blýskavice)', '<b>polykat, plynout</b> (plyn, plynulý), <b>plýtvat</b>', '<b>lýko</b> (lýkožrout), <b>lýtko</b>, <b>lysý</b>, <b>lyže</b> (lyžovat)', '<b>plyš, pelyněk, slynout</b> (slyne)']),
        box('Po M', ['<b>my</b>', '<b>mýt</b> (mýdlo), <b>myslit</b> (smysl, výmysl, úmysl, myšlenka)', '<b>mýlit se</b> (mylný, omyl)', '<b>hmyz</b> (hmyzí), <b>myš</b> (myška, myšák)', '<b>hlemýžď, smýkat, dmýchat, mýtit</b> (mýtina)']),
        box('Po P', ['<b>pyl</b> (opylovat), <b>pýcha</b> (pyšný), <b>pytel</b> (pytlík, pytlák)', '<b>pysk, pýr</b>', '<b>kopyto, klopýtat, třpytit se</b> (třpyt, třpytivý)', '<b>zpytovat</b> (svědomí), <b>slepýš, netopýr</b>', '<b>čepýřit se, pýřit se</b>']),
        box('Po S', ['<b>syn</b> (synek), <b>sýr</b> (sýrový, sýrárna)', '<b>sýpka, sýkora, sýček</b>', '<b>syčet, sysel, sytý</b> (nasytit)', '<b>sychravý, usychat</b>', '<b>syrový</b> (nesyrový), <b>sypat</b> (sypký), <b>Syrie</b>']),
        box('Po V', ['<b>vy</b> (jako zájmeno: vy dva)', '<b>vysoký</b> (výška, vyšší)', '<b>výt</b> (vyje, vytí), <b>výr, vydra, vyžle</b>', '<b>výskat</b> (výskot)', '<b>zvykat</b> (zvyk, zvyklý, obyčej), <b>žvýkat</b> (žvýkačka)', '<b>povyk, vyk</b> (vykat: říkat „vy“)']),
        box('Po Z', ['<b>brzy</b>', '<b>jazyk</b> (jazýček, jazykový)', '<b>nazývat</b> (název, vyzývat, ozývat se, přezývka)', '<b>Ruzyně</b>']),
        trap('Slovo musí být opravdu <b>odvozené</b> od vyjmenovaného. Slova, která jen <b>znějí podobně</b>, se píšou jinak: <b>bít</b> (bije) × <b>být</b>, <b>síra</b> × <b>sýr</b>, <b>píchat</b> × <b>pýcha</b>. Vždycky si ověř význam.'),
      ], [
        ex('odvozená slova', 'Doplň i/y: <i>pyt_lík, hm_zí, m_nář.</i>', [['Najdi vyjmenované slovo, od kterého je odvozeno.', L('pytlík ← pytel (po p) → <b>y</b>', 'hmyzí ← hmyz (po m) → <b>y</b>', 'mlynář ← mlýn (po l) → <b>y</b>')]], 'pytlík, hmyzí, mlynář'),
      ]),
      step('Slova, která se pletou', 'Podobná slova: jeden význam, dvě pravopisné podoby', [
        p('Cermat rád zkouší dvojice slov, která se <b>čtou stejně</b>, ale <b>píšou jinak</b>. Odlišíš je jen významem. Nauč se je jako dvojice:'),
        box('Dvojice, které se čtou stejně', [
          '<b>být</b> = existovat × <b>bít</b> = mlátit, <b>bitva</b>',
          '<b>bystrý</b> (chytrý) × <b>bistro</b> (malá restaurace, cizí slovo, píše se s <b>i</b>)',
          '<b>mlýn</b> (budova, kde se mele) × <b>mlít</b> (mlel, mele, <b>umlít</b> maso)',
          '<b>pýcha</b> (domýšlivost) × <b>píchat</b> (píchne)',
          '<b>sýr</b> (jídlo) × <b>síra</b> (chemický prvek)',
          '<b>sytý</b> (najedený) × <b>sít</b> (sít obilí), <b>síť</b>',
          '<b>výr</b> (pták) × <b>vír</b> (točivý pohyb vody)',
          '<b>obývací</b> pokoj: od <b>obývat</b>, to patří k <b>být</b> → y (obyvatel, obývací)',
          '<b>vítr</b> (i) × <b>výt</b> (vlk vyje): znějí stejně, jiný význam',
        ]),
        mem(L('1. Vždycky se ptej: <b>od jakého slova</b> to je odvozené?', '2. Ověř si význam. <b>Sýrový</b> salát je ze sýra, <b>sírový</b> zápach je ze síry.', '3. Cizí slova (bistro, minerál, primární, biologie) se řídí jinými pravidly než česká.')),
      ], [
        ex('dvojice slov', 'Doplň i/y: <i>s_rový salát</i> (se sýrem) a <i>s_rový zápach</i> (po zápalkách).', [['Od jakého slova je přídavné jméno odvozené?', L('Salát se sýrem → <b>sýrový</b> (od sýr, po s je y).', 'Zápach po zápalce → <b>sírový</b> (od síra, po s je i).')]], 'sýrový salát, sírový zápach'),
      ]),
      step('Předpona vy-/vý-', 'Předpona vy-/vý- a chyták visutý most', [
        p('Předpona <b>vy-</b> (a <b>vý-</b> u podstatných jmen) znamená pohyb <b>ven</b> nebo <b>dokončení děje</b>. Píše se <b>vždycky s y</b>, protože je to předpona.'),
        box('Předpona vy-/vý-', ['<b>vy</b>jít, <b>vy</b>dat, <b>vy</b>robit, <b>vy</b>lézt, <b>vy</b>práskat', '<b>vý</b>let, <b>vý</b>běr, <b>vý</b>hoda, <b>vý</b>sledek, <b>vý</b>nos', '<b>vy</b>sypat (vy + sypat), <b>vy</b>zvat (vy + zvat), <b>vy</b>sílat (vy + sílat)']),
        trap('<b>Visutý most</b> se píše s <b>i</b>. Je to od slovesa <b>viset</b> (visí, visel). Slovo „vysutý“ neexistuje. Do téže rodiny patří <b>visací zámek</b>, <b>vis</b> na hrazdě, <b>převis</b>. Chyba vzniká tím, že slovo „vypadá“ jako předpona vy-.'),
        sub('Pozor na slova na vy-, která předpona není'),
        p('Slova <b>vysoký, vydra, výr, výt, vyžle, výskat se</b> jsou vyjmenovaná slova. Začínají na vy-, ale není to předpona. Pro pravopis to nevadí, vždycky tam bude <b>y</b>. Nepleť si je ale se slovy, která mají <b>vi-</b>: <b>vítr, vidět, víra, vichřice, víko, vinout, vítěz</b>. Tam je <b>i/í</b>.'),
        mem(L('1. Předpona <b>vy-/vý-</b> = vždy <b>y</b> (vylezl, výlet).', '2. <b>viset</b> a všechno od něj = <b>i</b> (visutý most, visací zámek, visel).', '3. Slova na <b>vi-/ví-</b> (vítr, víra, vidět) jsou bez y.')),
      ], [
        ex('předpona', 'Doplň slovo: <i>Na stěně v_sel starý obraz.</i>', [['Od jakého slovesa je „visel“?', 'Od <b>viset</b>. To není vyjmenované slovo.'], ['Po v je tedy …', '<b>i</b> → visel']], 'visel'),
        ex('předpona', 'Doplň: <i>Přešli jsme v_sutý most přes údolí.</i>', [['Jde o předponu vy-?', 'Ne. Je to přídavné jméno od slovesa <b>viset</b>.'], ['Píšeme …', '<b>visutý</b> most']], 'visutý most'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky, které se v testech opakují', [
        p('Tohle jsou slova, na kterých se v testech Cermatu nejčastěji chybuje. Projdi si je pomalu a zkus si je říct nahlas.'),
        traps('Pozor, chyták (kořeny)', [
          ['sýrový × sírový', 'Sýrový je od <b>sýr</b> (y), sírový od <b>síra</b> (i). Obě slova v testech stála vedle sebe.'],
          ['visel, visutý most, visací zámek', 'Od <b>viset</b>, vždy s <b>i</b>. Tvar „vysel“ neexistuje.'],
          ['lýkožrout, lýtko', 'Od <b>lýko</b> a <b>lýtko</b>, po l je <b>ý</b>. Ne „líkožrout“.'],
          ['klopýtat, doklopýtat', 'Po p je <b>ý</b> (klopýtat patří mezi vyjmenovaná). Správně: <b>doklopýtal</b> zraněný kůň.'],
          ['netopýr, slepýš, kopyto, třpytit se', 'Čtyři vyjmenovaná slova po p, která děti zapomínají. Správně <b>třpytivý</b>, ne „třpitivý“.'],
          ['bystrý × bistro', '<b>Bystrý</b> (y) je od vyjmenovaného <b>bystrý</b>. <b>Bistro</b> je cizí slovo bez vztahu k němu, píše se s <b>i</b>.'],
          ['mlýn × mlít', 'Budova je <b>mlýn</b> (ý). Sloveso je <b>mlít</b> (mlel, umlít maso), píše se s <b>í</b>.'],
          ['viník', 'Od slova <b>vina</b>, tedy s <b>i</b>: viník, vinný. Ne „vyník“.'],
          ['obyčejný, zvyk', 'Obojí je odvozeno od vyjmenovaných (<b>obyčej, zvykat</b>), píšeme <b>y</b>.'],
          ['zbytek, zbytečný', 'Od <b>zbýt</b> (příbuzné s být), píšeme <b>y</b>. Ne „zbitek“, ten patří k bít.'],
          ['nábytek, dobytek, příbytek', 'Všechny tři jsou od <b>být</b> (y).'],
          ['mistryně, rytmus, krystal × primární', 'Po <b>r</b> je v prvních třech <b>y</b>, ale <b>primární</b> (od latinského primus) má <b>i</b>. Cizí slova se musí naučit jednotlivě. Správně: <b>primární</b>, ne „prymární“.'],
        ]),
        p('Trik na všechna tahle slova: u každého si řekni <b>příbuzné slovo</b> (ke slovu <i>visel</i> řekni <i>viset</i>, ke slovu <i>sýrový</i> řekni <i>sýr</i>) a podívej se, jestli je v seznamu vyjmenovaných.'),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Na prknech visel starý visací zámek.', 'Ten bystrý chlapec se v bistru nenudil.', 'Nemohl se dívat na ten třpitivý sníh.', 'Na větvi seděla sýkora a zpívala.'], 'Nemohl se dívat na ten třpitivý sníh.', L('Sloveso <b>třpytit se</b> je vyjmenované po p.', 'Správně: <b>třpytivý</b>. Ostatní věty jsou správně.')),
      mc('Doplň: B_lina je město na severu Čech.', IY, 'i', L('Bílina je jen název města, není to slovo od vyjmenovaného slova.', 'Po b tu proto píšeme <b>i</b>.')),
      mc('Nabídl nám ____ sendvič.', ['sýrový', 'sírový'], 'sýrový', L('Je to od slova <b>sýr</b>.', 'Po s je ve vyjmenovaném slově <b>sýr</b> y: sýrový.')),
      mc('Z masa chceme udělat sekanou, proto ho necháme ____.', ['umlít', 'umlýt'], 'umlít', L('Sloveso <b>mlít</b> (mele, mlel) se píše s <b>í</b>.', 'Vyjmenované je jen <b>mlýn</b>.')),
      mc('Ve které řadě jsou všechna slova napsána správně?', ['kopyto, slepýš, netopýr', 'kopito, slepýš, netopýr', 'kopyto, slepíš, netopýr', 'kopyto, slepýš, netopír'], 'kopyto, slepýš, netopýr', L('Všechna tři jsou vyjmenovaná slova po p.', 'Píšeme <b>y/ý</b>.')),
      mc('Přešli jsme v_sutý most přes údolí.', IY, 'i', L('Visutý je od slovesa <b>viset</b>.', 'Viset není vyjmenované slovo, proto <b>i</b>: visutý most.')),
      mc('Zraněný kůň konečně ____ do cíle.', ['doklopýtal', 'doklopítal'], 'doklopýtal', L('Klopýtat je vyjmenované po p.', 'Píšeme <b>ý</b>: doklopýtal.')),
      mc('Které slovo se píše s <b>i</b>?', ['bistro', 'bystrý', 'bydlet', 'obyčej'], 'bistro', L('Bistro je cizí slovo, které nepatří k vyjmenovaným slovům.', 'Ostatní tři jsou vyjmenovaná nebo od nich odvozená.')),
    ],
    cards: [
      card('Po kterých souhláskách je i/y obojetné?', 'b, l, m, p, s, v, z', 'Jen u nich rozhodují vyjmenovaná slova. Po ostatních souhláskách platí pravidla tvrdé/měkké.'),
      card('Co se píše po ž, š, č, ř, c, j?', 'Vždy i/í', 'život, šije, čistý, řidič, cizí, jídlo. Výjimky: cyklus, cyklista, cypřiš.'),
      card('Co se píše po h, ch, k, r (v českých slovech)?', 'y/ý', 'hýbat, chyba, kyselý, ryba. V cizích slovech je i: kino, riziko.'),
      card('Vyjmenovaná slova po B', 'být, bydlet, obyvatel, byt, nábytek, dobytek, příbytek, obyčej, byl, bylina, býlí, kobyla, býk, babyka, Přibyslav, Bydžov, Bystřice, Byzanc, Libye, bystrý, bystřina', 'Slova příbuzná mají také y: zbýt, zbytek, zbytečný.'),
      card('Vyjmenovaná slova po L', 'slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, lýko, lýtko, lysý, lyže, plyš, pelyněk, slynout', 'lýkožrout (od lýko), mlynář (od mlýn).'),
      card('Vyjmenovaná slova po M', 'my, mýt, myslit, mýlit se, hmyz, myš, hlemýžď, smýkat, dmýchat, mýtit', 'smysl, výmysl, mylný, hmyzí.'),
      card('Vyjmenovaná slova po P', 'pyl, pýcha, pytel, pysk, pýr, kopyto, klopýtat, třpytit se, zpytovat, slepýš, netopýr, čepýřit se', 'pytlík, pyšný, doklopýtal, třpytivý.'),
      card('Vyjmenovaná slova po S', 'syn, sýr, sýpka, sýkora, sýček, syčet, sysel, sytý, sychravý, usychat, syrový, sypat, Syrie', 'sýrový, nasytit, sypký.'),
      card('Vyjmenovaná slova po V', 'vy, vysoký, výt, výr, vydra, vyžle, výskat, zvykat, žvýkat, povyk, vyk', 'zvyk, zvyklý, obyčej patří k zvykat.'),
      card('Vyjmenovaná slova po Z', 'brzy, jazyk, nazývat, Ruzyně', 'nazývat → vyzývat, ozývat se, přezývka.'),
      card('Visutý most, visací zámek. Jak se píší a proč?', 'Visutý, visací: s i', 'Je to od slovesa viset (visí, visel). Slovo „vysutý“ neexistuje.'),
      card('Bystrý, nebo bistro? Kdy y a kdy i?', 'bystrý (y) × bistro (i)', 'Bystrý je vyjmenované. Bistro je cizí slovo, které k němu nepatří.'),
      card('Mlýn, nebo mlít? Jak se píšou?', 'mlýn (ý) × mlít (í)', 'Vyjmenovaný je jen mlýn. Sloveso mlít (mele, mlel): umlít maso.'),
      card('Sýrový, nebo sírový?', 'sýrový od sýr (y), sírový od síra (i)', 'Obě slova stála v testu Cermatu vedle sebe.'),
      card('Jak se píše předpona vy-/vý-?', 'Vždy s y', 'vylézt, výlet. Slova na vi-/ ví- (vítr, víra) předpona vy- nejsou.'),
    ],
  },

  // ───────────────────────── 1.2 ─────────────────────────
  {
    id: '1.2', name: 'i/y v koncovkách',
    steps: [
      step('Tvrdá a měkká', 'Koncovky: nejdřív poznej, jestli je slovo tvrdé, nebo měkké', [
        p('Koncovky slov se nepíšou podle slyšení, ale podle <b>vzoru</b> a <b>pádu</b>. U většiny slov stačí jedno pravidlo: <b>poznej, jestli je souhláska před koncovkou tvrdá, nebo měkká</b>.'),
        box('Souhlásky', ['<b>tvrdé:</b> h, ch, k, r, d, t, n → po nich <b>y/ý</b>', '<b>měkké:</b> ž, š, č, ř, c, j, ď, ť, ň → po nich <b>i/í</b>', '<b>obojetné:</b> b, f, l, m, p, s, v, z → nejdřív zjisti <b>vzor</b> slova']),
        mem(L('1. Tvrdá souhláska → <b>y</b>: hrady, ženy, mladý.', '2. Měkká souhláska → <b>i</b>: muži, růži, jarní.', '3. U obojetných souhlásek urči vzor (hrad, žena, stroj …) a koncovku si dosaď podle něj.')),
        p('Nejjednodušší trik: <b>dosaď slovo se stejným vzorem</b>, které znáš. Např. <i>skoby</i> dosadíš podle <i>hrady</i> (hrad → hrady, tvrdé), <i>vrby</i> podle <i>ženy</i> (žena → ženy).'),
      ], [
        ex('doplň tvar', 'Vidím dva <i>____</i>. (hrad)', [['Jaká souhláska je před koncovkou?', '<b>d</b> je tvrdá.'], ['Tvrdá souhláska → y.', 'hrady']], 'hrady'),
        ex('doplň tvar', 'Vidím dva <i>____</i>. (muž)', [['Jaká souhláska je před koncovkou?', '<b>ž</b> je měkká.'], ['Měkká souhláska → i.', 'muži']], 'muži'),
      ]),
      step('Podstatná jména', 'Koncovky podstatných jmen (y/i)', [
        p('Při psaní koncovky podstatného jména potřebuješ znát <b>rod, číslo a pád</b>. Tohle jsou nejčastější koncovky s y/i:'),
        box('Mužský rod', [
          '<b>hrad</b> (neživotné): hrady (1., 4., 5. pád mn. č.), s hrady (7. pád mn. č.)',
          '<b>pán</b> (životné): páni (1. pád mn. č.), pány (4. pád), s pány (7. pád)',
          '<b>muž</b> (životné): muži (1. pád), muže (4. pád), s muži (7. pád)',
          '<b>stroj</b> (neživotné): stroje (1., 4. pád), se stroji (7. pád)',
          '<b>chlapec, kluk:</b> chlapci, kluci (tvrdé k → c: kluci), s kluky',
        ]),
        box('Ženský rod', ['<b>žena:</b> ženy (1. pád mn.), o ženě (6. pád jedn.)', '<b>růže:</b> růže (1. pád), v růži (6. pád jedn.)', '<b>píseň:</b> písně (1. pád mn.), o písni (6. pád jedn.)', '<b>kost:</b> kosti (1. pád mn.), kostmi']),
        box('Střední rod', ['<b>město:</b> města, ve městě', '<b>moře:</b> moře, v moři', '<b>kuře:</b> kuřata, v kuřeti']),
        trap('<b>Zrádné jsou tvary 7. pádu množného čísla.</b> U mužského a středního rodu je koncovka <b>-y</b> (<b>s pány, s hrady, s městy</b>), u ženského rodu <b>-ami</b> (se ženami). Správně je tedy <b>před zrádnými jezy</b>, ne „jezi“. Slovo <i>jez</i> je mužského rodu neživotné.'),
      ], [
        ex('koncovka', 'Doplň koncovku: <i>Šel jsem s kamarád_ a s kolegy.</i>', [['Urči pád a číslo.', 'S kým? → 7. pád množného čísla, mužský rod.'], ['Souhláska před koncovkou je <b>d</b>, tvrdá.', 'U mužského rodu je v 7. pádě množného čísla koncovka <b>-y</b> → kamarády.']], 'kamarády'),
      ]),
      step('Přídavná jména', 'Tvrdá a měkká přídavná jména', [
        p('<b>Tvrdá</b> přídavná jména končí na <b>-ý</b> (mladý, nový, dobrý), <b>měkká</b> na <b>-í</b> (jarní, cizí, lesní). Při skloňování se řídí vzory <b>mladý</b> a <b>jarní</b>.'),
        box('Skloňování', [
          '<b>mladý:</b> mladý, mladého, mladému, mladém, mladým (sg.)',
          '<b>mladý:</b> mladé, mladých, mladým, mladých, mladými (pl.)',
          '<b>jarní:</b> jarní, jarního, jarnímu, jarním, jarním (sg.)',
          '<b>jarní:</b> jarní, jarních, jarním, jarních, jarními (pl.)',
        ]),
        mem(L('1. V <b>1. pádě množného čísla mužského rodu životného</b> je koncovka <b>-í</b>: dobrý kluk → <b>dobří</b> kluci, mladý muž → <b>mladí</b> muži.', '2. Ostatní tvary tvrdých přídavných jmen: <b>-é</b> (ženský rod, neživotné): dobré ženy, dobré hrady.', '3. Měkká přídavná jména mají vždy <b>-í</b>: jarní muži, jarní ženy.')),
        trap('<b>Starostlivým rodičům</b> × „starostlivými rodičům“. Přídavné jméno se shoduje se jménem v pádě, ve 3. pádě množném je <b>-ým</b> (komu? starostlivým rodičům). Ve 7. pádě je <b>-ými</b> (s kým? se starostlivými rodiči). Také platí: před vychytralými zloději (7. pád, tvrdé přídavné jméno, ne „vychytralími“).'),
      ], [
        ex('shoda', 'Doplň: <i>Pozdravil jsem manželovy bývalé kolegy, oni byli moc mil_.</i>', [['Čeho se slovo týká?', 'Kolegů, tedy <b>mužského rodu životného v množném čísle</b>.'], ['V 1. pádě množného čísla mužského rodu životného je koncovka <b>-í</b>.', 'milí']], 'milí'),
      ]),
      step('Přivlastňovací jména', 'Přivlastňovací přídavná jména: Petrův, matčin', [
        p('Říkají, <b>čí</b> něco je. Tvoří se od jmen osob a zvířat. Rozlišují se podle rodu: <b>-ův, -ova, -ovo</b> (od mužského jména) a <b>-in, -ina, -ino</b> (od ženského).'),
        box('Tvoření', ['otec → <b>otcův</b> klíč, <b>otcova</b> kniha, <b>otcovo</b> kolo', 'matka → <b>matčin</b> klíč, <b>matčina</b> kniha, <b>matčino</b> kolo', 'sestra → <b>sestřin</b>, bratr → <b>bratrův</b>, Eva → <b>Evin</b>, Tomáš → <b>Tomášův</b>']),
        box('Množné číslo (chytáky)', ['<b>Petrovi</b> kamarádi (1. pád, mužský rod životný)', '<b>Petrovy</b> kamarády (4. pád: vidím koho? Petrovy kamarády)', '<b>Petrovy</b> sestry, <b>Petrovy</b> domy (1. a 4. pád, ženský rod a mužský rod neživotný)', '<b>Petrova</b> okna (střední rod množné číslo)']),
        trap('<b>Petrovi spolužáci</b> přišli (kdo? 1. pád), ale <b>porazil Petrovy spolužáky</b> (koho? 4. pád). Název ulice je <b>Smetanova ulice</b>, takže „v ulici“ je <b>ve Smetanově ulici</b> (6. pád). Tvar „ve Smetanovi ulici“ je chyba.'),
        trap('Koncovka <b>-ův</b> se píše s <b>ů</b>: <b>otcův, bratrův</b>, ne „otcuv“.'),
      ], [
        ex('přivlastňovací', 'Vyber správně: <i>Porazil všechny (Petrovi / Petrovy) spolužáky.</i>', [['Urči pád.', 'Kdo? koho? → <b>koho</b> porazil, tedy 4. pád.'], ['V 4. pádě množného čísla je u mužského rodu životného koncovka <b>-y</b>.', 'Petrovy']], 'Petrovy'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: koncovky', [
        traps('Pozor, chyták (koncovky)', [
          ['před zrádnými jezy', 'Slovo <b>jez</b> je mužského rodu neživotné, 7. pád množného čísla má <b>-y</b>.'],
          ['svým starostlivým rodičům', '3. pád množného čísla: <b>-ým</b> (starostlivým). Nepleť si s -ími.'],
          ['před vychytralými zloději', 'Tvrdé přídavné jméno <b>vychytralý</b> má v 7. pádě množného čísla <b>-ými</b>. Tvar „vychytralími“ je chyba.'],
          ['Smetanovi ulice × Smetanově ulici', 'Správně: <b>ve Smetanově ulici</b> (od Smetanova ulice).'],
          ['Petrovi spolužáci × Petrovy spolužáky', 'Mužský rod životný: 1. pád -i, 4. pád -y.'],
          ['Tomášovi rodiče', '1. pád množného čísla od <b>Tomášův</b>: Tomášovi rodiče (mužský rod životný).'],
          ['tatínkovi vzdálení příbuzní', '1. pád množného čísla, mužský rod životný: <b>-i</b> a <b>-í</b>.'],
          ['demonstranti, kteří požadovali', 'Životné podstatné jméno <b>demonstranti</b> má shodu <b>-i</b>: <b>kteří požadovali</b>.'],
          ['dobří kluci, dobré holky, dobré domy', 'Přídavné jméno má <b>-í</b> jen u mužského rodu životného (kluci, muži, lidé).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Svým starostlivým rodičům jsem musel slíbit, že budu doma.', 'Nově zavedený systém chrání zákazníky před vychytralími zloději.', 'Novinářům sdělíme informace po skončení přelíčení.', 'Tomášovi rodiče se do bytu nastěhovali loni.'], 'Nově zavedený systém chrání zákazníky před vychytralími zloději.', L('Správně <b>před vychytralými zloději</b>.', 'Tvrdé přídavné jméno má v 7. pádě množného čísla <b>-ými</b>.')),
      mc('Poznej správný tvar: Porazili jsme všechny ____ spolužáky.', ['Petrovy', 'Petrovi'], 'Petrovy', L('Kdo? koho? → 4. pád (koho porazili).', 'U mužského rodu životného je ve 4. pádě množného čísla <b>-y</b>: Petrovy spolužáky.')),
      mc('Věnoval to svým ____ rodičům. (starostlivý)', ['starostlivým', 'starostlivými'], 'starostlivým', L('Komu? → 3. pád množného čísla.', 'Koncovka je <b>-ým</b>: svým starostlivým rodičům.')),
      mc('Dobrý hráč, dobří ____ .', ['hráči', 'hráče', 'hráčy'], 'hráči', L('Mužský rod životný, 1. pád množného čísla.', 'Po měkké hlásce č je koncovka <b>-i</b>.')),
      mc('Ve ____ ulici bydlíme. (Smetanova)', ['Smetanově', 'Smetanovi'], 'Smetanově', L('V + 6. pád.', 'Od přídavného jména <b>Smetanova</b> (ulice): ve Smetanově ulici.')),
      mc('Doplň: To je ____ šála.', ['matčina', 'matčin', 'matčino'], 'matčina', L('Šála je ženský rod.', 'Ženský rod má koncovku <b>-ina</b>.')),
      mc('Vidím dva ____ . (hrad, stroj, muž)', ['hrady, stroje, muže', 'hradi, stroji, muži', 'hrady, stroji, muže'], 'hrady, stroje, muže', L('Mužský rod neživotný: hrad → hrady, stroj → stroje.', 'Mužský rod životný: muž → muže (4. pád).')),
      mc('Vzal jsem ____ klíč.', ['otcův', 'otcuv', 'otcúv'], 'otcův', L('Koncovka <b>-ův</b> se píše s <b>ů</b>.', 'Správně: otcův.')),
    ],
    cards: [
      card('Po jaké souhlásce je v koncovce y?', 'Po tvrdé: h, ch, k, r, d, t, n', 'hrady, ženy, mladý.'),
      card('Po jaké souhlásce je v koncovce i?', 'Po měkké: ž, š, č, ř, c, j, ď, ť, ň', 'muži, růži, jarní.'),
      card('Dobrý kluk – množné číslo', 'dobří kluci', 'U mužského rodu životného v 1. pádě mn. č. je -í.'),
      card('Dobré hrady, dobré ženy – proč -é?', 'Neživotné a ženský rod mají -é', 'Jen mužský rod životný má -í: dobří kluci.'),
      card('Svým starostlivým rodičům. Která koncovka?', '-ým (3. pád mn. č.)', 'S kým? se starostlivými rodiči (7. pád: -ými).'),
      card('Před vychytralými zloději. Jaká koncovka?', '-ými, nikdy „-ími“', '7. pád množného čísla tvrdého přídavného jména.'),
      card('7. pád množného čísla mužského a středního rodu končí na …', '-y (s hrady, s městy)', 'Ženský rod: -ami (se ženami).'),
      card('Přivlastňovací přídavné jméno od otec a matka', 'otcův, matčin', 'Ženský rod: matčina; střední: matčino.'),
      card('Petrovi, nebo Petrovy: „Vidím Petrovy spolužáky“?', 'Petrovy', 'Je to 4. pád (koho?).'),
      card('Ulice se jmenuje po Smetanovi. Jak řeknu „v ulici“?', 've Smetanově ulici', 'Smetanova ulice → ve Smetanově ulici (ne „Smetanovi“).'),
      card('Jak se píše koncovka -ův?', 's ů: otcův, bratrův', 'Nepíše se „otcuv“.'),
    ],
  },

  // ───────────────────────── 1.3 ─────────────────────────
  {
    id: '1.3', name: 'Shoda přísudku s podmětem',
    steps: [
      step('Jak shoda funguje', 'Přísudek se řídí podmětem', [
        p('V minulém čase a v trpném rodě se přísudek <b>shoduje s podmětem v rodě a čísle</b>. Chyby vznikají tím, že děti slyší jen „i“ nebo „y“, a ne rod podmětu. Postup má vždy tři kroky:'),
        box('Tři kroky', ['<b>1.</b> Najdi <b>podmět</b> (kdo? co?).', '<b>2.</b> Urči jeho <b>rod</b> a <b>číslo</b>.', '<b>3.</b> Podle toho doplň koncovku přísudku.']),
        box('Koncovky příčestí (přišel, šel, ležel …)', [
          '<b>mužský rod životný:</b> jednotné -l (kluk přišel), množné <b>-li</b> (kluci přišli)',
          '<b>mužský rod neživotný:</b> jednotné -l (dům stál), množné <b>-ly</b> (domy stály)',
          '<b>ženský rod:</b> jednotné -la (sestra přišla), množné <b>-ly</b> (sestry přišly)',
          '<b>střední rod:</b> jednotné -lo (okno stálo), množné <b>-la</b> (okna stála)',
        ]),
        mem(L('1. <b>-li</b> píšeme jen u <b>mužského životného</b> v množném čísle: kluci, muži, učitelé, psi, studenti.', '2. Ostatní podměty v množném čísle mají <b>-ly</b> (ženský, mužský neživotný) nebo <b>-la</b> (střední).', '3. Podstatná jména <b>děti, lidé</b>: děti přišly (ženský rod), lidé přišli (mužský životný).')),
      ], [
        ex('shoda', 'Doplň: <i>Tři sestry šl_ na výlet.</i>', [['Podmět je „sestry“.', 'Ženský rod, množné číslo.'], ['Ženský rod množné číslo → -ly.', 'šly']], 'šly'),
        ex('shoda', 'Doplň: <i>Obě okna zůstal_ otevřená.</i>', [['Podmět je „okna“.', 'Střední rod, množné číslo.'], ['Střední rod množné číslo → <b>-a</b>.', 'zůstala']], 'zůstala'),
      ]),
      step('Víc podmětů', 'Dva nebo více podmětů: kdo „vyhraje“?', [
        p('Když je podmětů víc (<b>a</b>, <b>i</b>, <b>ani</b>), přísudek se řídí podle <b>rodu</b> všech podmětů dohromady. Platí pořadí důležitosti: <b>mužský rod životný</b> je nejsilnější.'),
        box('Pravidla pro víc podmětů', [
          '<b>Aspoň jeden podmět je mužský životný</b> → <b>-li</b>: Matka a otec přišli. Dívky a chlapci odešli.',
          '<b>Všechny podměty jsou ženského rodu</b> → <b>-ly</b>: Zapomnětlivost a roztržitost nám způsobily potíže.',
          '<b>Všechny podměty jsou neživotné</b> (i různého rodu) → <b>-ly</b>: Kniha a sešit ležely na stole.',
          '<b>Střední + střední</b> → <b>-a</b>: Auto a kolo stála před domem.',
        ]),
        trap('<b>Zapomnětlivost a roztržitost našeho dědy způsobily nejedno překvapení.</b> Obě podstatná jména jsou ženského rodu, proto <b>způsobily</b>. Slovo <i>děd</i> je jen přívlastek, který podmět nemění. Pozor také na pravopis: <b>zapomnětlivost</b> se píše s <b>mně</b>.'),
        trap('<b>Obě</b> hlavní role ztvárnily známé herečky: <b>obě</b> je ženský rod, proto <b>ztvárnily</b>. A <b>oba předsedové</b> stvrdili (mužský životný). V 2. a 6. pádě mají oba/obě stejný tvar <b>obou</b>: po obou stranách ulice (ženský rod, ale <i>obou</i>).'),
      ], [
        ex('víc podmětů', 'Doplň: <i>Máma a táta už odešl_.</i>', [['Kolik je podmětů a jakého jsou rodu?', 'Dva: máma (ženský) a táta (<b>mužský životný</b>).'], ['Jeden z nich je mužský životný → <b>-li</b>.', 'odešli']], 'odešli'),
        ex('víc podmětů', 'Doplň: <i>Kniha a sešit ležel_ na stole.</i>', [['Oba podměty jsou neživotné.', 'Kniha (ženský rod), sešit (mužský neživotný).'], ['Neživotné → <b>-ly</b>.', 'ležely']], 'ležely'),
      ]),
      step('Zvláštní podměty', 'Podměty, na kterých se chybuje', [
        p('Některé podměty vypadají jinak, než jsou. Tady jsou ty, které se v testech objevují:'),
        box('Zvláštní podměty', [
          '<b>děti, lidé, přátelé:</b> děti přišly (ženský rod) × lidé přišli, přátelé přišli (mužský životný)',
          '<b>děvčata, kuřata, auta:</b> střední rod množné → děvčata přišla',
          '<b>Čísla:</b> Pět žen přišlo (podmět je „pět“, střední rod). Dva muži přišli. Dvě ženy přišly.',
          '<b>několik, mnoho, málo, spousta:</b> Několik žáků přišlo. Mnoho lidí přišlo. Spousta aut stála.',
          '<b>většina, polovina, část:</b> Většina lidí přišla (podmět je jednotné číslo ženského rodu).',
          '<b>Kdo, nikdo, někdo, každý:</b> vždycky jednotné číslo mužského rodu: Kdo přišel? Nikdo nepřišel.',
          '<b>Dveře, housle, nůžky:</b> ženský rod množné: Dveře se zavřely.',
        ]),
        trap('<b>Několik lidí přišlo</b>, ne „přišli“. Po číslovkách 5 a výš a po slovech několik, mnoho, málo má přísudek <b>-lo</b> (střední rod jednotné číslo). Jen u číslovek 2, 3, 4 se přísudek shoduje se jménem: <b>dva muži přišli, tři ženy přišly</b>.'),
        trap('<b>Obě ženy zavřely okno</b>, ale <b>obou rukou</b>. Slovo <i>oba</i> je mužské a střední, <i>obě</i> ženské. V 2., 3., 6. a 7. pádě jsou ale tvary <b>obou, oběma</b> pro všechny rody.'),
      ], [
        ex('zvláštní podmět', 'Doplň: <i>Několik lidí přišl_ včas.</i>', [['Podmět je „několik“ (střední rod jednotné číslo).', 'Přísudek má koncovku -lo.'], ['', 'přišlo']], 'přišlo'),
      ]),
      step('Trpný rod', 'Shoda u trpného rodu a jmenného přísudku', [
        p('Shoda platí i u <b>trpného rodu</b> (byl zatčen, byla zatčena) a u <b>jmenného přísudku</b> (byli jsme unavení). Pořád platí stejný postup: najdi podmět, urči rod a číslo.'),
        box('Příklady', [
          '<b>Pachatel byl zatčen.</b> Pachatelé <b>byli zatčeni</b>. Pachatelky <b>byly zatčeny</b>. Pachatelská skupina <b>byla zatčena</b>.',
          '<b>Okna byla</b> otevřená. <b>Dveře byly</b> otevřené.',
          'Žáci jsou <b>unavení</b>. Žákyně jsou <b>unavené</b>. Děti jsou <b>unavené</b> (ženský rod!).',
          'Stoupenci diktátora <b>byli zatčeni</b> (<b>stoupenci</b> je mužský životný).',
        ]),
        trap('Podmět <b>my</b>, <b>vy</b> se řídí tím, kdo mluví. <b>Dívky: my jsme přišly.</b> <b>Kluci: my jsme přišli.</b> Smíšená skupina: <b>my jsme přišli</b> (mužský rod životný).'),
      ], [
        ex('trpný rod', 'Doplň: <i>Stoupenci diktátora byl_ zatčen_.</i>', [['Podmět je „stoupenci“.', 'Mužský rod životný, množné číslo.'], ['Dvakrát <b>-i</b>.', 'byli zatčeni']], 'byli zatčeni'),
      ]),
      step('Chytáky z Cermatu', 'Chytáky z testů: shoda', [
        traps('Pozor, chyták (shoda)', [
          ['Zapomnětlivost a roztržitost nám způsobily', 'Dva ženské podměty → <b>-ly</b>. Slovo <i>děd</i> ve větě je jen přívlastek.'],
          ['obě herečky ztvárnily, oba předsedové stvrdili', '<b>Obě</b> = ženský rod → -ly. <b>Oba</b> = mužský rod → -li.'],
          ['po obou stranách ulice', 'Po <i>obou</i> je v 2. a 6. pádě stejný tvar pro všechny rody. Ženský rod nemá „oboch“.'],
          ['Podplacení vyšetřovatelé záměrně zatajili', 'Mužský životný → <b>-li</b> (zatajili) a <b>podplacení</b>.'],
          ['demonstranti, kteří požadovali', 'Mužský životný → <b>kteří</b> a <b>-li</b>.'],
          ['Rozzuření sloni porazili kůly', 'Sloni jsou mužský životný → rozzuření, porazili.'],
          ['Ulice byly plné lidí', 'Ulice je ženský rod → <b>-ly</b>. Slovo „lidí“ je jen doplněk.'],
          ['Několik lidí přišlo', 'Po „několik“ je přísudek ve střední rod jednotného čísla.'],
          ['Děti přišly × lidé přišli', '<b>Děti</b> je ženský rod, <b>lidé</b> mužský životný.'],
          ['Policisté našli, matky našly', 'Mužský životný -li, ženský -ly.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Obě herečky ztvárnily své role výborně.', 'Oba předsedové stvrdili dohodu podpisem.', 'Několik lidí přišli včas.', 'Zapomnětlivost a roztržitost nám způsobily mnoho starostí.'], 'Několik lidí přišli včas.', L('Po slově <b>několik</b> je přísudek střední rod jednotné číslo.', 'Správně: <b>Několik lidí přišlo</b> včas.')),
      mc('Doplň: Tři sestry ____ na výlet.', ['šly', 'šli'], 'šly', L('Podmět <b>sestry</b> je ženského rodu.', 'Množné číslo ženského rodu → <b>-ly</b>.')),
      mc('Doplň: Máma a táta už ____ .', ['odešli', 'odešly'], 'odešli', L('Jeden z podmětů je mužský životný.', 'Platí <b>-li</b>.')),
      mc('Doplň: Kniha a sešit ____ na stole.', ['ležely', 'leželi'], 'ležely', L('Oba podměty jsou neživotné.', 'Neživotné podměty → <b>-ly</b>.')),
      mc('Doplň: Děti ____ domů pozdě.', ['přišly', 'přišli', 'přišla'], 'přišly', L('<b>Děti</b> je ženský rod množné číslo.', 'Správně <b>přišly</b>.')),
      mc('Doplň: Ulice ____ plné lidí.', ['byly', 'byli'], 'byly', L('Podmět <b>ulice</b> je ženský rod množné číslo.', 'Správně <b>byly</b>.')),
      mc('Doplň: Po ____ stranách silnice rostly stromy.', ['obou', 'oboch', 'oba'], 'obou', L('V 6. pádě množného čísla má <b>oba/obě</b> tvar <b>obou</b>.', 'Platí pro všechny rody.')),
      mc('Doplň i/y: Stoupenci diktátora byli zatčen_.', IY, 'i', L('Podmět <b>stoupenci</b> je mužský rod životný.', 'Přísudek má tvar <b>byli zatčeni</b>.')),
    ],
    cards: [
      card('Koncovka příčestí: kluci, muži', '-li (přišli)', 'Jen mužský rod životný v množném čísle.'),
      card('Koncovka příčestí: sestry, ženy, ulice', '-ly (přišly)', 'Ženský rod množné číslo.'),
      card('Koncovka příčestí: domy, hrady, stroje', '-ly (stály)', 'Mužský rod neživotný množné číslo.'),
      card('Koncovka příčestí: okna, děvčata', '-la (přišla)', 'Střední rod množné číslo.'),
      card('Máma a táta … (přišel)', 'přišli', 'Aspoň jeden mužský životný → -li.'),
      card('Kniha a sešit … (ležel)', 'ležely', 'Neživotné podměty → -ly.'),
      card('Děti přišly, lidé přišli. Proč?', 'děti = ženský rod, lidé = mužský životný', 'Pozor: děti přišly, ne přišli.'),
      card('Několik lidí …, pět žen … (přišel)', 'přišlo', 'Po několik, mnoho, pět a víc je přísudek ve středním rodě jednotného čísla.'),
      card('Dva muži, tři ženy … (přišel)', 'dva muži přišli, tři ženy přišly', 'Po 2, 3, 4 se přísudek shoduje se jménem.'),
      card('Oba, nebo obě? Obě herečky ztvárnily', 'obě = ženský rod, ztvárnily', 'Oba (m., stř.), obě (ž.). V 2., 6. pádě obou pro všechny rody.'),
    ],
  },
];
