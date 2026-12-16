import { NextResponse } from 'next/server';
import { CZ_LESSONS } from '@/lib/cz-server';
import { authConfigured } from '@/lib/supabase/server';
import { getAccess } from '@/lib/access';
import { pickCz } from '@/lib/engine/cz-pick';

// Jedna dávka (8 úloh) je zdarma i bez balíčku, banka se do prohlížeče neposílá celá. Dnešní dávka z češtiny: server vybere úlohy z banku po kontrole balíčku. Celá banka se do prohlížeče neposílá.
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: { items?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ chyba: 'Neplatný požadavek.' }, { status: 400 }); }
  const items = Array.isArray(body.items) ? body.items.slice(0, 8) : [];
  const h = await getAccess(); // zdarma jen po přihlášení e-mailem (nebo bez zámků)
  if (h.paywall && !h.loggedIn && authConfigured()) return NextResponse.json({ chyba: 'Nejdřív zadej e-mail.' }, { status: 401 });
  const out = items.map((it) => {
    const { id, seen, lvl } = (it ?? {}) as { id?: unknown; seen?: unknown; lvl?: unknown };
    if (typeof id !== 'string' || !id.startsWith('c')) return null;
    const keys = new Set(Array.isArray(seen) ? seen.filter((x): x is string => typeof x === 'string').slice(0, 500) : []);
    return pickCz(CZ_LESSONS[id.slice(1)]?.bank ?? [], id, keys, Math.random, lvl === 'L' || lvl === 'S' || lvl === 'T' ? lvl : undefined) ?? null;
  });
  return NextResponse.json({ items: out }, { headers: { 'Cache-Control': 'private, no-store' } });
}
