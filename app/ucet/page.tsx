import { redirect } from 'next/navigation';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { AccountPanel, type LinkRow, type Invite } from '@/components/AccountPanel';
import { NoAuth } from '@/components/NoAuth';

export const metadata = { title: 'Účet – Přijato' };

export default async function Ucet() {
  if (!authConfigured()) return <NoAuth />;
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/prihlaseni');

  const { data: me } = await supabase.from('profiles').select('id, role, name, under_15').eq('id', user.id).single();
  if (!me) redirect('/prihlaseni');

  const { data: links } = await supabase.from('guardian_links').select('id, parent_id, child_id, state, invited_email, initiated_by').neq('state', 'revoked');
  const otherIds = (links ?? []).flatMap((l) => [l.parent_id, l.child_id]).filter((x): x is string => !!x && x !== me.id);
  const { data: people } = otherIds.length ? await supabase.from('profiles').select('id, name, under_15').in('id', otherIds) : { data: [] };
  const rows: LinkRow[] = await Promise.all((links ?? []).map(async (l) => {
    const otherId = me.role === 'rodic' ? l.child_id : l.parent_id;
    const p = (people ?? []).find((x) => x.id === otherId);
    const consent = me.role === 'rodic' && l.state === 'active' && otherId && p?.under_15
      ? !!(await supabase.rpc('has_parent_consent', { child: otherId })).data : null; // null = souhlas se nevyžaduje
    return { id: l.id, state: l.state, otherId: otherId ?? null, name: p?.name ?? '', invitedEmail: l.invited_email, needsConsent: consent === false };
  }));
  const { data: invites } = await supabase.rpc('my_pending_invites');

  return <AccountPanel me={{ name: me.name, role: me.role, email: user.email ?? '' }} links={rows} invites={(invites ?? []) as unknown as Invite[]} />;
}
