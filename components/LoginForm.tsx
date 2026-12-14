'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { NoAuth } from '@/components/NoAuth';

export function LoginForm({ linkError }: { linkError?: boolean }) {
  const router = useRouter();
  const [err, setErr] = useState(linkError ? 'Odkaz z e-mailu už neplatí. Přihlas se, nebo si pošli nový.' : '');
  const [busy, setBusy] = useState(false);
  if (!authConfigured()) return <NoAuth />;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr('');
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: String(f.get('email')).trim(), password: String(f.get('password')) });
    setBusy(false);
    if (error) setErr('E-mail nebo heslo nesedí, nebo účet ještě není potvrzený e-mailem.');
    else { router.push('/ucet'); router.refresh(); }
  };
  return (
    <form className="card art" onSubmit={submit} style={{ maxWidth: 480, margin: '16px auto', gap: 14 }}>
      <h1 style={{ margin: 0 }}>Přihlášení</h1>
      <label>E-mail<input className="ans" name="email" type="email" required autoComplete="email" /></label>
      <label>Heslo<input className="ans" name="password" type="password" required autoComplete="current-password" /></label>
      <button className="btn pri big" disabled={busy}>{busy ? 'Chvilku…' : 'Přihlásit se'}</button>
      {err && <p className="fb bad" role="alert">{err}</p>}
      <p className="small muted">Nemáš účet? <Link href="/registrace">Zaregistrovat se</Link></p>
    </form>
  );
}
