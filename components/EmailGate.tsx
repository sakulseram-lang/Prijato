'use client';
import { useState } from 'react';
import Link from 'next/link';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { TERMS_VERSION } from '@/lib/legal';
import { NoAuth } from '@/components/NoAuth';

/** Přihlášení jen e-mailem, bez hesla: pošleme odkaz, po kliknutí se člověk vrátí na `next`. Funguje pro nový i stávající účet. */
export function EmailForm({ next, formal, note, wait }: { next?: string; formal?: boolean; note?: string; wait?: boolean }) {
  // formal: vykání (stránka pro koupi, kde platí hlavně rodiče). Účet, který vznikne, je účet žáka, na kterém se bude učit.
  const t = formal ? {
    err: 'Odkaz se nepodařilo poslat. Zkontrolujte e-mail a zkuste to za chvíli znovu.', sent: 'Poslali jsme vám odkaz na', back: 'Klikněte na něj a vrátíte se sem k platbě. Když ho nevidíte, podívejte se do spamu.',
    other: 'Poslat na jiný e-mail', label: 'Váš e-mail', u15: 'Účet bude používat dítě mladší 15 let (pak je potřeba souhlas rodiče)', btn: 'Pokračovat k platbě', note: 'Stačí e-mail, žádné heslo. Pošleme vám odkaz.',
  } : {
    err: 'Odkaz se nepodařilo poslat. Zkontroluj e-mail a zkus to za chvíli znovu.', sent: 'Poslali jsme ti odkaz na', back: 'Klikni na něj a hned se vrátíš sem. Když ho nevidíš, mrkni do spamu.',
    other: 'Poslat na jiný e-mail', label: 'Tvůj e-mail', u15: 'Je mi méně než 15 let (pak bude potřeba souhlas rodiče)', btn: 'Pokračovat e-mailem →', note: 'Stačí jen e-mail, žádné heslo ani karta. Pošleme ti odkaz.',
  };
  if (wait) Object.assign(t, { back: 'Klikněte na něj, tím e-mail potvrdíte. Až prodej spustíme, napíšeme vám. Když ho nevidíte, podívejte se do spamu.', btn: 'Dejte mi vědět' });
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const [role, setRole] = useState<'zak' | 'rodic'>(formal ? 'rodic' : 'zak'); // při koupi platí většinou rodič
  if (!authConfigured()) return <NoAuth />;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get('email')).trim();
    setBusy(true); setMsg(null);
    document.cookie = `pr_next=${encodeURIComponent(next ?? location.pathname)}; path=/; max-age=3600; samesite=lax`; // po kliknutí na odkaz se vrátí sem
    const { error } = await supabaseBrowser().auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${location.origin}${next ?? location.pathname}`,
        shouldCreateUser: true,
        data: { role, under_15: role === 'zak' && f.get('under15') === 'on', accepted_terms_version: TERMS_VERSION, ...(wait ? { news_opt_in: true } : {}) },
      },
    });
    setBusy(false);
    if (error) { setMsg({ ok: false, t: t.err }); return; }
    setSentTo(email);
  };

  if (sentTo) return (
    <div className="fb ok" role="status" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <b className="t">{formal ? '' : '📬 '}{t.sent} {sentTo}</b>
      <span>{t.back}</span>
      <button type="button" className="linkbtn" style={{ alignSelf: 'flex-start' }} onClick={() => setSentTo('')}>{t.other}</button>
    </div>
  );
  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {formal && (
        <div className="pkseg" role="radiogroup" aria-label="Kdo jste" style={{ alignSelf: 'flex-start' }}>
          <button type="button" role="radio" aria-checked={role === 'rodic'} className={role === 'rodic' ? 'on' : ''} onClick={() => setRole('rodic')}>👨‍👩‍👧 {wait ? 'Jsem rodič' : 'Platím za dítě'}</button>
          <button type="button" role="radio" aria-checked={role === 'zak'} className={role === 'zak' ? 'on' : ''} onClick={() => setRole('zak')}>🎒 {wait ? 'Jsem žák' : 'Platím za sebe'}</button>
        </div>
      )}
      {formal && !wait && <p className="small muted" style={{ margin: 0 }}>{role === 'rodic' ? 'Pošleme vám odkaz do schránky, bez hesla. Po kliknutí se vrátíte sem, zadáte e-mail dítěte a zaplatíte kartou. Dítě se pak přihlásí svým e-mailem a má vše odemčené.' : 'Pošleme ti odkaz do schránky, bez hesla. Po kliknutí se vrátíš sem a zaplatíš kartou.'}</p>}
      <label className="fl"><span className="small muted">{formal && role === 'rodic' ? 'Váš e-mail (rodiče)' : t.label}</span><input className="gin" name="email" type="email" required autoComplete="email" placeholder="jmeno@gmail.com" /></label>
      {role === 'zak' && <label className="fchk"><input type="checkbox" name="under15" /><span>{t.u15}</span></label>}
      <label className="fchk"><input type="checkbox" required /><span>Souhlasím s <Link href="/podminky">podmínkami</Link> a <Link href="/soukromi">zásadami ochrany osobních údajů</Link>.</span></label>
      <button className="btn pri big" style={{ justifyContent: 'center' }} disabled={busy}>{busy ? 'Chvilku…' : t.btn}</button>
      {msg && <p className="fb bad" role="status">{msg.t}</p>}
      <p className="small muted" style={{ margin: 0 }}>{note ?? t.note}</p>
    </form>
  );
}

/** Místo zdarma obsahu pro nepřihlášeného: nabídka „zadej e-mail a otevři“. */
export function EmailGate({ title, lead, next }: { title: string; lead: string; next?: string }) {
  return (
    <section className="card" style={{ padding: 'clamp(22px,4vw,36px)', maxWidth: 560, margin: '24px auto', display: 'flex', flexDirection: 'column', gap: 14, border: '2px solid #16A34A' }}>
      <span className="pill" style={{ alignSelf: 'flex-start', background: '#E7F7EC', color: '#15803D' }}>🎁 Zdarma · jen e-mail</span>
      <h1 style={{ margin: 0, fontSize: 'clamp(24px,3.6vw,32px)' }}>{title}</h1>
      <p className="muted" style={{ margin: 0 }}>{lead}</p>
      <EmailForm next={next} />
    </section>
  );
}
