import { NextResponse, type NextRequest } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

// Odkaz z potvrzovacího e-mailu: vymění kód za přihlášení.
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  if (code) {
    const supabase = await supabaseServer();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL('/ucet', req.nextUrl.origin));
  }
  return NextResponse.redirect(new URL('/prihlaseni?chyba=odkaz', req.nextUrl.origin));
}
