import { NextResponse } from 'next/server';
import { getAccess } from '@/lib/access';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';

// Jen nápověda pro vzhled (zámečky, nabídky, menu rodiče). Skutečná kontrola je vždy na serveru u samotného obsahu.
export const dynamic = 'force-dynamic';
export async function GET() {
  const a = await getAccess();
  let role: 'zak' | 'rodic' | null = null;
  let name = '';
  if (authConfigured()) {
    const sb = await supabaseServer();
    const { data: { user } } = await sb.auth.getUser();
    if (user) { const pr = (await sb.from('profiles').select('role, name').eq('id', user.id).single()).data; role = (pr?.role as 'zak' | 'rodic') ?? null; name = pr?.name || (user.email ?? '').split('@')[0]; }
  }
  return NextResponse.json({ ...a, loggedIn: a.loggedIn || !!role, role, name }, { headers: { 'Cache-Control': 'private, no-store' } });
}
