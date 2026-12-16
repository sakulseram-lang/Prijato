// Lekce 3.3 Převody jednotek: délka, hmotnost, objem, obsah, čas, rychlost. Desetinná čísla (n/d), ověřeno nezávislým výpočtem.
import { N, YN, MC, lesson, S3, dc, ch } from '../kit';
import type { Rng } from '../types';

const { L, S, T, list } = lesson('3.3');
const PREV = (r: Rng) => r.pick(['Převeďte', 'Přepočítejte', 'Vyjádřete']);
/** Hodnota v desetinách a setinách → text. */
const t1 = (v: number) => dc(v, 1), t2 = (v: number) => dc(v, 2);

// ---------- LEHKÉ ----------
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} m na cm.`, a * 100, 1, S3('1 m = 100 cm.', `${a} · 100`, `${a * 100} cm.`), `${a}*100`, 'cm'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} km na m.`, a * 1000, 1, S3('1 km = 1000 m.', `${a} · 1000`, `${a * 1000} m.`), `${a}*1000`, 'm'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} kg na g.`, a * 1000, 1, S3('1 kg = 1000 g.', `${a} · 1000`, `${a * 1000} g.`), `${a}*1000`, 'g'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} l na ml.`, a * 1000, 1, S3('1 l = 1000 ml.', `${a} · 1000`, `${a * 1000} ml.`), `${a}*1000`, 'ml'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} h na min.`, a * 60, 1, S3('1 h = 60 min.', `${a} · 60`, `${a * 60} min.`), `${a}*60`, 'min'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a * 100} cm na m.`, a, 1, S3('100 cm = 1 m.', `${a * 100} : 100`, `${a} m.`), `${a * 100}/100`, 'm'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a * 1000} g na kg.`, a, 1, S3('1000 g = 1 kg.', `${a * 1000} : 1000`, `${a} kg.`), `${a * 1000}/1000`, 'kg'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a * 60} min na h.`, a, 1, S3('60 min = 1 h.', `${a * 60} : 60`, `${a} h.`), `${a * 60}/60`, 'h'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} dm na cm.`, a * 10, 1, S3('1 dm = 10 cm.', `${a} · 10`, `${a * 10} cm.`), `${a}*10`, 'cm'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} cm na mm.`, a * 10, 1, S3('1 cm = 10 mm.', `${a} · 10`, `${a * 10} mm.`), `${a}*10`, 'mm'); });
L((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} min na s.`, a * 60, 1, S3('1 min = 60 s.', `${a} · 60`, `${a * 60} s.`), `${a}*60`, 's'); });
L((r) => { const a = r.int(1, 60), b = r.int(1, 90); return MC(r, `Kolik cm je ${a} m?`.replace(/.*/, `Kolik metrů je ${a * 100} cm?`), String(a), [a * 10, a * 1000, a + 1].map(String), S3('100 cm = 1 m.', `${a * 100} : 100`, `Správně je ${a}.`), `${a}`); void b; });

// ---------- STŘEDNÍ ----------
S((r) => { const a = r.int(1, 999); return N(`${PREV(r)}: ${t1(a)} m na cm.`, a * 10, 1, S3('1 m = 100 cm.', `${t1(a)} · 100`, `${a * 10} cm.`), `${ch(a, 1)}*100`, 'cm'); });
S((r) => { const a = r.int(1, 9999); return N(`${PREV(r)}: ${a} g na kg.`, a, 1000, S3('1000 g = 1 kg.', `${a} : 1000`, `${dc(a, 3)} kg.`), `${a}/1000`, 'kg'); });
S((r) => { const a = r.int(1, 999); return N(`${PREV(r)}: ${a} cm na m.`, a, 100, S3('100 cm = 1 m.', `${a} : 100`, `${t2(a)} m.`), `${a}/100`, 'm'); });
S((r) => { const a = r.int(1, 999); return N(`${PREV(r)}: ${t2(a)} km na m.`, a * 10, 1, S3('1 km = 1000 m.', `${t2(a)} · 1000`, `${a * 10} m.`), `${ch(a, 2)}*1000`, 'm'); });
S((r) => { const a = r.int(1, 90), b = r.int(1, 59); return N(`${PREV(r)}: ${a} h ${b} min na minuty.`, a * 60 + b, 1, S3(`${a} h = ${a * 60} min`, `${a * 60} + ${b}`, `${a * 60 + b} min.`), `${a}*60+${b}`, 'min'); });
S((r) => { const a = r.int(1, 90), b = r.int(1, 59); return N(`${PREV(r)}: ${a * 60 + b} min na hodiny (celé hodiny a zbytek): kolik minut je zbytek?`.replace(/.*/, `Film trvá ${a * 60 + b} minut. Kolik minut zbyde po odečtení celých hodin?`), b, 1, S3('Vyděl 60 se zbytkem.', `${a * 60 + b} = ${a} · 60 + ${b}`, `Zbyde ${b} min.`), `${a * 60 + b}-${a}*60`, 'min'); });
S((r) => { const a = r.int(1, 30), b = r.int(1, 99); return N(`${PREV(r)}: ${a} m ${b} cm na cm.`, a * 100 + b, 1, S3(`${a} m = ${a * 100} cm`, `${a * 100} + ${b}`, `${a * 100 + b} cm.`), `${a}*100+${b}`, 'cm'); });
S((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} dm² na cm².`, a * 100, 1, S3('1 dm² = 100 cm².', `${a} · 100`, `${a * 100} cm².`), `${a}*100`, 'cm²'); });
S((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} m² na dm².`, a * 100, 1, S3('1 m² = 100 dm².', `${a} · 100`, `${a * 100} dm².`), `${a}*100`, 'dm²'); });
S((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} dm³ na l.`, a, 1, S3('1 dm³ = 1 l.', `${a} dm³`, `${a} l.`), `${a}`, 'l'); });
S((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} l na cm³.`, a * 1000, 1, S3('1 l = 1 dm³ = 1000 cm³.', `${a} · 1000`, `${a * 1000} cm³.`), `${a}*1000`, 'cm³'); });
S((r) => { const a = r.int(2, 90); return N(`Auto jede rychlostí ${a * 18} km/h. Kolik m/s to je?`, a * 5, 1, S3('Vyděl 3,6.', `${a * 18} : 3,6`, `${a * 5} m/s.`), `${a * 18}/3.6`, 'm/s'); });
S((r) => { const a = r.int(1, 99); return N(`${PREV(r)}: ${a} t na kg.`, a * 1000, 1, S3('1 t = 1000 kg.', `${a} · 1000`, `${a * 1000} kg.`), `${a}*1000`, 'kg'); });
S((r) => { const a = r.int(1, 90); return N(`${PREV(r)}: ${a} ha na m². (1 ha = 10 000 m²)`, a * 10000, 1, S3('1 ha = 10 000 m².', `${a} · 10 000`, `${a * 10000} m².`), `${a}*10000`, 'm²'); });

// ---------- TĚŽKÉ ----------
T((r) => { const a = r.int(2, 20), b = r.int(1, 99), d = r.int(1, 9); return N(`Sečtěte a vyjádřete v cm: ${a} m ${b} cm + ${d} dm.`, a * 100 + b + d * 10, 1, S3(`${a} m ${b} cm = ${a * 100 + b} cm`, `${d} dm = ${d * 10} cm`, `Součet: ${a * 100 + b + d * 10} cm.`), `${a}*100+${b}+${d}*10`, 'cm'); });
T((r) => { const a = r.int(2, 20), b = r.int(100, 999); return N(`Sečtěte a vyjádřete v kg: ${a} kg a ${b} g.`, a * 1000 + b, 1000, S3(`${b} g = ${dc(b, 3)} kg`, `${a} + ${dc(b, 3)}`, `Součet: ${dc(a * 1000 + b, 3)} kg.`), `${a}+${b}/1000`, 'kg'); });
T((r) => { const a = r.int(2, 30), b = r.int(100, 999); return N(`Pytel má ${a} kg ${b} g. Odebereme z něj 500 g. Kolik gramů zbude?`, a * 1000 + b - 500, 1, S3(`${a} kg ${b} g = ${a * 1000 + b} g`, `${a * 1000 + b} − 500`, `Zbude ${a * 1000 + b - 500} g.`), `${a}*1000+${b}-500`, 'g'); });
T((r) => { const v = r.int(2, 20) * 10, t = r.int(1, 6); return N(`Auto jede stálou rychlostí ${v * 6} km/h. Kolik km ujede za ${t * 10} minut?`, v * t, 1, S3(`${t * 10} min = ${t}/6 h`, `${v * 6} · ${t}/6`, `Ujede ${v * t} km.`), `${v * 6}*${t * 10}/60`, 'km'); });
T((r) => { const a = r.int(2, 90); return N(`Cyklista jede ${a * 6} km za hodinu. Kolik metrů ujede za 1 minutu?`, a * 100, 1, S3(`${a * 6} km = ${a * 6000} m`, `${a * 6000} : 60`, `${a * 100} m.`), `${a * 6}*1000/60`, 'm'); });
T((r) => { const a = r.int(2, 90); return N(`Kolik cm³ je ${a} m³? (1 m³ = 1 000 000 cm³)`, a * 1000000, 1, S3('1 m = 100 cm, takže 1 m³ = 100³ cm³.', `${a} · 1 000 000`, `${a * 1000000} cm³.`), `${a}*1000000`, 'cm³'); });
T((r) => { const a = r.int(1, 30); return N(`Bazén má objem ${a} m³. Kolik litrů vody se do něj vejde?`, a * 1000, 1, S3('1 m³ = 1000 l.', `${a} · 1000`, `${a * 1000} l.`), `${a}*1000`, 'l'); });
T((r) => { const a = r.int(2, 90) * 5; return N(`Kolik kg je ${a} g + ${a} g + ${a} g? Zapište jako celé gramy.`.replace(/.*/, `Tři balíčky po ${a} g. Kolik g mají dohromady?`), 3 * a, 1, S3('Součin.', `3 · ${a}`, `${3 * a} g.`), `3*${a}`, 'g'); });
T((r) => { const a = r.int(2, 90); return N(`Rychlost ${a * 36} km/h. Kolik m/s to je?`, a * 10, 1, S3('km/h : 3,6 = m/s', `${a * 36} : 3,6`, `${a * 10} m/s.`), `${a * 36}/3.6`, 'm/s'); });
T((r) => { const a = r.int(2, 90); return N(`Rychlost ${a * 5} m/s. Kolik km/h to je?`, a * 18, 1, S3('m/s · 3,6 = km/h', `${a * 5} · 3,6`, `${a * 18} km/h.`), `${a * 5}*3.6`, 'km/h'); });
T((r) => { const a = r.int(2, 90), k = r.int(2, 9); return YN(`Je ${a * k} cm větší než ${a} dm × ${k}… porovnejte: ${a * k} dm a ${a * k * 10} cm. Jsou stejné?`.replace(/.*/, `Jsou ${a * k} dm a ${a * k * 10} cm stejná délka?`), true, S3('1 dm = 10 cm.', `${a * k} · 10`, 'Ano, jsou stejné.'), `${a * k}*10==${a * k * 10}`); });
T((r) => { const a = r.int(1, 99), b = r.int(1, 9); return N(`Do nádoby se vejde ${a} l. Kolik sklenic o objemu ${b * 2} dl se z ní naplní? (Neděliteli: napište celý počet; 1 l = 10 dl.)`.replace(/.*/, `Z ${a * b} l džusu se plní sklenice po ${b * 2} dl. Kolik sklenic se naplní? (1 l = 10 dl)`), a * 5, 1, S3(`${a * b} l = ${a * b * 10} dl`, `${a * b * 10} : ${b * 2}`, `Naplní se ${a * 5} sklenic.`), `${a * b}*10/${b * 2}`); });
T((r) => { const a = r.int(2, 20), b = r.int(2, 9); return N(`Obdélník má strany ${a} dm a ${b * 10} cm. Kolik cm² má obsah?`, a * 10 * b * 10, 1, S3(`${a} dm = ${a * 10} cm`, `${a * 10} · ${b * 10}`, `Obsah: ${a * b * 100} cm².`), `${a}*10*${b}*10`, 'cm²'); });
T((r) => { const a = r.int(1, 9), b = r.int(1, 59); return N(`Film začal v 18:${String(b).padStart(2, '0')} a trval ${a} h. Kolik minut po půlnoci… Kolik minut je ${a} h ${b} min celkem?`.replace(/.*/, `Kolik minut je ${a} h ${b} min celkem?`), a * 60 + b, 1, S3(`${a} h = ${a * 60} min`, `${a * 60} + ${b}`, `${a * 60 + b} min.`), `${a}*60+${b}`, 'min'); });

export const ZADANI_3_3 = list;
