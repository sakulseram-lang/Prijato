import type { Progress } from '@/lib/client/progress';

/** Má žák nějaký pokrok? (prázdný objekt ze serveru nebo nový prohlížeč = ne) */
export const hasProgress = (p: Partial<Progress> | null | undefined): boolean =>
  !!p && (Object.keys(p.steps ?? {}).length > 0 || Object.keys(p.skills ?? {}).length > 0 || Object.keys(p.results ?? {}).length > 0 || Object.keys(p.scores ?? {}).length > 0 || (p.goal?.schools?.length ?? 0) > 0);

export type SyncAction = 'push' | 'pull' | 'none';

/**
 * Při přihlášení rozhodne, co s pokrokem.
 * - místní pokrok patří jinému účtu: vždy server (cizí data se nepřenášejí),
 * - na serveru nic není: nahraj místní (první přihlášení po učení bez účtu),
 * - jinak vyhrává novější verze podle `_at`.
 */
export function decideSync(local: Partial<Progress>, server: Partial<Progress> | null, uid: string): SyncAction {
  if (local._uid && local._uid !== uid) return hasProgress(server) ? 'pull' : 'none';
  if (!hasProgress(server)) return hasProgress(local) ? 'push' : 'none';
  if (!hasProgress(local)) return 'pull';
  const l = local._at ?? 0, s = server?._at ?? 0;
  return s > l ? 'pull' : s < l ? 'push' : 'none';
}
