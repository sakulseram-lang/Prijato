'use client';
import { useEffect, useState } from 'react';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';

export type ClientAccess = { ready: boolean; paywall: boolean; loggedIn: boolean; ma: boolean; cz: boolean; role?: 'zak' | 'rodic' | null; name?: string };
const UNKNOWN: ClientAccess = { ready: false, paywall: false, loggedIn: false, ma: true, cz: true }; // než se zjistí, nic neukazujeme jako zamčené
let cache: ClientAccess | null = null;
let inflight: Promise<ClientAccess> | null = null;

const listeners = new Set<(a: ClientAccess) => void>();
let watching = false;
/** Po přihlášení nebo odhlášení zapomene starý stav a zeptá se serveru znovu (jinak by zůstaly zámky z doby před přihlášením). */
function watchAuth() {
  if (watching || !authConfigured()) return;
  watching = true;
  supabaseBrowser().auth.onAuthStateChange((ev) => {
    if (ev !== 'SIGNED_IN' && ev !== 'SIGNED_OUT' && ev !== 'USER_UPDATED') return;
    cache = null; inflight = null;
    load().then((x) => listeners.forEach((f) => f(x)));
  });
}

function load(): Promise<ClientAccess> {
  inflight ??= fetch('/api/pristup', { cache: 'no-store' }).then((r) => r.json()).then((j) => (cache = { ready: true, ...j })).catch(() => (cache = { ...UNKNOWN, ready: true }));
  return inflight;
}

/** Co má uživatel odemčeno (jen pro vzhled: zámečky a nabídky). Skutečné zámky jsou na serveru. */
export function useAccess(): ClientAccess {
  const [a, setA] = useState<ClientAccess>(cache ?? UNKNOWN);
  useEffect(() => {
    let on = true;
    const f = (x: ClientAccess) => on && setA(x);
    listeners.add(f); watchAuth(); load().then(f);
    return () => { on = false; listeners.delete(f); };
  }, []);
  return a;
}
