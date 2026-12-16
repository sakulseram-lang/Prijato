// Celé testy z češtiny podle stavby JPZ (Cermat): vstupní test a testy nanečisto. Jen server.
import type { TestDef } from '@/lib/engine/grade';
import { CJ_VSTUP } from './vstup';
import { CJN1 } from './n01';
import { CJN2 } from './n02';
import { CJN3 } from './n03';
import { CJN4 } from './n04';
import { CJN5 } from './n05';
import { CJN6 } from './n06';
import { CJN7 } from './n07';
import { remix } from './remix';

const BASE = [CJ_VSTUP, CJN1, CJN2, CJN3, CJN4, CJN5, CJN6, CJN7];
/** Testy 8–30 jsou složené z bloků (výchozí text + úlohy) testů výše. */
const MIX = remix(BASE, 8, 30);

export const CJ_JPZ: Record<string, TestDef> = Object.fromEntries([...BASE, ...MIX].map((t) => [t.key, t]));
