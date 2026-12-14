import { box, mem, p, trap, type CzLesson } from './types';
import { ex, L, mc, step } from './build';

export const MODUL3: CzLesson[] = [
  // ───────────────────────── 3.1 ─────────────────────────
  {
    id: '3.1', name: 'Základní skladební dvojice',
    steps: [
      step('Podmět a přísudek', 'Podmět a přísudek', [
        p('Základní skladební dvojice je <b>podmět</b> (kdo nebo co) a <b>přísudek</b> (co dělá nebo co je).'),
        mem(L('1. <b>Petr čte</b>: podmět Petr, přísudek čte.', '2. <b>Čte</b>: podmět není vyjádřený (on čte).', '3. <b>Otec a matka pracují</b>: podmět je několikanásobný.')),
      ], [ex('základní dvojice', 'Ve větě „Sestra je lékařka“ je podmět ____ a přísudek ____.', [['Kdo? Sestra.', 'podmět: <b>sestra</b>'], ['Co je? Je lékařka.', 'přísudek jmenný se sponou: <b>je lékařka</b>']], 'sestra; je (jmenný přísudek se sponou)')]),
      step('Dvojčlenná a jednočlenná věta', 'Věta dvojčlenná a jednočlenná', [
        mem(L('1. <b>Dvojčlenná</b> věta má podmět i přísudek.', '2. <b>Jednočlenná</b> věta má jen přísudek: Prší.')),
        trap('Věta „Čte.“ má podmět, jen není vyjádřený. Je <b>dvojčlenná</b>.'),
      ], [ex('druh věty', 'Je věta „Ráno pršelo.“ dvojčlenná, nebo jednočlenná?', [['Ptáme se: kdo nebo co pršelo?', 'Nejde to říct, podmět tu není.']], 'jednočlenná (bez podmětu)')]),
    ],
    bank: [
      mc('„Petr čte knihu.“ Podmět a přísudek jsou:', ['Petr, čte', 'knihu, čte', 'Petr, knihu'], 'Petr, čte', L('Kdo čte? Petr.', 'Podmět <b>Petr</b>, přísudek <b>čte</b>.')),
      mc('„Ráno pršelo.“ Je to věta:', ['jednočlenná', 'dvojčlenná'], 'jednočlenná', L('Kdo nebo co pršelo? Podmět nemáme.', 'Je to věta <b>jednočlenná</b>.')),
      mc('„Otec a matka pracují.“ Podmět je:', ['několikanásobný', 'nevyjádřený', 'rozvitý'], 'několikanásobný', L('Podmětů je víc: otec a matka.', 'Je to podmět <b>několikanásobný</b>.')),
      mc('„Sestra je lékařka.“ Přísudek je:', ['jmenný se sponou', 'slovesný', 'několikanásobný'], 'jmenný se sponou', L('Sloveso <b>je</b> je spona, <b>lékařka</b> je jmenná část.', 'Je to přísudek <b>jmenný se sponou</b>.')),
      mc('„Ptáci zpívali.“ Podmět je:', ['vyjádřený', 'nevyjádřený'], 'vyjádřený', L('Kdo zpíval? Ptáci. Slovo ve větě je.', 'Podmět je <b>vyjádřený</b>.')),
      mc('„Čte.“ Podmět je:', ['nevyjádřený', 'vyjádřený'], 'nevyjádřený', L('Kdo čte? On. Slovo „on“ ve větě není.', 'Podmět je <b>nevyjádřený</b>.')),
    ],
  },
  // ───────────────────────── 3.2 ─────────────────────────
  {
    id: '3.2', name: 'Rozvíjející větné členy',
    steps: [
      step('Předmět a příslovečné určení', 'Předmět a příslovečné určení', [
        p('Předmět říká, na koho nebo na co se děj vztahuje. Příslovečné určení říká <b>kde, kdy, jak, proč</b> nebo <b>za jakým účelem</b>.'),
        mem(L('1. Čtu <b>knihu</b>: předmět.', '2. Přišel <b>včera</b>: příslovečné určení času.', '3. Čekám <b>v parku</b>: příslovečné určení místa.')),
      ], [ex('větný člen', 'Ve větě „Jdeme do kina“ je „do kina“: (předmět / příslovečné určení místa)', [['Ptáme se: kam jdeme?', 'Do kina → určení místa.']], 'příslovečné určení místa')]),
      step('Přívlastek a přístavek', 'Přívlastek a přístavek', [
        mem(L('1. <b>Přívlastek shodný</b>: nový dům (shoduje se v pádě, čísle a rodě).', '2. <b>Přívlastek neshodný</b>: dům mého souseda.', '3. <b>Přístavek</b>: Praha, hlavní město ČR.')),
        trap('Přístavek je oddělený čárkami a vysvětluje podstatné jméno. Přívlastek ho jen upřesňuje.'),
      ], [ex('větný člen', '„dům mého souseda“: „mého souseda“ je přívlastek (shodný / neshodný)', [['Shoduje se s „dům“ v pádě?', 'Ne, je v 2. pádě.']], 'neshodný')]),
    ],
    bank: [
      mc('Čekám v parku. Slovo „v parku“ je:', ['příslovečné určení místa', 'příslovečné určení času', 'předmět'], 'příslovečné určení místa', L('Ptáme se: kde čekám?', 'Je to určení <b>místa</b>.')),
      mc('Přišel včera. Slovo „včera“ je:', ['příslovečné určení času', 'příslovečné určení místa', 'přívlastek'], 'příslovečné určení času', L('Ptáme se: kdy přišel?', 'Je to určení <b>času</b>.')),
      mc('Čtu knihu. Slovo „knihu“ je:', ['předmět', 'přívlastek', 'podmět'], 'předmět', L('Ptáme se: koho nebo co čtu?', 'Je to <b>předmět</b>.')),
      mc('V „nový dům“ je slovo „nový“:', ['přívlastek shodný', 'přívlastek neshodný', 'přístavek'], 'přívlastek shodný', L('Shoduje se s domem v pádě, čísle a rodě.', 'Je to přívlastek <b>shodný</b>.')),
      mc('V „dům mého souseda“ je „mého souseda“:', ['přívlastek neshodný', 'přívlastek shodný', 'přístavek'], 'přívlastek neshodný', L('Je v jiném pádě než slovo „dům“.', 'Je to přívlastek <b>neshodný</b>.')),
      mc('V „Praha, hlavní město ČR“ je „hlavní město ČR“:', ['přístavek', 'přívlastek shodný', 'předmět'], 'přístavek', L('Je oddělené čárkami a vysvětluje slovo Praha.', 'Je to <b>přístavek</b>.')),
    ],
  },
  // ───────────────────────── 3.3 ─────────────────────────
  {
    id: '3.3', name: 'Věta jednoduchá a souvětí',
    steps: [
      step('Jednoduchá věta a souvětí', 'Věta jednoduchá a souvětí', [
        p('<b>Věta jednoduchá</b> má jednu základní skladební dvojici. <b>Souvětí</b> má dvě nebo víc vět.'),
        mem(L('1. Pes štěká: věta jednoduchá.', '2. Pes štěká a kočka spí: souvětí (dvě věty).')),
        trap(L('Víc přísudků neznamená vždy souvětí.', '„Přišel, sedl a mlčel.“ je věta <b>jednoduchá</b>: tři přísudky, ale jeden společný podmět.')),
      ], [ex('druh', 'Je „Přišel, sedl a mlčel.“ věta jednoduchá, nebo souvětí?', [['Kolik je podmětů?', 'Jeden společný (on).']], 'jednoduchá věta')]),
      step('Souřadné a podřadné souvětí', 'Souvětí souřadné a podřadné', [
        mem(L('1. <b>Souřadné</b>: obě věty jsou hlavní. „Pršelo, ale šli jsme ven.“', '2. <b>Podřadné</b>: jedna věta je hlavní, druhá vedlejší. „Když přišel, spali jsme.“')),
      ], [ex('druh souvětí', 'Ve větě „Vím, že přijdeš“ je souvětí: (souřadné / podřadné)', [['Je druhá věta samostatná?', 'Ne, bez „Vím“ nedává smysl → vedlejší věta.']], 'podřadné')]),
    ],
    bank: [
      mc('„Pes štěká.“ Je to:', ['věta jednoduchá', 'souvětí'], 'věta jednoduchá', L('Je tu jedna dvojice: pes štěká.', 'Je to <b>věta jednoduchá</b>.')),
      mc('„Pes štěká a kočka spí.“ Je to:', ['souvětí souřadné', 'souvětí podřadné', 'věta jednoduchá'], 'souvětí souřadné', L('Jsou tu dvě věty a obě jsou hlavní.', 'Je to <b>souvětí souřadné</b>.')),
      mc('„Když přišel, spali jsme.“ Je to:', ['souvětí podřadné', 'souvětí souřadné', 'věta jednoduchá'], 'souvětí podřadné', L('Věta „Když přišel“ je vedlejší.', 'Je to <b>souvětí podřadné</b>.')),
      mc('„Přišel, sedl a mlčel.“ Je to:', ['věta jednoduchá', 'souvětí souřadné', 'souvětí podřadné'], 'věta jednoduchá', L('Podmět je jeden společný (on).', 'Je to <b>věta jednoduchá</b>.')),
      mc('„Vím, že přijdeš.“ Je to:', ['souvětí podřadné', 'souvětí souřadné', 'věta jednoduchá'], 'souvětí podřadné', L('Věta „že přijdeš“ je vedlejší.', 'Je to <b>souvětí podřadné</b>.')),
      mc('„Pršelo, ale šli jsme ven.“ Je to:', ['souvětí souřadné', 'souvětí podřadné', 'věta jednoduchá'], 'souvětí souřadné', L('Obě věty jsou hlavní, spojuje je „ale“.', 'Je to <b>souvětí souřadné</b>.')),
    ],
  },
  // ───────────────────────── 3.4 ─────────────────────────
  {
    id: '3.4', name: 'Druhy vedlejších vět',
    steps: [
      step('Podmětná, předmětná, přívlastková', 'Podmětná, předmětná, přívlastková', [
        p('Vedlejší věta může nahrazovat <b>podmět</b>, <b>předmět</b> nebo <b>přívlastek</b>.'),
        mem(L('1. <b>Podmětná</b>: Kdo přijde, dostane dárek.', '2. <b>Předmětná</b>: Řekl, co chce.', '3. <b>Přívlastková</b>: Člověk, který přišel, byl můj bratr.')),
      ], [ex('druh věty', 'Ve větě „Kdo přišel, ten pozdravil“ je vedlejší věta: (podmětná / předmětná)', [['Kdo pozdravil?', 'Ten, kdo přišel → nahrazuje podmět.']], 'podmětná')]),
      step('Příslovečné věty', 'Příslovečné věty a spojovací výrazy', [
        mem(L('1. <b>dokud</b> = časová', '2. <b>aby</b> = účelová', '3. <b>protože</b> = příčinná', '4. <b>přestože</b> = přípustková', '5. <b>jestliže</b> = podmínková', '6. <b>kde</b> = místní')),
        trap(L('Slovo <b>aby</b> nemusí být vždy účelové.', '„Přišel, aby pomohl“ (proč?) je účelová. „Chci, aby přišel“ (co chci?) je předmětná.')),
      ], [ex('druh věty', 'Ve větě „Přišel, protože mě chtěl vidět“ je vedlejší věta: (příčinná / účelová)', [['Ptáme se: proč přišel?', 'Protože mě chtěl vidět → příčina.']], 'příčinná')]),
    ],
    bank: [
      mc('„Dokud pršelo, seděli jsme doma.“ Vedlejší věta je:', ['časová', 'příčinná', 'účelová'], 'časová', L('Spojka <b>dokud</b> = kdy?', 'Je to věta <b>časová</b>.')),
      mc('„Přišel, aby mi pomohl.“ Vedlejší věta je:', ['účelová', 'příčinná', 'časová'], 'účelová', L('Ptáme se: za jakým účelem přišel?', 'Je to věta <b>účelová</b>.')),
      mc('„Zůstal doma, protože byl nemocný.“ Vedlejší věta je:', ['příčinná', 'účelová', 'podmínková'], 'příčinná', L('Ptáme se: proč zůstal?', 'Je to věta <b>příčinná</b>.')),
      mc('„Přestože pršelo, šli jsme ven.“ Vedlejší věta je:', ['přípustková', 'příčinná', 'časová'], 'přípustková', L('Spojka <b>přestože</b> = i když.', 'Je to věta <b>přípustková</b>.')),
      mc('„Jestliže přijdeš, zavolej mi.“ Vedlejší věta je:', ['podmínková', 'časová', 'přípustková'], 'podmínková', L('Spojka <b>jestliže</b> = za jaké podmínky?', 'Je to věta <b>podmínková</b>.')),
      mc('„Zůstali jsme, kde jsme byli.“ Vedlejší věta je:', ['místní', 'časová', 'předmětná'], 'místní', L('Ptáme se: kde zůstali?', 'Je to věta <b>místní</b>.')),
    ],
  },
  // ───────────────────────── 3.5 ─────────────────────────
  {
    id: '3.5', name: 'Významové poměry',
    steps: [
      step('Poměry podle spojky', 'Významové poměry podle spojky', [
        p('Spojka ukazuje, <b>jak spolu věty souvisejí</b>.'),
        box('Poměry', ['<b>slučovací:</b> a, i', '<b>odporovací:</b> ale, avšak, přesto', '<b>vylučovací:</b> nebo, buď – nebo', '<b>stupňovací:</b> nejen – ale i', '<b>důsledkový:</b> tudíž, proto', '<b>příčinný:</b> neboť']),
      ], [ex('poměr', 'Ve větě „Chtěl jsem jít, ale pršelo“ je poměr: (slučovací / odporovací)', [['Co říká spojka „ale“?', 'Druhá věta něco popírá.']], 'odporovací')]),
      step('Doplň spojku', 'Doplň správnou spojku', [
        p('Podívej se, jestli druhá věta něco <b>popírá</b>, <b>vylučuje</b>, nebo jen <b>přidává</b>.'),
        trap('Spojka <b>a</b> jen přidává. Spojka <b>ale</b> říká opak.'),
      ], [ex('doplň spojku', 'Doplň spojku: <i>Přišla pozdě, ____ jsme začali bez ní.</i> (tudíž / ale)', [['Je druhá věta důsledek?', 'Ano, začali bez ní, protože přišla pozdě.']], 'tudíž (poměr důsledkový)')]),
    ],
    bank: [
      mc('Doplň spojku: Chtěl jsem jít, ____ pršelo.', ['ale', 'a', 'nebo', 'tudíž'], 'ale', L('Druhá věta říká opak.', 'Je to poměr <b>odporovací</b>.')),
      mc('Doplň spojku: Přišla pozdě, ____ jsme začali bez ní.', ['tudíž', 'ale', 'nebo', 'neboť'], 'tudíž', L('Začali jsme bez ní kvůli tomu, že přišla pozdě.', 'Je to poměr <b>důsledkový</b>.')),
      mc('„____ půjdeš, ____ zůstaneš.“ Který pár spojek se hodí?', ['buď – nebo', 'nejen – ale i', 'i – i'], 'buď – nebo', L('Jedna možnost vylučuje druhou.', 'Je to poměr <b>vylučovací</b>.')),
      mc('Doplň spojku: Nejen že přišel, ____ i zpíval.', ['ale', 'nebo', 'tudíž'], 'ale', L('Pár <b>nejen – ale i</b> tvoří poměr stupňovací.', 'Správně: ale.')),
      mc('Doplň spojku: Zůstal doma, ____ byl nemocný.', ['neboť', 'ale', 'tudíž'], 'neboť', L('Druhá věta říká důvod.', 'Je to poměr <b>příčinný</b>.')),
      mc('„Přišel a odešel.“ Poměr je:', ['slučovací', 'odporovací', 'vylučovací'], 'slučovací', L('Spojka <b>a</b> jen přidává.', 'Je to poměr <b>slučovací</b>.')),
    ],
  },
  // ───────────────────────── 3.6 ─────────────────────────
  {
    id: '3.6', name: 'Interpunkce a stavba věty',
    steps: [
      step('Čárky', 'Čárky ve větě', [
        mem(L('1. Před vedlejší větou píšeme čárku: Věděl jsem<b>,</b> že přijdeš.', '2. Vsuvku dáváme mezi čárky: Můj bratr<b>,</b> který bydlí v Brně<b>,</b> přijede zítra.', '3. Ve výčtu před „a“ čárku nepíšeme: chleba, mléko a máslo.')),
        trap('Před „a“ mezi dvěma členy výčtu čárka není: chleba, mléko <b>a</b> máslo.'),
      ], [ex('správný zápis', 'Který zápis je správný? A) Věděl jsem že přijdeš. B) Věděl jsem, že přijdeš.', [['Je „že přijdeš“ vedlejší věta?', 'Ano, před ní patří čárka.']], 'B')]),
      step('Přímá a nepřímá řeč', 'Přímá a nepřímá řeč', [
        mem(L('1. <b>Přímá řeč</b> je v uvozovkách: Ptal se: „Přijdeš?“', '2. <b>Nepřímá řeč</b> je bez uvozovek: Ptala se, jestli přijdu.')),
      ], [ex('přeměna', 'Přeměň na nepřímou řeč: Ptala se: „Přijdeš?“ → Ptala se, jestli ____ (přijdu / přijdeš)', [['Kdo přijde? Já (mluvím o sobě).', 'Z „ty“ se stane „já“ → přijdu.']], 'přijdu')]),
      step('Gramatická správnost', 'Gramatická správnost věty', [
        mem(L('1. Podmět a přísudek se shodují v čísle a osobě.', '2. Přívlastek se shoduje s podstatným jménem v pádě, čísle a rodě.')),
      ], [ex('oprava', 'Oprav větu: Děti, které jsme viděli, byl hodné.', [['Je podmět v množném čísle?', 'Ano, děti.'], ['Přísudek musí být taky v množném čísle.', 'byly hodné']], 'Děti, které jsme viděli, byly hodné.')]),
    ],
    bank: [
      mc('Který zápis je správný?', ['Věděl jsem, že přijdeš.', 'Věděl jsem že přijdeš.'], 'Věděl jsem, že přijdeš.', L('Před vedlejší větou „že přijdeš“ je čárka.', 'Správně: <b>Věděl jsem, že přijdeš.</b>')),
      mc('Doplň čárky: Můj bratr který bydlí v Brně přijede zítra.', ['Můj bratr, který bydlí v Brně, přijede zítra.', 'Můj bratr který bydlí, v Brně přijede zítra.', 'Můj bratr, který bydlí v Brně přijede zítra.'], 'Můj bratr, který bydlí v Brně, přijede zítra.', L('Vsuvka „který bydlí v Brně“ se dává mezi čárky.', 'Čárka je před ní i za ní.')),
      mc('Která věta je správně?', ['Koupil jsem chleba, mléko a máslo.', 'Koupil jsem chleba, mléko, a máslo.'], 'Koupil jsem chleba, mléko a máslo.', L('Před „a“ ve výčtu čárku nepíšeme.', 'Správně: <b>chleba, mléko a máslo</b>.')),
      mc('Doplň znaménko: Ptal se: „Přijdeš“', ['Ptal se: „Přijdeš?“', 'Ptal se: „Přijdeš.“', 'Ptal se: „Přijdeš!“'], 'Ptal se: „Přijdeš?“', L('Je to otázka.', 'Na konci přímé řeči je <b>otazník</b>.')),
      mc('Přeměň na nepřímou řeč: Řekla: „Přijdu.“ → Řekla, že ____', ['přijde', 'přijdu', 'přijdeš'], 'přijde', L('Mluví o ní ve 3. osobě.', 'Správně: <b>Řekla, že přijde.</b>')),
      mc('Oprav shodu: Děti, které jsme viděli, byl hodné.', ['byly hodné', 'byl hodný', 'byli hodní'], 'byly hodné', L('Podmět je v množném čísle.', 'Přísudek musí být také v množném čísle: <b>byly hodné</b>.')),
    ],
  },
];
