import { NextResponse } from 'next/server';
import { getAccess } from '@/lib/access';

// Jen nápověda pro vzhled (zámečky, nabídky). Skutečná kontrola je vždy na serveru u samotného obsahu.
export const dynamic = 'force-dynamic';
export async function GET() {
  return NextResponse.json(await getAccess(), { headers: { 'Cache-Control': 'private, no-store' } });
}
