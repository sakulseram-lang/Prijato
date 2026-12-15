import { redirect } from 'next/navigation';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { ProgressView } from '@/components/ProgressView';
import { ParentOverview, type Child } from '@/components/ParentOverview';

export const metadata = { title: 'Přehled dítěte – Přijato' };

export default async function Page() {
  if (!authConfigured()) return <ProgressView parent />; // bez serveru jen data z tohoto zařízení
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/prihlaseni');
  const { data: me } = await sb.from('profiles').select('role').eq('id', user.id).single();
  if (me?.role !== 'rodic') redirect('/pokrok');
  // RLS pustí jen aktivně propojené děti: guardian_links_select a progress_select (is_guardian)
  const { data: links } = await sb.from('guardian_links').select('child_id').eq('parent_id', user.id).eq('state', 'active');
  const ids = (links ?? []).map((l) => l.child_id).filter((x): x is string => !!x);
  const [{ data: people }, { data: rows }] = ids.length
    ? await Promise.all([sb.from('profiles').select('id, name').in('id', ids), sb.from('progress').select('user_id, data').in('user_id', ids)])
    : [{ data: [] }, { data: [] }];
  const kids: Child[] = ids.map((id) => ({ id, name: people?.find((p) => p.id === id)?.name ?? '', data: rows?.find((r) => r.user_id === id)?.data ?? null }));
  return <ParentOverview kids={kids} />;
}
