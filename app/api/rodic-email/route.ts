import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Uloží e-mail rodiče (a kraj) přes funkci add_parent_lead. Bez nastavené Supabase vrátí 503, ať web nelže, že e-mail uložil.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { email?: unknown; kraj?: unknown } | null;
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const kraj = typeof body?.kraj === 'string' ? body.kraj.slice(0, 40) : 'ČR';
  if (email.length > 200 || !RE.test(email)) return NextResponse.json({ error: 'Zadejte platný e-mail.' }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: 'E-mail teď nejde uložit. Zkuste to prosím později.' }, { status: 503 });
  const { error } = await createClient(url, key, { auth: { persistSession: false } }).rpc('add_parent_lead', { p_email: email, p_kraj: kraj });
  if (error) return NextResponse.json({ error: 'E-mail se nepodařilo uložit. Zkuste to prosím později.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
