import { NextResponse } from 'next/server';
import { supabaseServer, authConfigured } from '@/lib/supabase/server';
import { invitationEmail } from '@/lib/mail/templates';
import { sendMail } from '@/lib/mail/send';

// Po vytvoření pozvánky (rpc invite_by_email) pošle druhé straně e-mail. Posílá se jen na adresu, kterou přihlášený uživatel
// opravdu pozval (čekající pozvánka v jeho řádcích). Odpověď nikdy neprozradí, zda adresa už má účet.
export async function POST(req: Request) {
  if (!authConfigured()) return NextResponse.json({ ok: false }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { email?: unknown } | null;
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!email || email.length > 200) return NextResponse.json({ ok: false }, { status: 400 });
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ ok: false }, { status: 401 });
  const { data: link } = await sb.from('guardian_links').select('id, initiated_by').eq('invited_email', email).eq('state', 'pending')
    .order('created_at', { ascending: false }).limit(1).maybeSingle();
  if (!link) return NextResponse.json({ ok: false }, { status: 404 });
  const { data: prof } = await sb.from('profiles').select('name').eq('id', user.id).maybeSingle();
  const sent = await sendMail(email, invitationEmail(prof?.name ?? '', link.initiated_by === 'parent' ? 'rodic' : 'zak', email));
  return NextResponse.json({ ok: sent });
}
