'use client';
import { useState } from 'react';
import Link from 'next/link';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { TERMS_VERSION } from '@/lib/legal';
import { NoAuth } from '@/components/NoAuth';
import { AuthShell } from '@/components/AuthShell';
import { PasswordInput, Spinner, checkPassword } from '@/components/PasswordInput';

/** Plná registrace (jméno, e-mail, heslo). Zdarma obsah (vstupní test, první lekce, procvičování) chce jen e-mail: viz EmailRegister / EmailGate. */
export function RegisterForm({ next, onTab, onDone, defaultRole = 'zak', defaultEmail = '' }: { next?: string; onTab?: (t: 'reg' | 'log') => void; onDone?: () => void; defaultRole?: 'zak' | 'rodic'; defaultEmail?: string } = {}) {
  const [role, setRole] = useState<'zak' | 'rodic'>(defaultRole);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const pc = checkPassword(pw);
  if (!authConfigured()) return <NoAuth />;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!pc.ok) { setMsg({ ok: false, t: 'Heslo musí mít aspoň 8 znaků, písmeno a číslici.' }); return; }
    if (pw !== pw2) { setMsg({ ok: false, t: 'Hesla se neshodují.' }); return; }
    setBusy(true); setMsg(null);
    if (next) document.cookie = `pr_next=${encodeURIComponent(next)}; path=/; max-age=3600; samesite=lax`; // po potvrzení e-mailu se vrátí sem
    const { data, error } = await supabaseBrowser().auth.signUp({
      email: String(f.get('email')).trim(), password: String(f.get('password')),
      options: {
        emailRedirectTo: `${location.origin}${next || '/ucet'}`, // e-mail vrátí člověka na stránku, odkud přišel
        data: { role, name: String(f.get('name')).trim(), under_15: role === 'zak' && f.get('under15') === 'on', news_opt_in: f.get('news') === 'on', accepted_terms_version: TERMS_VERSION },
      },
    });
    setBusy(false);
    if (!error && data.session && onDone) { onDone(); return; } // potvrzení e-mailem je vypnuté, rovnou jsi přihlášený
    setMsg(error ? { ok: false, t: error.message.includes('already') ? 'Tenhle e-mail už má účet. Zkus se přihlásit.' : 'Registrace se nepovedla. Zkontroluj údaje a zkus to znovu.' }
                 : { ok: true, t: 'Hotovo! Poslali jsme ti e-mail. Klikni na odkaz v něm, účet se potvrdí a vrátíš se sem.' });
  };

  return (
    <AuthShell tab="reg" onTab={onTab}>
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="pkseg" role="radiogroup" aria-label="Kdo jsi" style={{ alignSelf: 'flex-start' }}>
          <button type="button" role="radio" aria-checked={role === 'zak'} className={role === 'zak' ? 'on' : ''} onClick={() => setRole('zak')}>🎒 Jsem žák</button>
          <button type="button" role="radio" aria-checked={role === 'rodic'} className={role === 'rodic' ? 'on' : ''} onClick={() => setRole('rodic')}>👨‍👩‍👧 Jsem rodič</button>
        </div>
        <label className="fl"><span className="small muted">Jméno nebo přezdívka</span><input className="gin" name="name" required maxLength={60} autoComplete="given-name" placeholder="např. Ondra" /></label>
        <label className="fl"><span className="small muted">E-mail</span><input className="gin" name="email" type="email" required autoComplete="email" placeholder="jmeno@email.cz" defaultValue={defaultEmail} /></label>
        <label className="fl"><span className="small muted">Heslo</span><PasswordInput name="password" autoComplete="new-password" minLength={8} value={pw} onChange={setPw} /></label>
        <ul className="pwchk" aria-live="polite">
          <li className={pc.len ? 'y' : ''}>{pc.len ? '✓' : '○'} aspoň 8 znaků</li>
          <li className={pc.letter ? 'y' : ''}>{pc.letter ? '✓' : '○'} písmeno</li>
          <li className={pc.digit ? 'y' : ''}>{pc.digit ? '✓' : '○'} číslice</li>
        </ul>
        <label className="fl"><span className="small muted">Heslo znovu</span><PasswordInput name="password2" autoComplete="new-password" value={pw2} onChange={setPw2} /></label>
        {pw2 && <p className={`small ${pw === pw2 ? 'ok' : 'bad'}`} style={{ margin: 0 }} aria-live="polite">{pw === pw2 ? '✓ Hesla se shodují' : 'Hesla se zatím neshodují'}</p>}
        {role === 'zak' && <label className="fchk"><input type="checkbox" name="under15" /><span>Je mi méně než 15 let (pak bude potřeba souhlas rodiče)</span></label>}
        <label className="fchk"><input type="checkbox" name="news" /><span>Chci dostávat tipy k přípravě na přijímačky.</span></label>
        <label className="fchk"><input type="checkbox" required /><span>Souhlasím s <Link href="/podminky">podmínkami</Link> a <Link href="/soukromi">zásadami ochrany osobních údajů</Link>.</span></label>
        <button className="btn pri big" style={{ justifyContent: 'center' }} disabled={busy}>{busy ? <><Spinner /> Zakládám účet…</> : 'Vytvořit účet zdarma →'}</button>
        {msg && <p className={`fb ${msg.ok ? 'ok' : 'bad'}`} role="status">{msg.t}</p>}
        <p className="small muted" style={{ margin: 0 }}>Bez platební karty.</p>
      </form>
    </AuthShell>
  );
}
