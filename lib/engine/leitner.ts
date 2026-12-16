// Leitnerovy krabičky, denní plán a série. Port z prototypu (skill, skillUpd, dailyPlan, streak*).
// Čisté funkce bez stavu: vstup a výstup jsou data, ukládání řeší server.

export const INTERVALS = [0, 1, 2, 4, 7, 14] as const; // dny do dalšího opakování podle krabičky 0–5

export type SkillState = { box: number; due: number; seen: number; ok: number; lvl?: 'L' | 'S' | 'T'; good?: number; bad?: number; upDay?: number };
export type Streak = { last: number; n: number };
export type PlanItem = { id: string; why: 'nejde ti' | 'nové' | 'opakování'; for?: string }; // for: lekce, jejíž základ tím nejdřív ověřujeme

/** Číslo dne (dny od 1. 1. 1970) podle kalendářního data v dané časové zóně. Server běží v UTC, žák v Praze. */
export function dayNo(at: Date | number = Date.now(), timeZone = 'Europe/Prague'): number {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(at);
  const [y, m, d] = parts.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 864e5);
}

export const newSkill = (today: number): SkillState => ({ box: 0, due: today, seen: 0, ok: 0 });

/** Po odpovědi: správně = krabička +1 (max 5), špatně = zpět na 1. Vrací nový stav. */
export function updateSkill(s: SkillState, ok: boolean, today: number): SkillState {
  const box = ok ? Math.min(5, s.box + 1) : 1;
  return { ...s, box, due: today + INTERVALS[box], seen: s.seen + 1, ok: s.ok + (ok ? 1 : 0) };
}

/** 0 = nezačato, 1 = nejde, 2–3 = učíš se, 4–5 = umíš */
export const skillLevel = (s: SkillState): number => (s.seen ? Math.max(1, s.box) : 0);

/** Denní dávka až 8 úloh: slabá a splatná témata, nová, pár opakování. */
export function dailyPlan(
  lessonIds: string[],
  skills: Record<string, SkillState | undefined>,
  stepsDone: Record<string, number | undefined>,
  today: number,
): PlanItem[] {
  const plan: PlanItem[] = [];
  const st = lessonIds.map((id) => ({ id, s: skills[id] ?? newSkill(today), studied: (stepsDone[id] ?? 0) > 0 }));
  // 1) co ti nejde a je na řadě: nejslabší napřed, slabá témata dvakrát
  const due = st.filter((x) => x.s.seen && x.s.due <= today && x.s.box < 4).sort((a, b) => a.s.box - b.s.box);
  due.forEach((x) => {
    plan.push({ id: x.id, why: x.s.box <= 1 && x.s.ok < x.s.seen ? 'nejde ti' : 'opakování' });
    if (x.s.box <= 1 && x.s.ok < x.s.seen) plan.push({ id: x.id, why: 'nejde ti' });
  });
  // 2) nové téma: nejdřív prošlé lekce, pak pořadí kurzu
  const fresh = st.filter((x) => !x.s.seen).sort((a, b) => Number(b.studied) - Number(a.studied));
  fresh.slice(0, 2).forEach((x) => plan.push({ id: x.id, why: 'nové' }));
  // 3) občas něco, co už umíš
  st.filter((x) => x.s.box >= 4)
    .sort((a, b) => a.s.due - b.s.due)
    .slice(0, 2)
    .forEach((x) => plan.push({ id: x.id, why: 'opakování' }));
  // doplň nejslabšími do 8
  const weak = st.filter((x) => x.s.seen).sort((a, b) => a.s.box - b.s.box);
  let k = 0;
  while (plan.length < 8 && (weak.length || fresh.length)) {
    const x = weak.length ? weak[k % weak.length] : fresh[(k + 2) % fresh.length];
    plan.push({ id: x.id, why: !x.s.seen ? 'nové' : x.s.box <= 1 && x.s.ok < x.s.seen ? 'nejde ti' : 'opakování' });
    if (++k > 40) break;
  }
  return plan.slice(0, 8);
}

/** Série dní po sobě. Vrací nový stav; volat po splnění denního procvičování. */
export function touchStreak(s: Streak | undefined, today: number): Streak {
  const cur = s ?? { last: 0, n: 0 };
  if (cur.last === today) return cur;
  return { n: cur.last === today - 1 ? cur.n + 1 : 1, last: today };
}
export const streakLength = (s: Streak | undefined, today: number): number => (s && (s.last === today || s.last === today - 1) ? s.n : 0);
export const doneToday = (s: Streak | undefined, today: number): boolean => !!s && s.last === today;
