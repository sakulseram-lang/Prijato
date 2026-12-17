'use client';
import { useState } from 'react';
import Link from 'next/link';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { NoAuth } from '@/components/NoAuth';
import { AuthShell } from '@/components/AuthShell';
import { PasswordInput, Spinner } from '@/components/PasswordInput';

export function LoginForm({ linkError, next, onTab, onDone }: { linkError?: boolean; next?: string; onTab?: (t: 'reg' | 'log') => void; onDone?: () => void } = {}) {
  const [err, setErr] = useState(linkError ? 'Odkaz z e-mailu už neplatí. Pokud jsi e-mail už potvrdil, stačí se přihlásit heslem. Jinak si pošli nový odkaz.' : '');
  const [busy, setBusy] = useState(false);
  if (!authConfigured()) return <NoAuth />;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr('');
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: String(f.get('email')).trim(), password: String(f.get('password')) });
    if (error) { setBusy(false); setErr('E-mail nebo heslo nesedí, nebo účet ještě není potvrzený e-mailem.'); return; }
    // Tlačítko zůstane zablokované (kolečko), dokud se stránka nepřepne: jinak to vypadá, že se nic neděje, a člověk klikne znovu.
    if (onDone) { onDone(); setBusy(false); } else window.location.assign(next || '/ucet');
  };
  return (
    <AuthShell tab="log" onTab={onTab}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <label className="fl"><span className="small muted">E-mail</span><input className="gin" name="email" type="email" required autoComplete="email" placeholder="jmeno@email.cz" /></label>
        <label className="fl"><span className="small muted">Heslo</span><PasswordInput name="password" autoComplete="current-password" /></label>
        <button className="btn pri big" style={{ justifyContent: 'center' }} disabled={busy}>{busy ? <><Spinner /> Přihlašuji, chvilku strpení…</> : 'Přihlásit se →'}</button>
        {err && <p className="fb bad" role="alert">{err}</p>}
        {!onTab && <p className="small muted" style={{ margin: 0 }}>Nemáš účet? <Link href="/registrace">Vytvořit účet</Link> · Máš účet jen s e-mailem (bez hesla)? Pošli si odkaz u <Link href="/test/vstup">vstupního testu</Link>.</p>}
      </form>
    </AuthShell>
  );
}
