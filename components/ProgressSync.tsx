'use client';
import { useEffect } from 'react';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { getProgress, hydrateProgress, onProgressWrite, resetProgress, type Progress } from '@/lib/client/progress';
import { decideSync } from '@/lib/client/progress-merge';

/** Drží pokrok přihlášeného žáka na serveru (tabulka progress). Bez přihlášení nedělá nic, pokrok zůstává v prohlížeči. */
export function ProgressSync() {
  useEffect(() => {
    if (!authConfigured()) return;
    const sb = supabaseBrowser();
    let off: (() => void) | undefined, timer: ReturnType<typeof setTimeout> | undefined, uid: string | undefined;
    const push = async (p: Progress) => { if (uid) await sb.from('progress').upsert({ user_id: uid, data: { ...p, _uid: uid } }); };
    (async () => {
      const { data: { user } } = await sb.auth.getUser();
      if (!user) return;
      uid = user.id;
      const { data: row } = await sb.from('progress').select('data').eq('user_id', uid).maybeSingle();
      const server = (row?.data ?? null) as Partial<Progress> | null, local = getProgress();
      const act = decideSync(local, server, uid);
      if (act === 'pull') hydrateProgress({ ...(server as Progress), _uid: uid });
      else {
        if (local._uid && local._uid !== uid) resetProgress(); // cizí místní pokrok, na serveru nic: začni čistě
        hydrateProgress({ ...getProgress(), _uid: uid });
        if (act === 'push') await push(getProgress());
      }
      off = onProgressWrite((p) => { clearTimeout(timer); timer = setTimeout(() => push(p), 1500); });
    })();
    return () => { off?.(); clearTimeout(timer); };
  }, []);
  return null;
}
