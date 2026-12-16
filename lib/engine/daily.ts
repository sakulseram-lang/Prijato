// Denní dávka: VŽDY přesně 8 příkladů. Nejvýš 2 z jedné lekce, dvě příklady téže lekce nikdy za sebou.
import { newSkill, type PlanItem, type SkillState } from './leitner';
import prereqData from '../../content/data/prereq.json';

/** Návaznost lekcí: lekce → lekce, na kterých stojí (např. rovnice stojí na algebraických výrazech). */
export const PREREQ = prereqData as Record<string, string[]>;

/** Základ „umí“: aspoň jednou správně a zatím žádná chyba, nebo druhá krabička a víc a aspoň polovina správně. */
export const isKnown = (s: SkillState | undefined): boolean => !!s && s.seen > 0 && ((s.box >= 2 && s.ok * 2 >= s.seen) || (s.box >= 1 && s.ok === s.seen));

/** První základ, který žák ještě neumí (nejhlouběji na začátku řetězu). Když má všechny základy, vrátí null. */
export function blocker(id: string, skills: Record<string, SkillState | undefined>, ids: ReadonlySet<string>, prereq: Record<string, string[]> = PREREQ, path: Set<string> = new Set()): string | null {
  if (path.has(id)) return null;
  path.add(id);
  for (const p of prereq[id] ?? []) {
    if (!ids.has(p) || isKnown(skills[p])) continue;
    return blocker(p, skills, ids, prereq, path) ?? p;
  }
  return null;
}

export const BATCH = 8;

/** Nejde ti = poslední odpověď byla špatně (chyba vrací na krabičku 1). Správně zodpovězené téma je jen „opakování“. */
export const isWeak = (s: SkillState | undefined): boolean => !!s && s.seen > 0 && s.box <= 1 && s.ok < s.seen;
const whyOf = (s: SkillState): PlanItem['why'] => (!s.seen ? 'nové' : isWeak(s) ? 'nejde ti' : 'opakování');

export function dailyPlan8(lessonIds: string[], skills: Record<string, SkillState | undefined>, stepsDone: Record<string, number | undefined>, today: number, size = BATCH, prereq: Record<string, string[]> = PREREQ): PlanItem[] {
  const st = lessonIds.map((id, k) => ({ id, k, s: skills[id] ?? newSkill(today), studied: (stepsDone[id] ?? 0) > 0 }));
  const cand: PlanItem[] = [];
  // 1) co ti nejde a je na řadě (nejslabší napřed); nejslabší dvakrát
  const due = st.filter((x) => x.s.seen && x.s.due <= today && x.s.box < 4).sort((a, b) => a.s.box - b.s.box || a.s.due - b.s.due);
  due.forEach((x) => { cand.push({ id: x.id, why: whyOf(x.s) }); if (isWeak(x.s)) cand.push({ id: x.id, why: 'nejde ti' }); });
  // 2) nové (nejvýš 2): nejdřív prošlé lekce, pak pořadí kurzu
  const fresh = st.filter((x) => !x.s.seen).sort((a, b) => Number(b.studied) - Number(a.studied) || a.k - b.k);
  fresh.slice(0, 2).forEach((x) => cand.push({ id: x.id, why: 'nové' }));
  // 3) opakování (2): co umíš, podle nejstaršího termínu
  const strong = st.filter((x) => x.s.box >= 4).sort((a, b) => a.s.due - b.s.due);
  strong.slice(0, 2).forEach((x) => cand.push({ id: x.id, why: 'opakování' }));
  // 4) doplnění: nejslabší dovednosti, pak další nové, pak zbytek
  st.filter((x) => x.s.seen && x.s.box < 4).sort((a, b) => a.s.box - b.s.box || a.s.due - b.s.due).forEach((x) => cand.push({ id: x.id, why: whyOf(x.s) }));
  fresh.slice(2).forEach((x) => cand.push({ id: x.id, why: 'nové' }));
  strong.slice(2).forEach((x) => cand.push({ id: x.id, why: 'opakování' }));

  // návaznost: lekci nenabídneme, dokud žák neumí její základy. Místo ní přijde první základ, který neumí (nejdřív ověřit, pak stavět dál).
  const idSet = new Set(lessonIds);
  const ordered = cand.map((c): PlanItem => { const b = blocker(c.id, skills, idSet, prereq); return b ? { id: b, why: whyOf(skills[b] ?? newSkill(today)), for: c.id } : c; });
  const count: Record<string, number> = {}, pick: PlanItem[] = [];
  for (const c of ordered) { if (pick.length >= size) break; if ((count[c.id] ?? 0) >= 2) continue; count[c.id] = (count[c.id] ?? 0) + 1; pick.push(c); }
  for (let k = 0; pick.length < size && st.length && k < size * 4; k++) { // málo lekcí (např. v testu): doplnit, ať je jich vždy 8
    const x = st[k % st.length], b = blocker(x.id, skills, idSet, prereq), y = b ? { id: b, s: skills[b] ?? newSkill(today) } : x; pick.push({ id: y.id, why: whyOf(y.s), ...(b ? { for: x.id } : {}) });
  }
  // pořadí: dvě stejné lekce za sebou nikdy (když jde)
  const out: PlanItem[] = [], rest = [...pick];
  while (rest.length) {
    let j = rest.findIndex((x) => x.id !== out[out.length - 1]?.id);
    if (j < 0) j = 0;
    out.push(rest.splice(j, 1)[0]);
  }
  return out.slice(0, size);
}
