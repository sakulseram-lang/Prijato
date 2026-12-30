import { redirect } from 'next/navigation';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';
import { AccountPanel, type LinkRow, type Invite, type Plan } from '@/components/AccountPanel';
import { NoAuth } from '@/components/NoAuth';

export const metadata = { title: 'Účet – Přijato' };

const PLATBA: Record<string, string> = {
  ok: 'Zaplaceno, děkujeme. Balíček je odemčený.',
  ne: 'Platba neproběhla. Zkusit ji můžete znovu v ceníku.',
  ceka: 'Platba se ještě zpracovává. Balíček se odemkne sám, jakmile ji banka potvrdí.',
};

export default async function Ucet({ searchParams }: { searchParams: Promise<{ platba?: string }> }) {
  const zprava = PLATBA[(await searchParams).platba ?? ''];
  if (!authConfigured()) return <NoAuth />;
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/prihlaseni');

  await supabase.rpc('claim_my_purchase_links'); // propojení z koupě (rodiče uvedení při platbě) se založí při prvním přihlášení dítěte
  // Dotazy, které na sobě nezávisí, běží naráz (dřív šly za sebou a stránka se načítala dlouho).
  const [{ data: me }, { data: links }, { data: invites }, { data: sub }] = await Promise.all([
    supabase.from('profiles').select('id, role, name, under_15, news_opt_in, created_at').eq('id', user.id).single(),
    supabase.from('guardian_links').select('id, parent_id, child_id, state, invited_email, initiated_by').neq('state', 'revoked'),
    supabase.rpc('my_pending_invites'),
    supabase.rpc('my_subscription').maybeSingle(), // balíček podle účtu i podle e-mailu, na který rodič platil
  ]);
  if (!me) redirect('/prihlaseni');
  // Rodič nemá balíček sám pro sebe: ukážeme ten, který zaplatil (patří dítěti).
  const paid = me.role === 'rodic' && !sub ? (await supabase.from('subscriptions').select('plan, valid_until').eq('payer_id', user.id).eq('status', 'active').gte('valid_until', new Date().toISOString().slice(0, 10)).order('paid_at', { ascending: false }).limit(1).maybeSingle()).data : null;

  const otherIds = (links ?? []).flatMap((l) => [l.parent_id, l.child_id]).filter((x): x is string => !!x && x !== me.id);
  const { data: people } = otherIds.length ? await supabase.from('profiles').select('id, name, under_15').in('id', otherIds) : { data: [] };
  const rows: LinkRow[] = await Promise.all((links ?? []).map(async (l) => {
    const otherId = me.role === 'rodic' ? l.child_id : l.parent_id;
    const p = (people ?? []).find((x) => x.id === otherId);
    const consent = me.role === 'rodic' && l.state === 'active' && otherId && p?.under_15
      ? !!(await supabase.rpc('has_parent_consent', { child: otherId })).data : null; // null = souhlas se nevyžaduje
    return { id: l.id, state: l.state, otherId: otherId ?? null, name: p?.name ?? '', invitedEmail: l.invited_email, needsConsent: consent === false };
  }));

  return <>{zprava && <p className="card" role="status" style={{ margin: '16px 0 0', padding: '16px 20px', fontWeight: 700 }}>{zprava}</p>}<AccountPanel me={{ name: me.name, role: me.role, email: user.email ?? '', since: me.created_at, news: me.news_opt_in }} links={rows} invites={(invites ?? []) as unknown as Invite[]} plan={((sub ?? paid) ?? null) as Plan} /></>;
}
