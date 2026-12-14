// Modulové testy z češtiny (11–12 bodů, formát podle Cermatu). Úlohy a vzory vět jsou naše, ne z testů Cermatu.
import type { TestDef } from '@/lib/engine/grade';
import { tMc, tTxt, tYn } from './build';

const YN = { A: 'ANO', N: 'NE' } as const;
const note = (n: number) => `Test z modulu, ${n} bodů. Výběr, ANO/NE a doplnění. Doporučení: pod polovinou bodů si zopakuj lekce, ve kterých jsi chyboval.`;
const stmt = (t: string) => `<b>Tvrzení:</b> ${t}`;

/* ───────── Modul 1 · Pravopis (11 b) ───────── */
const TXT1 = '<blockquote style="margin:0 0 8px;padding:10px 14px;border-left:4px solid #DC2626;background:var(--soft)"><b>(1)</b> Včera jsme vyšli ven. <b>(2)</b> Ulice byli plné lidí. <b>(3)</b> Nevim, kam jít dál. <b>(4)</b> Vzali jsme vlak do vysokých Tater a vrátili se vcas.</blockquote>';
const cj1: TestDef = {
  key: 'cj1', num: '1', name: 'Pravopis', full: 'Test z modulu Pravopis', col: '#DC2626', min: 20, note: note(11), fixed: false,
  tasks: [
    tTxt({ id: 'A1', les: 'c1.3', topic: 'Shoda přísudku', q: `${TXT1}V <b>textu jsou 4 pravopisné chyby</b>. Ve větě <b>(2)</b> je jedna z nich. Napiš správně slovo, které je chybně.`, exp: 'Ulice jsou ženského rodu, v množném čísle píšeme <b>byly</b>.' }, ['byly']),
    tTxt({ id: 'A2', les: 'c1.7', topic: 'Pravopis', q: `${TXT1}Ve větě <b>(3)</b> je jedna chyba. Napiš správně slovo, které je chybně.`, exp: 'Sloveso vědět: já nevím. Píšeme <b>í</b>.' }, ['Nevím'], true),
    tTxt({ id: 'A3', les: 'c1.6', topic: 'Velká písmena', q: `${TXT1}Ve větě <b>(4)</b> jsou dvě chyby. Napiš správně <b>první</b> chybný výraz (dvě slova).`, exp: 'Vlastní názvy píšeme velkým písmenem: <b>Vysokých Tater</b>.' }, ['Vysokých Tater'], true),
    tTxt({ id: 'A4', les: 'c1.6', topic: 'Dohromady a zvlášť', q: `${TXT1}Ve větě <b>(4)</b> jsou dvě chyby. Napiš správně <b>druhé</b> chybné slovo (na konci věty).`, exp: 'Správně <b>včas</b> (háček na č).' }, ['včas']),
    tYn({ id: 'B1', les: 'c1.6', topic: 'Dohromady a zvlášť', q: stmt('Ve větě „Přišli včas“ je správně napsáno slovo „včas“.'), exp: 'Ano, <b>včas</b> se píše dohromady.' }, 'A'),
    tYn({ id: 'B2', les: 'c1.5', topic: 'Dvojí n', q: stmt('Slovo „daný“ se píše s dvojím n.'), exp: 'Ne, <b>daný</b> (od dát) má jedno n.' }, 'N'),
    tYn({ id: 'B3', les: 'c1.2', topic: 'Koncovky', q: stmt('Tvar „dobří kluci“ je správný.'), exp: 'Ano, mužský rod životný v množném čísle má -i.' }, 'A'),
    tYn({ id: 'B4', les: 'c1.2', topic: 'Přivlastňovací jména', q: stmt('Tvar „otcuv klíč“ je správný.'), exp: 'Ne, správně <b>otcův</b> (s ů).' }, 'N'),
    tMc({ id: 'C', les: 'c1.3', topic: 'Shoda přísudku', q: 'Která věta obsahuje pravopisnou chybu?', exp: 'Sestry jsou ženského rodu, správně <b>šly</b>.' },
      ['Vidím dva muži.', 'Zima byla dlouhá.', 'Sestry šli domů.', 'Byla to pěkná pěna.'], 'Sestry šli domů.'),
    tMc({ id: 'D1', les: 'c1.2', topic: 'Koncovky', q: 'Doplň: Našel jsem ____ výsledek.', exp: 'Výsledek je mužský rod neživotný v 4. pádě: <b>dobrý</b>.' }, ['dobrý', 'dobří'], 'dobrý'),
    tMc({ id: 'D2', les: 'c1.3', topic: 'Shoda přísudku', q: 'Doplň: Tři sestry ____ na výlet.', exp: 'Sestry jsou ženský rod, píšeme <b>šly</b>.' }, ['šly', 'šli'], 'šly'),
    tMc({ id: 'D3', les: 'c1.6', topic: 'Přejatá slova', q: 'Doplň: Hraji ____.', exp: 'Přejatá slova píšeme podle češtiny: <b>fotbal</b>.' }, ['fotbal', 'football'], 'fotbal'),
    tMc({ id: 'D4', les: 'c1.2', topic: 'Přivlastňovací jména', q: 'Doplň: To je ____ šála.', exp: 'Šála je ženský rod, píšeme <b>matčina</b>.' }, ['matčina', 'matčin'], 'matčina'),
  ],
};

/* ───────── Modul 2 · Tvarosloví (12 b) ───────── */
const cj2: TestDef = {
  key: 'cj2', num: '2', name: 'Tvarosloví', full: 'Test z modulu Tvarosloví', col: '#DC2626', min: 20, note: note(12), fixed: false,
  tasks: [
    tMc({ id: 'A', les: 'c2.1', topic: 'Slovní druhy', q: 'Ve větě „Myslí na tebe“ je slovo „myslí“:', exp: 'Říká, co někdo dělá, je to <b>sloveso</b>.' }, ['předložka', 'sloveso', 'příslovce', 'zájmeno'], 'sloveso'),
    tTxt({ id: 'B1', pts: 1, les: 'c2.2', topic: '2. pád', q: 'Ve větě <i>„Byl to dlouhý večer bez hudby a bez smíchu u babičky.“</i> vypiš podstatné jméno ve 2. pádě, které následuje po <b>prvním „bez“</b>.', exp: 'Po „bez“ je 2. pád: <b>hudby</b>.' }, ['hudby']),
    tTxt({ id: 'B2', pts: 1, les: 'c2.2', topic: '2. pád', q: 'Ve větě <i>„Byl to dlouhý večer bez hudby a bez smíchu u babičky.“</i> vypiš podstatné jméno ve 2. pádě, které následuje po <b>druhém „bez“</b>.', exp: 'Po druhém „bez“ je 2. pád: <b>smíchu</b>.' }, ['smíchu']),
    tTxt({ id: 'B3', pts: 1, les: 'c2.2', topic: '2. pád', q: 'Ve větě <i>„Byl to dlouhý večer bez hudby a bez smíchu u babičky.“</i> vypiš podstatné jméno ve 2. pádě, které následuje po <b>předložce „u“</b>.', exp: 'Po „u“ je 2. pád: <b>babičky</b>.' }, ['babičky']),
    tMc({ id: 'C1', les: 'c2.7', topic: 'Spisovné tvary', q: 'Doplň spisovný tvar: Přišel jsem se ____ kamarády.', exp: 'Spisovně <b>svými</b>, nikoli „svýma“.' }, ['svýma', 'svými'], 'svými'),
    tMc({ id: 'C2', les: 'c2.7', topic: 'Spisovné tvary', q: 'Doplň spisovný tvar: ____ nebude pršet.', exp: 'Spisovně <b>dnes</b>, nikoli „dneska“.' }, ['dneska', 'dnes'], 'dnes'),
    tMc({ id: 'D', les: 'c2.6', topic: 'Vid slovesa', q: 'Sloveso „koupit“ je:', exp: 'Děj je dokončený, je to <b>dokonavé</b> sloveso.' }, ['nedokonavé', 'dokonavé', 'neurčité', 'rozkazovací'], 'dokonavé'),
    tMc({ id: 'E', les: 'c2.1', topic: 'Homonyma', q: 'Ve větě „Myje se“ je slovo „se“:', exp: 'Je to zvratné <b>zájmeno</b>.' }, ['předložka', 'zájmeno', 'spojka', 'částice'], 'zájmeno'),
    tMc({ id: 'F', les: 'c2.5', topic: 'Zájmena', q: 'Slovo „jenž“ je zájmeno:', exp: 'Spojuje věty, je to zájmeno <b>vztažné</b>.' }, ['osobní', 'vztažné', 'tázací', 'ukazovací'], 'vztažné'),
    tMc({ id: 'G', les: 'c2.4', topic: 'Stupňování', q: 'Tvar „lepší“ je:', exp: 'lepší je <b>2. stupeň</b> od dobrý.' }, ['1. stupeň', '2. stupeň', '3. stupeň', 'základní tvar'], '2. stupeň', true),
    tMc({ id: 'H', les: 'c2.6', topic: 'Přechodníky', q: 'Přechodník přítomný od „sedět“ je:', exp: 'Správně <b>sedě</b>.' }, ['sedě', 'seděl'], 'sedě'),
    tMc({ id: 'I', les: 'c2.6', topic: 'Vid slovesa', q: 'Dokonavé sloveso k „psát“ je:', exp: 'Dokonavé je <b>napsat</b>.' }, ['napsat', 'psávat'], 'napsat'),
  ],
};

/* ───────── Modul 3 · Skladba (11 b) ───────── */
const cj3: TestDef = {
  key: 'cj3', num: '3', name: 'Skladba', full: 'Test z modulu Skladba', col: '#DC2626', min: 20, note: note(11), fixed: false,
  tasks: [
    tTxt({ id: 'A1', pts: 1, les: 'c3.1', topic: 'Skladební dvojice', q: 'Ze věty <i>„Sestra přišla pozdě.“</i> vypiš základní skladební dvojici (podmět a přísudek).', exp: 'Podmět <b>sestra</b>, přísudek <b>přišla</b>.' }, ['Sestra přišla', 'sestra přišla']),
    tTxt({ id: 'A2', pts: 1, les: 'c3.1', topic: 'Skladební dvojice', q: 'Ze věty <i>„Petr čte knihu.“</i> vypiš základní skladební dvojici (podmět a přísudek).', exp: 'Podmět <b>Petr</b>, přísudek <b>čte</b>.' }, ['Petr čte']),
    tYn({ id: 'B1', les: 'c3.3', topic: 'Souvětí', q: stmt('„Když přijdeš, zavolej mi.“ je souvětí podřadné.'), exp: 'Ano, „Když přijdeš“ je vedlejší věta.' }, 'A'),
    tYn({ id: 'B2', les: 'c3.3', topic: 'Věta jednoduchá', q: stmt('„Přišel, sedl a mlčel.“ je souvětí.'), exp: 'Ne, je to věta jednoduchá se společným podmětem.' }, 'N'),
    tYn({ id: 'B3', les: 'c3.3', topic: 'Souvětí', q: stmt('„Pes štěká a kočka spí.“ je souvětí souřadné.'), exp: 'Ano, obě věty jsou hlavní.' }, 'A'),
    tYn({ id: 'B4', les: 'c3.3', topic: 'Věta jednoduchá', q: stmt('„Můj bratr přijede zítra.“ je souvětí.'), exp: 'Ne, je to věta jednoduchá.' }, 'N'),
    tMc({ id: 'C', les: 'c3.4', topic: 'Vedlejší věty', q: 'Která věta obsahuje vedlejší větu časovou?', exp: 'Spojka <b>dokud</b> uvozuje větu časovou.' },
      ['Kdo přijde, ten dostane dárek.', 'Dokud pršelo, seděli jsme doma.', 'Přišel, aby mi pomohl.', 'Zůstali jsme, kde jsme byli.'], 'Dokud pršelo, seděli jsme doma.'),
    tMc({ id: 'D', les: 'c3.5', topic: 'Spojky', q: 'Doplň spojku: Chtěl jsem jít ven, ____ pršelo.', exp: 'Druhá věta říká opak: <b>ale</b>.' }, ['ale', 'a', 'nebo', 'proto'], 'ale'),
    tMc({ id: 'E', les: 'c3.6', topic: 'Čárky', q: 'Doplň čárky: Můj bratr který bydlí v Brně přijede zítra.', exp: 'Vsuvka se dává mezi čárky.' },
      ['Můj bratr, který bydlí v Brně, přijede zítra.', 'Můj bratr který bydlí, v Brně přijede zítra.', 'Můj bratr, který bydlí v Brně přijede zítra.'], 'Můj bratr, který bydlí v Brně, přijede zítra.'),
    tMc({ id: 'F', les: 'c3.6', topic: 'Přímá a nepřímá řeč', q: 'Přeměň na nepřímou řeč: Ptala se: „Přijdeš?“ → Ptala se, jestli ____.', exp: 'Z „ty“ se stane „já“: <b>přijdu</b>.' }, ['přijdu', 'přijdeš'], 'přijdu'),
    tMc({ id: 'G', les: 'c3.5', topic: 'Významové poměry', q: 'Ve větě „Nejen že přišel, ale i zpíval“ je poměr:', exp: 'Pár <b>nejen – ale i</b> tvoří poměr stupňovací.' }, ['odporovací', 'stupňovací', 'vylučovací', 'důsledkový'], 'stupňovací'),
    tMc({ id: 'H', les: 'c3.2', topic: 'Větné členy', q: 'Ve větě „Přišel do Prahy“ je „do Prahy“:', exp: 'Ptáme se: kam přišel? Je to <b>příslovečné určení místa</b>.' }, ['předmět', 'příslovečné určení místa', 'přívlastek', 'přístavek'], 'příslovečné určení místa'),
    tMc({ id: 'I', les: 'c3.2', topic: 'Přívlastek', q: 'Ve spojení „nový dům“ je „nový“ přívlastek:', exp: 'Shoduje se s „dům“, je <b>shodný</b>.' }, ['shodný', 'neshodný'], 'shodný'),
  ],
};

export const CZ_TESTS: Record<string, TestDef> = { cj1, cj2, cj3 };
export const CZ_MODULE_TEST: Record<string, string> = { '1': 'cj1', '2': 'cj2', '3': 'cj3' };
