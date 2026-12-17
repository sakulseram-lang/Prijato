import 'server-only';
import { createClient } from '@supabase/supabase-js';

/** Klient s právem service_role: obchází pravidla řádků. Jen na serveru (platby), nikdy do prohlížeče. */
export const adminConfigured = () => !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
export const supabaseAdmin = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false, autoRefreshToken: false } });
