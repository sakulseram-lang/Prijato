import { NextResponse } from 'next/server';
import { CZ_LESSONS } from '@/lib/cz-server';
import { canNeed } from '@/lib/access';
import { pickCz } from '@/lib/engine/cz-pick';

// Dnešní dávka z češtiny: server vybere úlohy z banku po kontrole balíčku. Celá banka se do prohlížeče neposílá.
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: { items?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ chyba: 'Neplatný požadavek.' }, { status: 400 }); }
  const items = Array.isArray(body.items) ? body.items.slice(0, 12) : [];
  const access = await canNeed('cz');
  if (!access.ok) return NextResponse.json({ chyba: 'Denní procvičování češtiny je v balíčku.' }, { status: 403 });
  const out = items.map((it) => {
    const { id, seen } = (it ?? {}) as { id?: unknown; seen?: unknown };
    if (typeof id !== 'string' || !id.startsWith('c')) return null;
    const keys = new Set(Array.isArray(seen) ? seen.filter((x): x is string => typeof x === 'string').slice(0, 500) : []);
    return pickCz(CZ_LESSONS[id.slice(1)]?.bank ?? [], id, keys) ?? null;
  });
  return NextResponse.json({ items: out }, { headers: { 'Cache-Control': 'private, no-store' } });
}
