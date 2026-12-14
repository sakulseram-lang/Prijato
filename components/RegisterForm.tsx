'use client';
import { useState } from 'react';
import Link from 'next/link';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { TERMS_VERSION } from '@/lib/legal';
import { NoAuth } from '@/components/NoAuth';

export function RegisterForm() {
  const [role, setRole] = useState<'zak' | 'rodic'>('zak');
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState(false);
  if (!authConfigured()) return <NoAuth />;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setMsg(null);
    const { error } = await supabaseBrowser().auth.signUp({
      email: String(f.get('email')).trim(), password: String(f.get('password')),
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
        data: { role, name: String(f.get('name')).trim(), under_15: role === 'zak' && f.get('under15') === 'on', news_opt_in: f.get('news') === 'on', accepted_terms_version: TERMS_VERSION },
      },
    });
    setBusy(false);
    setMsg(error ? { ok: false, t: error.message.includes('already') ? 'Tenhle e-mail už má účet. Zkus se přihlásit.' : 'Registrace se nepovedla. Zkontroluj údaje a zkus to znovu.' }
                 : { ok: true, t: 'Hotovo! Poslali jsme ti e-mail. Klikni na odkaz v něm a účet se potvrdí.' });
  };

  return (
    <form className="card art" onSubmit={submit} style={{ maxWidth: 480, margin: '16px auto', gap: 14 }}>
      <h1 style={{ margin: 0 }}>Registrace</h1>
      <div role="radiogroup" aria-label="Kdo jsi" style={{ display: 'flex', gap: 8 }}>
        {(['zak', 'rodic'] as const).map((r) => <button key={r} type="button" role="radio" aria-checked={role === r} className={`btn ${role === r ? 'pri' : ''}`} onClick={() => setRole(r)}>{r === 'zak' ? 'Jsem žák' : 'Jsem rodič'}</button>)}
      </div>
      <label>Jméno<input className="ans" name="name" required maxLength={60} autoComplete="given-name" /></label>
      <label>E-mail<input className="ans" name="email" type="email" required autoComplete="email" /></label>
      <label>Heslo (aspoň 8 znaků)<input className="ans" name="password" type="password" required minLength={8} autoComplete="new-password" /></label>
      {role === 'zak' && <label style={{ display: 'flex', gap: 8 }}><input type="checkbox" name="under15" />Je mi méně než 15 let (pak bude potřeba souhlas rodiče)</label>}
      <label style={{ display: 'flex', gap: 8 }}><input type="checkbox" required />Souhlasím s podmínkami a zásadami ochrany osobních údajů</label>
      <label style={{ display: 'flex', gap: 8 }}><input type="checkbox" name="news" />Chci občas dostat e-mail s novinkami (nepovinné)</label>
      <button className="btn pri big" disabled={busy}>{busy ? 'Chvilku…' : 'Vytvořit účet'}</button>
      {msg && <p className={`fb ${msg.ok ? 'ok' : 'bad'}`} role="status">{msg.t}</p>}
      <p className="small muted">Už máš účet? <Link href="/prihlaseni">Přihlásit se</Link></p>
    </form>
  );
}
