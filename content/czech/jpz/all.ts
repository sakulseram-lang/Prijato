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
import { CJN8 } from './n08';
import { CJN9 } from './n09';
import { CJN10 } from './n10';
import { CJN11 } from './n11';
import { CJN12 } from './n12';
import { CJN13 } from './n13';
import { CJN14 } from './n14';
import { CJN15 } from './n15';
import { CJN16 } from './n16';
import { CJN17 } from './n17';
import { CJN18 } from './n18';
import { CJN19 } from './n19';
import { CJN20 } from './n20';
import { CJN21 } from './n21';
import { CJN22 } from './n22';
import { CJN23 } from './n23';

const BASE = [CJ_VSTUP, CJN1, CJN2, CJN3, CJN4, CJN5, CJN6, CJN7, CJN8, CJN9, CJN10, CJN11, CJN12, CJN13, CJN14, CJN15, CJN16, CJN17, CJN18, CJN19, CJN20, CJN21, CJN22, CJN23];

export const CJ_JPZ: Record<string, TestDef> = Object.fromEntries(BASE.map((t) => [t.key, t]));
