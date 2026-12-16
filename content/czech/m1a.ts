import { box, mem, p, sub, trap, traps, type CzLesson } from './types';
import { card, ex, L, mc, step } from './build';

const IY = ['i', 'y'];

export const M1A: CzLesson[] = [
  // ───────────────────────── 1.1 ─────────────────────────
  {
    id: '1.1', name: 'i/y v kořenech',
    steps: [
      step('Jak se rozhoduje', 'i, nebo y? Nejdřív se podívej, jaká souhláska stojí před ním', [
        p('V češtině se <b>i/í</b> a <b>y/ý</b> vyslovují stejně. Správné písmeno proto nepoznáš sluchem, ale podle pravidel. Vždycky začni jednou otázkou: <b>jaká souhláska stojí těsně před tím i/y?</b>'),
        box('Čtyři skupiny souhlásek', [
          '<b>h, ch, k, r, d, t, n</b> = <b>tvrdé</b>. Píšeme <b>y/ý</b>: hýbat, chyba, kyselý, ryba, dým, týden, nyní.',
          '<b>ž, š, č, ř, c, j, ď, ť, ň</b> = <b>měkké</b>. Píšeme <b>i/í</b>: život, šije, čistý, řidič, cizí, jídlo.',
          '<b>b, f, l, m, p, s, v, z</b> = <b>obojetné</b>. Může tam být i, nebo y. Rozhodují <b>vyjmenovaná slova</b> (další krok).',
          'U <b>d, t, n</b> rozhoduje výslovnost: <b>dy, ty, ny</b> čteme tvrdě (dýně, týden, nyní), <b>di, ti, ni</b> měkce (dítě, ticho, nic).',
        ]),
        mem(L('1. Po <b>tvrdých</b> souhláskách (h, ch, k, r, d, t, n) píšeme v českých slovech <b>y</b>.', '2. Po <b>měkkých</b> souhláskách (ž, š, č, ř, c, j) píšeme <b>i</b>. Výjimky jsou jen pár cizích slov: <b>cyklus, cyklista, cylindr</b>.', '3. Po <b>obojetných</b> souhláskách (b, f, l, m, p, s, v, z) je <b>y jen ve vyjmenovaných slovech</b> a ve slovech od nich odvozených. Všude jinde je <b>i</b>.')),
        p('V cizích slovech se pravidlo o tvrdých souhláskách neuplatňuje: <b>kino, kilo, riziko, chirurg, technika, diktát</b>.'),
        p('<b>Příklad:</b> slovo <b>B_lina</b> je město v Čechách. Za <b>b</b> může být i/y, ale Bílina není vyjmenované slovo ani od žádného vyjmenovaného nepochází (nemá nic společného s „být“). Proto píšeme <b>i</b>. Stejně tak <b>bílý, bída, bitva, blízko</b>.'),
      ], [
        ex('doplň i/y', 'Doplň i nebo y: <i>b_t doma, z_ma, B_lina.</i>', [['Je slovo vyjmenované, nebo od vyjmenovaného odvozené?', L('být (existovat): vyjmenované po b → <b>y</b>', 'zima: mezi vyjmenovanými slovy není → <b>i</b>', 'Bílina: název města, vyjmenované to není → <b>i</b>')]], 'být, zima, Bílina'),
        ex('doplň i/y', 'Doplň i nebo y: <i>ž_vot, ch_ba, d_m z komína.</i>', [['Podívej se na souhlásku před i/y.', L('ž je měkká → <b>i</b>: život', 'ch je tvrdá → <b>y</b>: chyba', 'd je tvrdá a „dým“ čteme tvrdě → <b>ý</b>: dým')]], 'život, chyba, dým'),
      ]),
      step('Vyjmenovaná slova', 'Vyjmenovaná slova po b, l, m, p, s, v, z', [
        p('Vyjmenovaná slova se musíš naučit <b>zpaměti</b>, nejlépe nahlas jako básničku. Slova <b>příbuzná</b> (odvozená) mají <b>y</b> na stejném místě: být → bydlo, zbytek, obyvatel.'),
        box('Po B', ['<b>být, bydlit, obyvatel, byt, příbytek, nábytek, dobytek, obyčej, bystrý, bylina, kobyla, býk, Přibyslav</b>', 'Často se přidávají i <b>babyka, býlí, Bydžov, Bystřice</b>.', 'Odvozená: zbytek, zbytečný, bydliště, obyčejný, bylinkový, bystřina']),
        box('Po L', ['<b>slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, vzlykat, lysý, lýtko, lýko, lyže, pelyněk, plyš</b>', 'Odvozená: neslyšný, mlynář, blýskavý, plyn, plynulý, lýkožrout, lyžovat']),
        box('Po M', ['<b>my, mýt, myslit, mýlit se, hmyz, myš, hlemýžď, mýtit, zamykat, smýkat, dmýchat, chmýří, nachomýtnout se, Litomyšl</b>', 'Odvozená: mýdlo, smysl, myšlenka, omyl, mylný, hmyzí, mýtina, zamykací']),
        box('Po P', ['<b>pýcha, pytel, pysk, netopýr, slepýš, pyj, kopyto, klopýtat, třpytit se, zpytovat, pykat, pýr, pýřit se, čepýřit se</b>', 'Odvozená: pyšný, pytlík, pytlák, třpytivý, doklopýtat, zpytovat svědomí']),
        box('Po S', ['<b>syn, sytý, sýr, syrový, sychravý, usychat, sýkora, sýček, sysel, syčet, sypat</b>', 'Odvozená: synovec, nasytit, sýrový, sýrárna, vysychat, sypký, sýpka']),
        box('Po V', ['<b>vy, vysoký, výt, výskat, zvykat, žvýkat, vydra, výr, vyžle, povyk, výheň</b>', 'Odvozená: vykat (říkat „vy“), výška, vyje, zvyk, žvýkačka', 'Patří sem i <b>předpona vy-/vý-</b> (vyjít, výlet), viz krok 4.']),
        box('Po Z', ['<b>brzy, jazyk, nazývat (se), Ruzyně</b>', 'Odvozená: jazykový, jazýček, název, vyzývat, ozývat se, přezývka']),
        trap('Slovo musí být opravdu <b>příbuzné</b> s vyjmenovaným, ne jen podobné. <b>bít</b> (bije) není od být, <b>síra</b> není od sýr, <b>píchat</b> není od pýcha. Vždycky si ověř <b>význam</b>.'),
      ], [
        ex('odvozená slova', 'Doplň i/y: <i>p_tlík, hm_zí, ml_nář, vzl_kot.</i>', [['Najdi vyjmenované slovo, od kterého je odvozené.', L('pytlík ← pytel (po p) → <b>y</b>', 'hmyzí ← hmyz (po m) → <b>y</b>', 'mlynář ← mlýn (po l) → <b>y</b>', 'vzlykot ← vzlykat (po l) → <b>y</b>')]], 'pytlík, hmyzí, mlynář, vzlykot'),
      ]),
      step('Slova, která se pletou', 'Stejně zní, jinak se píšou: rozhoduje význam', [
        p('Některá slova se <b>čtou stejně</b>, ale <b>píšou jinak</b>. Odlišíš je jen podle významu. Nauč se je jako dvojice:'),
        box('Dvojice, které se čtou stejně', [
          '<b>být</b> (existovat: byl jsem doma) × <b>bít</b> (mlátit: bil ho, bitva)',
          '<b>mýt</b> (umývat: myje nádobí) × <b>mít</b> (vlastnit: má kolo)',
          '<b>my</b> (zájmeno: my dva) × <b>mi</b> (komu? dej mi)',
          '<b>výr</b> (sova) × <b>vír</b> (točící se voda)',
          '<b>výt</b> (vlk vyje) × <b>vít</b> (vít věnec, vije)',
          '<b>sýr</b> (jídlo) × <b>síra</b> (chemická látka, sírový zápach)',
          '<b>pýcha</b> (pyšný) × <b>píchat</b> (píchl se o trn)',
          '<b>mlýn</b> (budova) × <b>mlít</b> (mele, mlel, umlít maso)',
          '<b>bystrý</b> (chytrý) × <b>bistro</b> (malá restaurace, cizí slovo)',
          '<b>sypat</b> (písek) × <b>sípat</b> (chraptivě dýchat)',
        ]),
        mem(L('1. Zeptej se, <b>co slovo znamená</b>.', '2. Najdi <b>příbuzné slovo</b>: sýrový → sýr (y), sírový → síra (i).', '3. Cizí slova (bistro, minerál, biologie, citron) se vyjmenovanými slovy neřídí.')),
      ], [
        ex('dvojice slov', 'Doplň i/y: <i>s_rový salát</i> (se sýrem) a <i>s_rový zápach</i> (po zápalkách).', [['Od jakého slova je přídavné jméno odvozené?', L('Salát se sýrem → <b>sýrový</b> (od sýr, vyjmenované po s).', 'Zápach po zápalkách → <b>sírový</b> (od síra, není vyjmenované).')]], 'sýrový salát, sírový zápach'),
        ex('dvojice slov', 'Doplň i/y: <i>Vojáci se b_li statečně. Doma b_li jen dva dny.</i>', [['Co slova znamenají?', L('bojovali → <b>bili</b> se (od bít)', 'zůstali, existovali → <b>byli</b> (od být)')]], 'bili, byli'),
      ]),
      step('Předpona vy-/vý-', 'Předpona vy-/vý- a chyták visutý most', [
        p('Předpona <b>vy-</b> (u podstatných jmen často <b>vý-</b>) znamená pohyb <b>ven</b> nebo <b>dokončení</b>. Píše se <b>vždycky s y</b>.'),
        box('Předpona vy-/vý-', ['<b>vy</b>jít, <b>vy</b>dat, <b>vy</b>robit, <b>vy</b>lézt, <b>vy</b>sypat, <b>vy</b>zvat', '<b>vý</b>let, <b>vý</b>běr, <b>vý</b>hoda, <b>vý</b>sledek, <b>vý</b>tah']),
        trap('<b>Visutý most</b> se píše s <b>i</b>. Je to od slovesa <b>viset</b> (visí, visel). Patří sem i <b>visací zámek</b>, <b>převis</b>, <b>závislý</b>. Chyba vzniká tím, že slovo „vypadá“ jako předpona vy-.'),
        sub('Slova na vi-/ví-, která předponu nemají'),
        p('<b>vidět, vítr, víra, vina, vinout, vítěz, víko, vichřice, visel</b> mají <b>i/í</b>. Nejde o předponu vy-, ani o vyjmenované slovo.'),
        mem(L('1. Předpona <b>vy-/vý-</b> = vždy <b>y</b> (vylezl, výlet).', '2. <b>viset</b> a všechno od něj = <b>i</b> (visutý, visací, visel).', '3. Zkus, jestli jde o pohyb ven: <b>vy</b>běhl (ven) × <b>vi</b>děl (žádné „ven“).')),
      ], [
        ex('předpona', 'Doplň: <i>Na stěně v_sel starý obraz.</i>', [['Od jakého slovesa je „visel“?', 'Od <b>viset</b>. Není to předpona vy- ani vyjmenované slovo.'], ['Po v je tedy …', '<b>i</b> → visel']], 'visel'),
        ex('předpona', 'Doplň: <i>Přešli jsme v_sutý most a pak v_běhli na kopec.</i>', [['Jde o předponu vy-?', L('visutý: ne, je to od <b>viset</b> → <b>i</b>', 'vyběhli: ano, běželi nahoru ven → <b>y</b>')]], 'visutý, vyběhli'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: kořeny slov', [
        traps('Pozor, tady se často chybuje', [
          ['zamykat, chmýří, Litomyšl', 'Patří mezi vyjmenovaná slova po <b>m</b>, ale děti na ně zapomínají. Také <b>vzlykat</b> (po l) a <b>pykat</b> (po p).'],
          ['sýrový × sírový', 'Sýrový je ze <b>sýra</b> (ý), sírový ze <b>síry</b> (í).'],
          ['bystrý × bistro', '<b>Bystrý</b> je vyjmenované (y). <b>Bistro</b> je cizí slovo (i).'],
          ['mlýn × mlít', 'Budova je <b>mlýn</b> (ý). Sloveso je <b>mlít</b>: maso umele, píšeme <b>í</b>.'],
          ['obyčej', 'Patří k <b>b</b> (ob-yč-ej), ne k „zvykat“. Píše se y.'],
        ]),
        p('Trik na všechna tahle slova: řekni si <b>příbuzné slovo</b> (ke slovu <i>visel</i> řekni <i>viset</i>, ke slovu <i>sýrový</i> řekni <i>sýr</i>) a podívej se, jestli je mezi vyjmenovanými.'),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Na prknech visel starý visací zámek.', 'Ten bystrý chlapec se v bistru nenudil.', 'Nemohl se dívat na ten třpitivý sníh.', 'Na větvi seděla sýkora a zpívala.'], 'Nemohl se dívat na ten třpitivý sníh.', L('Sloveso <b>třpytit se</b> je vyjmenované po p.', 'Správně: <b>třpytivý</b>. Ostatní věty jsou správně.')),
      mc('Doplň: B_lina je město na severu Čech.', IY, 'i', L('Bílina je jen název města, není to slovo od vyjmenovaného slova.', 'Po b tu proto píšeme <b>i</b>.')),
      mc('Nabídl nám ____ sendvič.', ['sýrový', 'sírový'], 'sýrový', L('Je to od slova <b>sýr</b>.', 'Sýr je vyjmenované slovo po s: sýrový.')),
      mc('Z masa chceme udělat sekanou, proto ho necháme ____.', ['umlít', 'umlýt'], 'umlít', L('Sloveso <b>mlít</b> (mele, mlel) se píše s <b>í</b>.', 'Vyjmenované je jen <b>mlýn</b>.')),
      mc('Ve které řadě jsou všechna slova napsána správně?', ['kopyto, slepýš, netopýr', 'kopito, slepýš, netopýr', 'kopyto, slepíš, netopýr', 'kopyto, slepýš, netopír'], 'kopyto, slepýš, netopýr', L('Všechna tři jsou vyjmenovaná slova po p.', 'Píšeme <b>y/ý</b>.')),
      mc('Přešli jsme v_sutý most přes údolí.', IY, 'i', L('Visutý je od slovesa <b>viset</b>.', 'Viset není vyjmenované slovo, proto <b>i</b>: visutý most.')),
      mc('Zraněný kůň konečně ____ do cíle.', ['doklopýtal', 'doklopítal'], 'doklopýtal', L('Klopýtat je vyjmenované po p.', 'Píšeme <b>ý</b>: doklopýtal.')),
      mc('Které slovo se píše s <b>i</b>?', ['bistro', 'bystrý', 'bydlet', 'obyčej'], 'bistro', L('Bistro je cizí slovo, které nepatří k vyjmenovaným slovům.', 'Ostatní tři jsou vyjmenovaná nebo od nich odvozená.')),
      mc('Ve které řadě jsou všechna slova správně?', ['zamykat, chmýří, Litomyšl', 'zamikat, chmýří, Litomyšl', 'zamykat, chmíří, Litomyšl', 'zamykat, chmýří, Litomišl'], 'zamykat, chmýří, Litomyšl', L('Všechna tři jsou vyjmenovaná slova po m.', 'Píšeme y/ý.')),
      mc('Doplň: Děti se ve vodě b_ly celé odpoledne. (koupaly se, zůstaly)', IY, 'y', L('Byly = zůstaly, existovaly (od <b>být</b>).', 'Bily by znamenalo mlátily.')),
    ],
    cards: [
      card('Doplň i/y: <b>b_t</b> doma × <b>b_t</b> někoho holí', 'být doma × bít holí', '<b>být</b> = existovat (vyjmenované). <b>bít</b> = mlátit (bije, bitva).'),
      card('Doplň i/y: <b>m_t</b> nádobí × <b>m_t</b> hlad', 'mýt nádobí × mít hlad', '<b>mýt</b> = umývat (mýdlo), vyjmenované. <b>mít</b> = vlastnit.'),
      card('Doplň i/y: <b>s_rový</b> salát × <b>s_rový</b> zápach', 'sýrový salát × sírový zápach', 'Ze <b>sýra</b> → ý (vyjmenované). Ze <b>síry</b> → í.'),
      card('Doplň i/y: na stromě sedí <b>v_r</b> × ve vodě je <b>v_r</b>', 'výr (sova) × vír (točící se voda)', 'Jen <b>výr</b> je vyjmenované slovo.'),
      card('Doplň i/y: <b>b_stro</b> na rohu × <b>b_strý</b> kluk', 'bistro × bystrý', 'Bystrý je vyjmenované. Bistro je cizí slovo, píše se s i.'),
      card('Doplň i/y: v <b>ml_ně</b> se mele mouka, maso dáme <b>uml_t</b>', 've mlýně, umlít', 'Vyjmenovaný je jen <b>mlýn</b>. Sloveso <b>mlít</b> (mele) má í.'),
      card('Doplň i/y: <b>v_sutý</b> most, <b>v_sací</b> zámek', 'visutý, visací (i)', 'Obojí je od slovesa <b>viset</b>, ne od předpony vy-.'),
      card('Doplň i/y: <b>zam_kat</b>, <b>chm_ří</b>, <b>Litom_šl</b>', 'zamykat, chmýří, Litomyšl (y)', 'Tři vyjmenovaná slova po <b>m</b>, na která se často zapomíná.'),
      card('Doplň i/y: <b>vzl_kat</b>, <b>pl_tvat</b>, <b>l_tko</b>', 'vzlykat, plýtvat, lýtko (y)', 'Vyjmenovaná slova po <b>l</b>.'),
      card('Doplň i/y: <b>p_kat</b> za chybu, <b>kop_to</b>, <b>třp_tit</b> se', 'pykat, kopyto, třpytit se (y)', 'Vyjmenovaná slova po <b>p</b>.'),
      card('Doplň i/y: <b>v_heň</b>, <b>v_žle</b>, <b>pov_k</b>', 'výheň, vyžle, povyk (y)', 'Vyjmenovaná slova po <b>v</b>.'),
      card('Doplň i/y: <b>brz_</b>, <b>jaz_k</b>, <b>naz_vat</b>', 'brzy, jazyk, nazývat (y)', 'To jsou skoro všechna vyjmenovaná slova po <b>z</b> (ještě Ruzyně).'),
      card('Doplň i/y: <b>ob_vatel</b>, <b>ob_čej</b>, <b>b_lina</b>', 'obyvatel, obyčej, bylina (y)', 'Vyjmenovaná slova po <b>b</b>. Obyvatel je příbuzné s být.'),
      card('Doplň i/y: <b>c_klista</b>, <b>c_tron</b>, <b>č_stý</b>', 'cyklista, citron, čistý', 'Po c, č je i. Výjimka jsou cizí slova jako <b>cyklus, cyklista</b>.'),
      card('Doplň i/y: <b>ch_ba</b>, <b>r_ba</b>, ale <b>k_no</b>', 'chyba, ryba, kino', 'Po tvrdých souhláskách y. V cizích slovech (kino, riziko) bývá i.'),
      card('Po kterých souhláskách rozhodují vyjmenovaná slova?', 'b, f, l, m, p, s, v, z', 'Po tvrdých píšeme y, po měkkých i. Jen u obojetných se musíš ptát na vyjmenovaná slova.'),
    ],
  },

  // ───────────────────────── 1.2 ─────────────────────────
  {
    id: '1.2', name: 'i/y v koncovkách',
    steps: [
      step('Tvrdá a měkká', 'Koncovky: poznej vzor a pád', [
        p('Koncovky slov se nepíšou podle sluchu, ale podle <b>vzoru</b> a <b>pádu</b>. První pomůcka je jednoduchá: <b>je souhláska před koncovkou tvrdá, nebo měkká?</b>'),
        box('Souhlásky', ['<b>tvrdé:</b> h, ch, k, r, d, t, n → po nich <b>y/ý</b>: hrady, ženy, mladý', '<b>měkké:</b> ž, š, č, ř, c, j, ď, ť, ň → po nich <b>i/í</b>: muži, růži, jarní', '<b>obojetné:</b> b, f, l, m, p, s, v, z → nejdřív zjisti <b>vzor</b> slova']),
        mem(L('1. Tvrdá souhláska → <b>y</b>: hrady, ženy, mladý.', '2. Měkká souhláska → <b>i</b>: muži, stroji, jarní.', '3. U obojetné souhlásky urči vzor a koncovku si dosaď podle něj: <i>duby</i> jako <i>hrady</i>, <i>holubi</i> jako <i>páni</i>.')),
        p('Nejjednodušší trik: <b>dosaď vzor</b> ve stejném tvaru. Ptáš se, jestli <i>s holub_</i>? Vzor je pán: <i>s pány</i> → <b>s holuby</b>.'),
      ], [
        ex('doplň tvar', 'Vidím dva <i>____</i>. (hrad)', [['Jaká souhláska je před koncovkou?', '<b>d</b> je tvrdá.'], ['Tvrdá souhláska → y.', 'hrady']], 'hrady'),
        ex('doplň tvar', 'Na střeše seděli <i>holub_</i>.', [['Souhláska b je obojetná. Jaký je vzor?', 'Holub je mužský rod životný, tvrdý → vzor <b>pán</b>.'], ['1. pád mn. č. vzoru pán je páni.', '<b>holubi</b>']], 'holubi'),
      ]),
      step('Podstatná jména', 'Koncovky podstatných jmen (y/i)', [
        p('U podstatného jména potřebuješ znát <b>rod, číslo a pád</b>. Tyhle tvary se pletou nejčastěji:'),
        box('Mužský rod životný', [
          '<b>pán</b> (tvrdý): <b>páni</b> přišli (1. pád mn. č.) × vidím <b>pány</b> (4. pád) × s <b>pány</b> (7. pád)',
          '<b>muž</b> (měkký): <b>muži</b> přišli × vidím <b>muže</b> × s <b>muži</b>',
          'Pozor na změnu souhlásky: kluk → <b>kluci</b>, hoch → <b>hoši</b>, Čech → <b>Češi</b>, ale 4. pád <b>kluky</b>, 7. pád <b>s kluky</b>',
        ]),
        box('Mužský rod neživotný', ['<b>hrad</b>: hrady (1., 4. pád mn. č.), <b>s hrady</b> (7. pád)', '<b>stroj</b>: stroje (1., 4. pád mn. č.), <b>se stroji</b> (7. pád)']),
        box('Ženský a střední rod', ['<b>žena:</b> ženy, se <b>ženami</b> · <b>růže:</b> v růži, s <b>růžemi</b>', '<b>píseň:</b> o písni, s <b>písněmi</b> · <b>kost:</b> kosti, s <b>kostmi</b>', '<b>město:</b> s <b>městy</b> · <b>moře:</b> s <b>moři</b>']),
        mem(L('7. pád mn. č.: tvrdá jména mužská a střední mají <b>-y</b> (s pány, s hrady, s městy), měkká <b>-i</b> (s muži, se stroji, s moři).', 'Ženská jména mají <b>-ami, -emi, -mi</b> (se ženami, s růžemi, s kostmi).')),
      ], [
        ex('koncovka', 'Doplň koncovku: <i>Šel jsem s kamarád_ a s kolegy.</i>', [['Urči pád a vzor.', 'S kým? → 7. pád mn. č. Kamarád je mužský životný, tvrdý → vzor <b>pán</b>.'], ['Vzor pán má v 7. pádě mn. č. „s pány“.', '<b>s kamarády</b>']], 'kamarády'),
      ]),
      step('Přídavná jména', 'Tvrdá a měkká přídavná jména', [
        p('<b>Tvrdá</b> přídavná jména mají v 1. pádě <b>-ý</b> (mladý, nový, dobrý), <b>měkká</b> mají <b>-í</b> (jarní, cizí, lesní).'),
        box('Množné číslo tvrdých přídavných jmen', [
          '<b>mladí</b> muži (1. pád, mužský rod životný: <b>-í</b>)',
          '<b>mladé</b> ženy, <b>mladé</b> stromy (ostatní rody v 1. a 4. pádě: <b>-é</b>)',
          '<b>mladých</b> (2., 6. pád), <b>mladým</b> (3. pád), <b>mladými</b> (7. pád)',
        ]),
        box('Měkká přídavná jména', ['vždy <b>-í</b>: jarní muži, jarní ženy, jarních, jarním, <b>jarními</b>']),
        mem(L('1. Tvrdé přídavné jméno u mužů v 1. pádě mn. č.: <b>-í</b> (dobří kluci, mladí muži).', '2. Tvrdé přídavné jméno má jinak <b>-ý-</b>: mladým, mladými, nikdy „mladími“.', '3. Měkké přídavné jméno má vždy <b>-í-</b>: jarním, jarními.')),
      ], [
        ex('shoda', 'Doplň: <i>Pozdravil jsem manželovy bývalé kolegy, byli moc mil_.</i>', [['Koho se slovo týká?', 'Kolegů: <b>mužský rod životný, množné číslo</b>.'], ['Tvrdé přídavné jméno má tady koncovku <b>-í</b>.', 'milí']], 'milí'),
      ]),
      step('Přivlastňovací jména', 'Petrův, matčin a chyták Petrovi × Petrovy', [
        p('Přivlastňovací přídavná jména říkají, <b>čí</b> něco je. Od mužských jmen mají <b>-ův, -ova, -ovo</b>, od ženských <b>-in, -ina, -ino</b>.'),
        box('Tvoření', ['otec → <b>otcův</b> klíč, <b>otcova</b> kniha, <b>otcovo</b> kolo', 'matka → <b>matčin</b> klíč, <b>matčina</b> kniha, <b>matčino</b> kolo', 'sestra → <b>sestřin</b>, Eva → <b>Evin</b>, Tomáš → <b>Tomášův</b>']),
        box('Množné číslo (chyták)', [
          '<b>Petrovi</b> kamarádi přišli. (kdo? 1. pád, mužský rod životný)',
          'Vidím <b>Petrovy</b> kamarády. (koho? 4. pád)',
          '<b>Petrovy</b> sestry, <b>Petrovy</b> domy (ženský a mužský neživotný rod)',
          '<b>Petrova</b> okna (střední rod)',
          's <b>Petrovými</b> kamarády (7. pád)',
        ]),
        trap('Pozor na podstatné jméno ve 3. pádě: <i>Dal jsem dárek <b>Petrovi</b>.</i> (komu? Petrovi). Tady nejde o přivlastňovací jméno, ale o jméno Petr ve 3. pádě, a je vždy <b>-ovi</b>.'),
      ], [
        ex('přivlastňovací', 'Vyber správně: <i>Porazil všechny (Petrovi / Petrovy) spolužáky.</i>', [['Urči pád.', 'Porazil <b>koho</b>? → 4. pád.'], ['Ve 4. pádě mn. č. je koncovka <b>-y</b>.', 'Petrovy']], 'Petrovy'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: koncovky', [
        traps('Pozor, tady se často chybuje', [
          ['s pány, s hrady × s muži, se stroji', 'Ve 7. pádě mn. č. mají tvrdá jména <b>-y</b>, měkká <b>-i</b>.'],
          ['starostlivým rodičům × se starostlivými rodiči', 'Ve 3. pádě je <b>-ým</b>, v 7. pádě <b>-ými</b>.'],
          ['ve Smetanově ulici', 'Ulice je ženského rodu: <b>Smetanova</b> ulice → <b>ve Smetanově</b> ulici.'],
          ['Petrovi kamarádi × Petrovy kamarády', 'Kdo? <b>Petrovi</b> (-i). Koho? <b>Petrovy</b> (-y).'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Svým starostlivým rodičům jsem musel slíbit, že budu doma.', 'Nově zavedený systém chrání zákazníky před vychytralími zloději.', 'Novinářům sdělíme informace po skončení přelíčení.', 'Tomášovi rodiče se do bytu nastěhovali loni.'], 'Nově zavedený systém chrání zákazníky před vychytralími zloději.', L('Správně <b>před vychytralými zloději</b>.', 'Tvrdé přídavné jméno má v 7. pádě množného čísla <b>-ými</b>.')),
      mc('Poznej správný tvar: Porazili jsme všechny ____ spolužáky.', ['Petrovy', 'Petrovi'], 'Petrovy', L('Porazili koho? → 4. pád.', 'Ve 4. pádě množného čísla je <b>-y</b>: Petrovy spolužáky.')),
      mc('Věnoval to svým ____ rodičům. (starostlivý)', ['starostlivým', 'starostlivými'], 'starostlivým', L('Komu? → 3. pád množného čísla.', 'Koncovka je <b>-ým</b>: svým starostlivým rodičům.')),
      mc('Dobrý hráč, dobří ____ .', ['hráči', 'hráče', 'hráčy'], 'hráči', L('Mužský rod životný, 1. pád množného čísla.', 'Po měkké souhlásce č je koncovka <b>-i</b>.')),
      mc('Ve ____ ulici bydlíme. (Smetanova)', ['Smetanově', 'Smetanovi'], 'Smetanově', L('Kde? → 6. pád ženského rodu.', 'Smetanova ulice → ve Smetanově ulici.')),
      mc('Doplň: To je ____ šála.', ['matčina', 'matčin', 'matčino'], 'matčina', L('Šála je ženský rod.', 'Ženský rod má koncovku <b>-ina</b>.')),
      mc('Vidím dva ____ . (hrad, stroj, muž)', ['hrady, stroje, muže', 'hradi, stroji, muži', 'hrady, stroji, muže'], 'hrady, stroje, muže', L('Vidím koho? co? → 4. pád.', 'hrady, stroje (neživotné), muže (životné).')),
      mc('Na plotě seděli ____ .', ['holubi', 'holuby'], 'holubi', L('Kdo seděl? → 1. pád, mužský rod životný (vzor pán: páni).', 'Správně <b>holubi</b>.')),
      mc('Dal jsem knihu ____ .', ['Petrovi', 'Petrovy'], 'Petrovi', L('Komu? → 3. pád jména Petr.', 'Jména ve 3. pádě mají vždy <b>-ovi</b>.')),
    ],
    cards: [
      card('Doplň: Vidím dva <b>hrad_</b> a dva <b>stroj_</b>.', 'hrady, stroje', 'Tvrdé d → y. Měkké j → e/i (vzor stroj: stroje).'),
      card('Doplň: Ti <b>kluc_</b> jsou <b>mlad_</b>.', 'kluci jsou mladí', 'Mužský rod životný v 1. pádě mn. č.: -i u jména, -í u tvrdého přídavného jména.'),
      card('Doplň: <b>mlad_</b> muži × <b>mlad_</b> ženy × <b>mlad_</b> stromy', 'mladí muži × mladé ženy × mladé stromy', '-í jen u mužského rodu životného. Jinak -é.'),
      card('Doplň 7. pád: s <b>pán_</b>, s <b>hrad_</b> × s <b>muž_</b>, se <b>stroj_</b>', 's pány, s hrady × s muži, se stroji', 'Tvrdá jména mají -y, měkká -i.'),
      card('Doplň: chrání nás před <b>vychytral_mi</b> zloději', 'vychytralými', 'Tvrdé přídavné jméno: -ými, nikdy „-ími“.'),
      card('Doplň: děkuji svým <b>starostliv_m</b> rodičům', 'starostlivým', '3. pád = -ým. Se starostlivými rodiči = 7. pád.'),
      card('Doplň: Na plotě seděli <b>holub_</b>.', 'holubi', 'Kdo? 1. pád, vzor pán (páni). b je obojetná, rozhoduje vzor.'),
      card('Doplň: <b>Petrov_</b> kamarádi přišli. × Vidím <b>Petrov_</b> kamarády.', 'Petrovi × Petrovy', 'Kdo? → -i. Koho? → -y.'),
      card('Doplň: Dal jsem dárek <b>Petrov_</b>.', 'Petrovi', 'Komu? Petrovi. Jméno ve 3. pádě má vždy -ovi.'),
      card('Doplň: Bydlíme ve <b>Smetanov_</b> ulici.', 've Smetanově ulici', 'Smetanova ulice (ženský rod) → ve Smetanově.'),
      card('Utvoř: kniha, kterou má matka; kolo, které má otec', 'matčina kniha, otcovo kolo', 'Od ženského jména -in/-ina/-ino, od mužského -ův/-ova/-ovo.'),
      card('Doplň: <b>jarn_</b> louky, s <b>jarn_mi</b> květy', 'jarní louky, s jarními květy', 'Měkké přídavné jméno má vždy í.'),
    ],
  },

  // ───────────────────────── 1.3 ─────────────────────────
  {
    id: '1.3', name: 'Shoda přísudku s podmětem',
    steps: [
      step('Jak shoda funguje', 'Přísudek se řídí podmětem', [
        p('V minulém čase (přišli, přišly) a v trpném rodě (byli zatčeni) se přísudek <b>shoduje s podmětem v rodě a čísle</b>. Chyby vznikají, když se díváš jen na slovo vedle, a ne na podmět. Postup má vždy tři kroky:'),
        box('Tři kroky', ['<b>1.</b> Najdi <b>podmět</b> (kdo? co?).', '<b>2.</b> Urči jeho <b>rod</b> a <b>číslo</b>.', '<b>3.</b> Podle toho doplň koncovku přísudku.']),
        box('Koncovky v množném čísle', [
          '<b>mužský rod životný</b> → <b>-li</b>: kluci přišli, psi štěkali',
          '<b>mužský rod neživotný</b> → <b>-ly</b>: domy stály, stromy rostly',
          '<b>ženský rod</b> → <b>-ly</b>: sestry přišly, kočky utekly',
          '<b>střední rod</b> → <b>-la</b>: okna stála, kuřata pobíhala',
        ]),
        mem(L('1. <b>-li</b> jen u <b>mužského životného</b> (lidé a zvířata mužského rodu).', '2. <b>-ly</b> u ženského a mužského neživotného.', '3. <b>-la</b> u středního rodu.')),
      ], [
        ex('shoda', 'Doplň: <i>Tři sestry šl_ na výlet.</i>', [['Podmět je „sestry“.', 'Ženský rod, množné číslo.'], ['Ženský rod množné číslo → -ly.', 'šly']], 'šly'),
        ex('shoda', 'Doplň: <i>Obě okna zůstal_ otevřená.</i>', [['Podmět je „okna“.', 'Střední rod, množné číslo.'], ['Střední rod množné číslo → <b>-la</b>.', 'zůstala']], 'zůstala'),
      ]),
      step('Víc podmětů', 'Dva nebo více podmětů: kdo „vyhraje“?', [
        p('Když je podmětů víc (spojených <b>a</b>, <b>i</b>, <b>ani</b>), přísudek je v množném čísle a řídí se rodem podle tohoto pořadí:'),
        box('Pravidla pro víc podmětů', [
          '<b>1.</b> Je mezi nimi aspoň jeden <b>mužský životný</b>? → <b>-li</b>: Matka a otec přišli. Děvčata a chlapci odešli.',
          '<b>2.</b> Jsou všechny <b>střední</b>? → <b>-la</b>: Auto a kolo stála před domem.',
          '<b>3.</b> Ve všech ostatních případech → <b>-ly</b>: Kniha a sešit ležely na stole. Zapomnětlivost a roztržitost způsobily potíže. Kolo a koloběžka stály venku.',
        ]),
      ], [
        ex('víc podmětů', 'Doplň: <i>Máma a táta už odešl_.</i>', [['Je mezi podměty mužský životný?', 'Ano, táta.'], ['Platí <b>-li</b>.', 'odešli']], 'odešli'),
        ex('víc podmětů', 'Doplň: <i>Kniha a sešit ležel_ na stole.</i>', [['Mužský životný tu není a oba nejsou střední.', 'Kniha (ženský), sešit (mužský neživotný).'], ['Platí <b>-ly</b>.', 'ležely']], 'ležely'),
      ]),
      step('Zvláštní podměty', 'Podměty, na kterých se chybuje', [
        p('Některé podměty vypadají jinak, než jsou. Tady jsou ty nejčastější:'),
        box('Zvláštní podměty', [
          '<b>děti</b> (ženský rod v mn. č.) → děti si hrály · <b>lidé, přátelé</b> (mužský životný) → lidé přišli',
          '<b>děvčata, kuřata, zvířata</b> (střední) → děvčata zpívala',
          '<b>dva, tři, čtyři</b> + jméno: přísudek se shoduje se jménem → dva muži přišli, tři ženy přišly',
          '<b>pět a víc, několik, mnoho, málo, kolik</b> → <b>-lo</b> (střední rod jednotné číslo): pět žen přišlo, několik lidí odešlo',
          '<b>většina, polovina, skupina</b> (ženský rod jednotné číslo) → většina žáků přišla',
          '<b>dveře, nůžky, housle</b> (ženský rod, jen množné číslo) → dveře se zavřely',
        ]),
        trap('<b>Několik lidí přišlo</b>, ne „přišli“. Podmětem je tu slovo <i>několik</i>, ne <i>lidí</i>.'),
      ], [
        ex('zvláštní podmět', 'Doplň: <i>Několik lidí přišl_ včas.</i>', [['Co je podmět?', 'Slovo <b>několik</b>. Po něm je přísudek ve středním rodě jednotného čísla.'], ['Koncovka -lo.', 'přišlo']], 'přišlo'),
      ]),
      step('Trpný rod', 'Shoda u trpného rodu a přídavného jména v přísudku', [
        p('Shoda platí i u <b>trpného rodu</b> (byl zatčen, byla zatčena) a u přísudku se slovem <b>být</b> (byli unavení). Pořád stejně: najdi podmět, urči rod a číslo.'),
        box('Příklady', [
          'Pachatelé <b>byli zatčeni</b>. Pachatelky <b>byly zatčeny</b>. Auta <b>byla odtažena</b>.',
          'Žáci jsou <b>unavení</b>. Žákyně jsou <b>unavené</b>. Děti jsou <b>unavené</b>.',
          'Stoupenci diktátora <b>byli zatčeni</b> (stoupenci = mužský životný).',
        ]),
        trap('Podmět <b>my</b>, <b>vy</b> se řídí tím, kdo mluví. <b>Dívky:</b> my jsme přišly. <b>Kluci:</b> my jsme přišli. <b>Smíšená skupina:</b> my jsme přišli.'),
      ], [
        ex('trpný rod', 'Doplň: <i>Stoupenci diktátora byl_ zatčen_.</i>', [['Podmět je „stoupenci“.', 'Mužský rod životný, množné číslo.'], ['Dvakrát <b>-i</b>.', 'byli zatčeni']], 'byli zatčeni'),
      ]),
      step('Na co si dát pozor', 'Na co si dát pozor: shoda', [
        traps('Pozor, tady se často chybuje', [
          ['děti přišly × lidé přišli', '<b>Děti</b> se chovají jako ženský rod, <b>lidé</b> jako mužský životný.'],
          ['obě herečky × oba herci × obě okna', '<b>Oba</b> jen s mužským rodem. <b>Obě</b> se ženským i středním: obě okna byla otevřená.'],
          ['Zapomnětlivost a roztržitost způsobily', 'Dva podměty ženského rodu → <b>-ly</b>.'],
          ['Několik / pět lidí přišlo', 'Po <b>několik, mnoho, pět a víc</b> je <b>-lo</b>.'],
        ]),
      ], []),
    ],
    bank: [
      mc('Která věta <b>není</b> zapsána pravopisně správně?', ['Obě herečky ztvárnily své role výborně.', 'Oba předsedové stvrdili dohodu podpisem.', 'Několik lidí přišli včas.', 'Zapomnětlivost a roztržitost nám způsobily mnoho starostí.'], 'Několik lidí přišli včas.', L('Po slově <b>několik</b> je přísudek ve středním rodě jednotného čísla.', 'Správně: <b>Několik lidí přišlo</b> včas.')),
      mc('Doplň: Tři sestry ____ na výlet.', ['šly', 'šli'], 'šly', L('Podmět <b>sestry</b> je ženského rodu.', 'Množné číslo ženského rodu → <b>-ly</b>.')),
      mc('Doplň: Máma a táta už ____ .', ['odešli', 'odešly'], 'odešli', L('Jeden z podmětů je mužský životný.', 'Platí <b>-li</b>.')),
      mc('Doplň: Kniha a sešit ____ na stole.', ['ležely', 'leželi'], 'ležely', L('Žádný podmět není mužský životný.', 'Platí <b>-ly</b>.')),
      mc('Doplň: Děti ____ domů pozdě.', ['přišly', 'přišli', 'přišla'], 'přišly', L('<b>Děti</b> se chovají jako ženský rod v množném čísle.', 'Správně <b>přišly</b>.')),
      mc('Doplň: Ulice ____ plné lidí.', ['byly', 'byli'], 'byly', L('Podmět <b>ulice</b> je ženský rod množné číslo.', 'Správně <b>byly</b>.')),
      mc('Doplň: Obě okna ____ otevřená.', ['byla', 'byly', 'byli'], 'byla', L('Podmět <b>okna</b> je střední rod.', 'Střední rod v mn. č. → <b>-la</b>. Pozor: obě (ne oba) okna.')),
      mc('Doplň i/y: Stoupenci diktátora byli zatčen_.', IY, 'i', L('Podmět <b>stoupenci</b> je mužský rod životný.', 'Přísudek má tvar <b>byli zatčeni</b>.')),
      mc('Doplň: Psi celou noc ____ .', ['štěkali', 'štěkaly'], 'štěkali', L('Psi jsou zvířata mužského rodu → mužský životný.', 'Správně <b>štěkali</b>.')),
    ],
    cards: [
      card('Doplň: Ženy přišl_. Muži přišl_. Stromy rostl_. Města stál_.', 'přišly, přišli, rostly, stála', 'ženský -ly, mužský životný -li, mužský neživotný -ly, střední -la.'),
      card('Doplň: Máma a táta odešl_.', 'odešli', 'Aspoň jeden podmět je mužský životný → -li.'),
      card('Doplň: Kniha a sešit ležel_ na stole.', 'ležely', 'Žádný mužský životný a nejsou oba střední → -ly.'),
      card('Doplň: Auto a kolo stál_ před domem.', 'stála', 'Oba podměty jsou střední rod → -la.'),
      card('Doplň: Děti si hrál_ na dvoře.', 'hrály', 'Děti se chovají jako ženský rod.'),
      card('Doplň: Lidé se vrátil_ pozdě.', 'vrátili', 'Lidé = mužský rod životný.'),
      card('Doplň: Několik lidí přišl_. Pět žen odešl_.', 'přišlo, odešlo', 'Po několik, mnoho, pět a víc je přísudek ve středním rodě jednotného čísla (-lo).'),
      card('Doplň: Dva psi štěkal_. Tři kočky mňoukal_.', 'štěkali, mňoukaly', 'Po 2, 3, 4 se přísudek řídí jménem: psi (m. živ.), kočky (ž.).'),
      card('Doplň: Většina žáků odešl_.', 'odešla', 'Podmět je většina: ženský rod, jednotné číslo.'),
      card('Doplň: Ob_ okna byl_ otevřen_.', 'Obě okna byla otevřená.', 'Okno je střední rod: obě (ne oba), -la, -á.'),
      card('Dívky říkají: „My jsme byl_ unaven_.“', 'byly unavené', 'My se řídí tím, kdo mluví. Jen dívky → ženský rod.'),
      card('Doplň: Pachatelé byl_ zatčen_.', 'byli zatčeni', 'Mužský životný → -i v obou slovech.'),
      card('Doplň: Kuřata pobíhal_ po dvoře.', 'pobíhala', 'Kuřata jsou střední rod → -la.'),
    ],
  },
];
