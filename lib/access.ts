import 'server-only';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { isFreeLesson, isOpenLesson, meets, paywallOn, testNeed, type Need } from '@/lib/access-rules';

export type Subject = 'ma' | 'cz';
export type Access = { ok: boolean; loggedIn: boolean; needsLogin?: boolean };
export type Has = { paywall: boolean; loggedIn: boolean; ma: boolean; cz: boolean };

/** Co má přihlášený uživatel odemčeno? Rozhoduje databáze (funkce entitled), ne prohlížeč. Bez zámků je odemčeno vše. */
export async function getAccess(): Promise<Has> {
  if (!paywallOn()) return { paywall: false, loggedIn: false, ma: true, cz: true };
  if (!authConfigured()) return { paywall: true, loggedIn: false, ma: false, cz: false };
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { paywall: true, loggedIn: false, ma: false, cz: false };
  const [ma, cz] = await Promise.all([sb.rpc('entitled', { sub: 'ma' }), sb.rpc('entitled', { sub: 'cz' })]);
  return { paywall: true, loggedIn: true, ma: ma.data === true, cz: cz.data === true };
}

export async function hasPackage(subject: Subject): Promise<Access> {
  const h = await getAccess();
  return { ok: h[subject], loggedIn: h.loggedIn };
}

export async function canViewLesson(id: string, subject: Subject): Promise<Access> {
  if (!paywallOn() || isOpenLesson(id)) return { ok: true, loggedIn: false };
  if (isFreeLesson(id)) { // zdarma, ale jen po zadání e-mailu
    const h = await getAccess();
    return h.loggedIn || !authConfigured() ? { ok: true, loggedIn: h.loggedIn } : { ok: false, loggedIn: false, needsLogin: true };
  }
  return hasPackage(subject);
}

/** Smí uživatel spustit test? Vstupní test je zdarma. */
export async function canTakeTest(key: string): Promise<Access> {
  return canNeed(testNeed(key));
}
export async function canNeed(need: Need): Promise<Access> {
  if (need === null || !paywallOn()) return { ok: true, loggedIn: false };
  const h = await getAccess();
  const ok = meets(need, h);
  return { ok, loggedIn: h.loggedIn, needsLogin: !ok && !h.loggedIn && authConfigured() };
}
