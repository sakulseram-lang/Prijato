// Úroveň zadání (L/S/T) u každé dovednosti. Box (Leitner) říká KDY se téma ukáže, úroveň JAK těžké bude.
import { LEVELS, LEVEL_LIMIT, type Level } from '../daily/types';

export type LevelState = { lvl: Level; good: number; bad: number; upDay: number };
export const NEW_LEVEL: LevelState = { lvl: 'L', good: 0, bad: 0, upDay: -1e9 };

/**
 * Po odpovědi:
 * - 3 správné po sobě v časovém limitu → o úroveň výš (nejvýš T), nový skok nejdřív po 2 dnech,
 * - 2 špatné po sobě → o úroveň níž (nejníž L),
 * - správně, ale pomalu nebo s nápovědou → úroveň se nemění (řada správných se přeruší).
 */
export function updateLevel(s: Partial<LevelState> | undefined, ok: boolean, sec: number, today: number, hinted = false): LevelState {
  let { lvl, good, bad, upDay } = { ...NEW_LEVEL, ...s };
  const i = LEVELS.indexOf(lvl);
  if (!ok) {
    good = 0; bad += 1;
    if (bad >= 2) { lvl = LEVELS[Math.max(0, i - 1)]; bad = 0; }
  } else if (hinted || sec > LEVEL_LIMIT[lvl]) {
    good = 0; bad = 0;
  } else {
    bad = 0; good = Math.min(3, good + 1);
    if (good >= 3 && i < LEVELS.length - 1 && today - upDay >= 2) { lvl = LEVELS[i + 1]; good = 0; upDay = today; }
  }
  return { lvl, good, bad, upDay };
}
