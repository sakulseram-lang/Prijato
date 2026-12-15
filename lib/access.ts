import 'server-only';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { isFreeLesson, paywallOn } from '@/lib/access-rules';

export type Subject = 'ma' | 'cz';
export type Access = { ok: boolean; loggedIn: boolean };


/** Smí přihlášený uživatel číst placený obsah předmětu? Rozhoduje databáze (funkce entitled), ne prohlížeč. */
export async function hasPackage(subject: Subject): Promise<Access> {
  if (!paywallOn()) return { ok: true, loggedIn: false };
  if (!authConfigured()) return { ok: false, loggedIn: false };
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { ok: false, loggedIn: false };
  const { data } = await sb.rpc('entitled', { sub: subject });
  return { ok: data === true, loggedIn: true };
}

export async function canViewLesson(id: string, subject: Subject): Promise<Access> {
  if (!paywallOn() || isFreeLesson(id)) return { ok: true, loggedIn: false };
  return hasPackage(subject);
}
