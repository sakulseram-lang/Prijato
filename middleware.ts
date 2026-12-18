import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// Obnovuje přihlášení (cookies) a pouští na chráněné stránky jen přihlášené.
const PROTECTED = ['/ucet'];
// Rodič se neučí: místo stránek pro žáka ho pošleme na Pokrok dítěte. Role je v metadatech z registrace (stejně ji bere trigger profilu).
const STUDENT_ONLY = /^\/(prehled|lekce|mini|karticky|cestina|procvicovani|denni|denni-cj|testy|test|vysledky|souhrnny-test|statistiky-testu|pokrok|cil)(\/|$)/;

export async function middleware(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next(); // bez nastavení Supabase web běží bez přihlášení
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser(); // getUser ověřuje token na serveru (getSession ne)
  if (!user && PROTECTED.some((p) => req.nextUrl.pathname.startsWith(p))) {
    const to = req.nextUrl.clone(); to.pathname = '/prihlaseni'; to.search = '';
    return NextResponse.redirect(to);
  }
  if (user?.user_metadata?.role === 'rodic' && STUDENT_ONLY.test(req.nextUrl.pathname)) {
    const to = req.nextUrl.clone(); to.pathname = '/rodic'; to.search = '';
    return NextResponse.redirect(to);
  }
  return res;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|ico|css|js)$).*)'] };
