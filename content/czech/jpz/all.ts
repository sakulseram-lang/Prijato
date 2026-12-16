// Celé testy z češtiny podle stavby JPZ (Cermat): vstupní test a testy nanečisto. Jen server.
import type { TestDef } from '@/lib/engine/grade';
import { CJ_VSTUP } from './vstup';
import { CJN1 } from './n01';

export const CJ_JPZ: Record<string, TestDef> = Object.fromEntries([CJ_VSTUP, CJN1].map((t) => [t.key, t]));
