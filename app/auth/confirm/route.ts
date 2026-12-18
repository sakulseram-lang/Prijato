import { NextResponse, type NextRequest } from 'next/server';
import type { EmailOtpType } from '@supabase/supabase-js';
import { supabaseServer } from '@/lib/supabase/server';

// Odkaz z e-mailů (potvrzení, přihlášení, nové heslo, změna e-mailu). Ověří se na serveru přes token_hash,
// takže funguje v kterémkoli prohlížeči nebo telefonu, ne jen v tom, kde se člověk registroval.
const TYPES: EmailOtpType[] = ['signup', 'magiclink', 'recovery', 'email_change', 'email'];

export async function GET(req: NextRequest) {
  const hash = req.nextUrl.searchParams.get('token_hash');
  const type = req.nextUrl.searchParams.get('type') as EmailOtpType | null;
  const okPath = (v: string) => /^\/(?!\/)[\w\-./]*(\?[\w\-=&]*)?$/.test(v) && !v.includes('..'); // jen cesty na našem webu (i s ?plan=komplet)
  // Kam se vrátit: adresa z e-mailu (funguje v každém prohlížeči), jinak cookie z prohlížeče, kde se registroval, jinak Účet.
  let next = '';
  try { const u = new URL(req.nextUrl.searchParams.get('next') ?? ''); if (/(^|\.)prijato\.eu$|\.vercel\.app$|^localhost$/.test(u.hostname) && okPath(u.pathname + u.search)) next = u.pathname + u.search; } catch { /* bez next */ }
  const raw = req.cookies.get('pr_next')?.value;
  const dec = raw ? decodeURIComponent(raw) : '';
  if (!next || next === '/') next = okPath(dec) ? dec : '/ucet';
  if (hash && type && TYPES.includes(type)) {
    const supabase = await supabaseServer();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: hash });
    if (!error) { const res = NextResponse.redirect(new URL(next, req.nextUrl.origin)); res.cookies.delete('pr_next'); return res; }
  }
  return NextResponse.redirect(new URL('/prihlaseni?chyba=odkaz', req.nextUrl.origin));
}
