'use client';
import { useEffect, useState } from 'react';

export type ClientAccess = { ready: boolean; paywall: boolean; loggedIn: boolean; ma: boolean; cz: boolean };
const UNKNOWN: ClientAccess = { ready: false, paywall: false, loggedIn: false, ma: true, cz: true }; // než se zjistí, nic neukazujeme jako zamčené
let cache: ClientAccess | null = null;
let inflight: Promise<ClientAccess> | null = null;

function load(): Promise<ClientAccess> {
  inflight ??= fetch('/api/pristup', { cache: 'no-store' }).then((r) => r.json()).then((j) => (cache = { ready: true, ...j })).catch(() => (cache = { ...UNKNOWN, ready: true }));
  return inflight;
}

/** Co má uživatel odemčeno (jen pro vzhled: zámečky a nabídky). Skutečné zámky jsou na serveru. */
export function useAccess(): ClientAccess {
  const [a, setA] = useState<ClientAccess>(cache ?? UNKNOWN);
  useEffect(() => { let on = true; load().then((x) => on && setA(x)); return () => { on = false; }; }, []);
  return a;
}
