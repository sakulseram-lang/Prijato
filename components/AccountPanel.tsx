'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
import { TERMS_VERSION } from '@/lib/legal';

export type LinkRow = { id: string; state: 'pending' | 'active'; otherId: string | null; name: string; invitedEmail: string | null; needsConsent: boolean };
export type Invite = { link_id: string; initiated_by: 'parent' | 'child'; initiator_name: string };
type Me = { name: string; role: 'zak' | 'rodic'; email: string };

export function AccountPanel({ me, links, invites }: { me: Me; links: LinkRow[]; invites: Invite[] }) {
  const router = useRouter();
  const sb = supabaseBrowser();
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const done = (t: string) => { setMsg({ ok: true, t }); router.refresh(); };
  const fail = (t = 'Něco se nepovedlo. Zkus to znovu.') => setMsg({ ok: false, t });
  const other = me.role === 'rodic' ? 'dítě' : 'rodiče';

  async function makeCode() { const { data, error } = await sb.rpc('new_link_code'); if (error) fail(); else { setCode(data as string); setMsg(null); } }
  async function useCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v = String(new FormData(e.currentTarget).get('code')).trim();
    const { data, error } = await sb.rpc('redeem_link_code', { p_code: v });
    if (error) fail(error.message.includes('Moc pokusů') ? 'Moc pokusů. Zkus to za hodinu.' : undefined);
    else if (!data) fail('Kód neplatí. Zkontroluj ho, nebo si nech vytvořit nový.');
    else done('Propojeno!');
  }
  async function invite(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v = String(new FormData(e.currentTarget).get('email'));
    const { error } = await sb.rpc('invite_by_email', { p_email: v });
    if (error) fail(error.message.includes('Moc pozvánek') ? 'Moc pozvánek. Zkus to zítra.' : 'Zadej platný e-mail.');
    else done('Pozvánka je uložená. Až se druhá strana přihlásí tímto e-mailem, uvidí ji ve svém účtu.');
  }
  const call = async (fn: string, args: object, ok: string) => { const { error } = await sb.rpc(fn, args); if (error) fail(); else done(ok); };

  return (
    <div style={{ display: 'grid', gap: 16, marginTop: 16, maxWidth: 720 }}>
      <section className="card art"><h1 style={{ margin: 0 }}>Ahoj, {me.name || 'ahoj'}</h1>
        <p className="muted" style={{ margin: 0 }}>{me.role === 'rodic' ? 'Účet rodiče' : 'Účet žáka'} · {me.email}</p>
        <button className="btn" style={{ alignSelf: 'flex-start' }} onClick={async () => { await sb.auth.signOut(); router.push('/'); router.refresh(); }}>Odhlásit se</button></section>

      {msg && <p className={`fb ${msg.ok ? 'ok' : 'bad'}`} role="status">{msg.t}</p>}

      {invites.length > 0 && <section className="card art"><h2 style={{ margin: 0 }}>Pozvánky pro tebe</h2>
        {invites.map((i) => <div key={i.link_id} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <span><b>{i.initiator_name || 'Někdo'}</b> chce být tvůj {i.initiated_by === 'parent' ? 'rodič' : 'žák'}</span>
          <button className="btn pri" onClick={() => call('accept_link', { p_link: i.link_id }, 'Propojeno!')}>Přijmout</button>
          <button className="btn" onClick={() => call('revoke_link', { p_link: i.link_id }, 'Pozvánka odmítnuta.')}>Odmítnout</button></div>)}</section>}

      <section className="card art"><h2 style={{ margin: 0 }}>Propojení s {me.role === 'rodic' ? 'dítětem' : 'rodičem'}</h2>
        {links.length === 0 && <p className="muted" style={{ margin: 0 }}>Zatím nikdo.</p>}
        {links.map((l) => <div key={l.id} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <span><b>{l.name || l.invitedEmail}</b> · {l.state === 'active' ? 'propojeno' : 'čeká na přijetí'}</span>
          {l.needsConsent && l.otherId && <button className="btn pri" onClick={() => call('give_parent_consent', { p_child: l.otherId, p_version: TERMS_VERSION }, 'Souhlas uložen.')}>Dávám souhlas s používáním Přijata</button>}
          <button className="btn" onClick={() => confirm('Opravdu zrušit propojení?') && call('revoke_link', { p_link: l.id }, 'Propojení zrušeno.')}>Zrušit</button></div>)}

        <h3 style={{ margin: '8px 0 0' }}>Kódem</h3>
        <p className="small muted" style={{ margin: 0 }}>Vytvoř si kód a dej ho {other}. Nebo zadej kód od {me.role === 'rodic' ? 'dítěte' : 'rodiče'}.</p>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}><button className="btn" onClick={makeCode}>Vytvořit můj kód</button>{code && <b className="math" style={{ fontSize: 24 }}>{code}</b>}</div>
        <form onSubmit={useCode} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><input className="ans" name="code" placeholder="ABCD-1234" required pattern="[A-Za-z]{4}-[0-9]{4}" aria-label="Kód" /><button className="btn pri">Propojit</button></form>

        <h3 style={{ margin: '8px 0 0' }}>E-mailem</h3>
        <form onSubmit={invite} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><input className="ans" type="email" name="email" placeholder={`E-mail ${me.role === 'rodic' ? 'dítěte' : 'rodiče'}`} required aria-label="E-mail" /><button className="btn">Poslat pozvánku</button></form>
      </section>
    </div>
  );
}
