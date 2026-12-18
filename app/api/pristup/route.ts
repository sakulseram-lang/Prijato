import { NextResponse } from 'next/server';
import { getAccess } from '@/lib/access';
import { authConfigured, supabaseServer } from '@/lib/supabase/server';

// Jen nápověda pro vzhled (zámečky, nabídky, menu rodiče). Skutečná kontrola je vždy na serveru u samotného obsahu.
export const dynamic = 'force-dynamic';
export async function GET() {
  const a = await getAccess();
  let role: 'zak' | 'rodic' | null = null;
  if (authConfigured()) {
    const sb = await supabaseServer();
    const { data: { user } } = await sb.auth.getUser();
    if (user) role = ((await sb.from('profiles').select('role').eq('id', user.id).single()).data?.role as 'zak' | 'rodic') ?? null;
  }
  return NextResponse.json({ ...a, loggedIn: a.loggedIn || !!role, role }, { headers: { 'Cache-Control': 'private, no-store' } });
}
