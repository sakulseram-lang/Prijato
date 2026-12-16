// Celé testy z češtiny podle stavby JPZ (Cermat): vstupní test a testy nanečisto. Jen server.
import type { TestDef } from '@/lib/engine/grade';
import { CJ_VSTUP } from './vstup';

export const CJ_JPZ: Record<string, TestDef> = Object.fromEntries([CJ_VSTUP].map((t) => [t.key, t]));
