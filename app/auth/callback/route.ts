import { NextResponse, type NextRequest } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

// Odkaz z potvrzovacího e-mailu: vymění kód za přihlášení a vrátí tam, odkud člověk přišel (cookie pr_next).
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const raw = req.cookies.get('pr_next')?.value;
  const next = raw && /^\/(?!\/)[\w\-./]*(\?[\w\-=&]*)?$/.test(decodeURIComponent(raw)) && !decodeURIComponent(raw).includes('..') ? decodeURIComponent(raw) : '/ucet'; // jen cesty na našem webu
  if (code) {
    const supabase = await supabaseServer();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) { const res = NextResponse.redirect(new URL(next, req.nextUrl.origin)); res.cookies.delete('pr_next'); return res; }
  }
  return NextResponse.redirect(new URL('/prihlaseni?chyba=odkaz', req.nextUrl.origin));
}
