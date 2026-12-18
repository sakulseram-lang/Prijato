'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
import { TERMS_VERSION } from '@/lib/legal';
import { useProgress } from '@/lib/client/progress';
import { dayNo, streakLength } from '@/lib/engine/leitner';
import './dash.css';

export type LinkRow = { id: string; state: 'pending' | 'active'; otherId: string | null; name: string; invitedEmail: string | null; needsConsent: boolean };
export type Invite = { link_id: string; initiated_by: 'parent' | 'child'; initiator_name: string };
export type Plan = { plan: 'matematika' | 'cestina' | 'komplet'; valid_until: string } | null;
type Me = { name: string; role: 'zak' | 'rodic'; email: string; since: string; news: boolean };

const PLAN_N = { matematika: 'Matematika', cestina: 'Čeština', komplet: 'Komplet' } as const;
const PLAN_T = {
  matematika: 'Máš odemčené lekce, procvičování a testy z matiky.',
  cestina: 'Máš odemčené lekce, procvičování a testy z češtiny.',
  komplet: 'Máš odemčené všechno: matiku i češtinu.',
} as const;
const normCode = (v: string) => { const c = v.toUpperCase().replace(/[\s-]/g, ''); return c.length === 8 ? `${c.slice(0, 4)}-${c.slice(4)}` : v.trim().toUpperCase(); };
const fmt = (iso: string) => new Date(iso).toLocaleDateString('cs-CZ');


export function AccountPanel({ me, links, invites, plan }: { me: Me; links: LinkRow[]; invites: Invite[]; plan: Plan }) {
  const router = useRouter();
  const sb = supabaseBrowser();
  const p = useProgress();
  const parent = me.role === 'rodic';
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(me.name);
  const [email, setEmail] = useState(me.email);
  const [news, setNews] = useState(me.news);
  const done = (t: string) => { setMsg({ ok: true, t }); router.refresh(); };
  const fail = (t = 'Něco se nepovedlo. Zkus to znovu.') => setMsg({ ok: false, t });
  const call = async (fn: string, args: object, ok: string) => { const { error } = await sb.rpc(fn, args); if (error) fail(); else done(ok); };

  const active = links.filter((l) => l.state === 'active');
  const pending = links.filter((l) => l.state === 'pending');

  const attempts = Object.values(p.results).flat().sort((a, b) => a.at - b.at);
  const last = attempts[attempts.length - 1];
  const streak = streakLength(p.streak, dayNo());
  const chosen = p.goal.schools.length;

  async function makeCode() {
    const { data, error } = await sb.rpc('new_link_code');
    if (error) fail(); else { setCode(data as string); setCopied(false); setMsg(null); }
  }
  async function copy() { if (!code) return; try { await navigator.clipboard.writeText(code); } catch { /* nic */ } setCopied(true); }
  async function useCode(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { data, error } = await sb.rpc('redeem_link_code', { p_code: normCode(String(new FormData(e.currentTarget).get('code'))) });
    if (error) fail(error.message.includes('Moc pokusů') ? 'Moc pokusů. Zkus to za hodinu.' : undefined);
    else if (!data) fail('Kód není platný, nebo už vypršel. Zkontroluj ho, nebo si nech vytvořit nový.');
    else done('Hotovo, účty jsou propojené.');
  }
  async function invite(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const v = String(new FormData(e.currentTarget).get('email')).trim();
    const { error } = await sb.rpc('invite_by_email', { p_email: v });
    if (error) fail(error.message.includes('Moc pozvánek') ? 'Poslal jsi moc pozvánek. Zkus to zítra.' : 'Zadej platný e-mail.');
    else {
      const sent = await fetch('/api/pozvanka-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: v }) })
        .then((r) => r.json()).then((d) => !!d.ok).catch(() => false);
      done('Pozvánka je uložená. Jakmile se druhá strana přihlásí s tímto e-mailem, uvidí ji ve svém účtu.' + (sent ? ' Poslali jsme jí i e-mail.' : ''));
    }
  }
  async function saveName() {
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return fail();
    const { error } = await sb.from('profiles').update({ name: name.trim() }).eq('id', user.id);
    if (error) fail(); else done('Jméno je uložené.');
  }
  async function saveEmail() {
    const v = email.trim();
    if (v === me.email) return setMsg({ ok: false, t: 'To je stejný e-mail jako teď.' });
    const { error } = await sb.auth.updateUser({ email: v }, { emailRedirectTo: `${location.origin}/ucet` });
    if (error) fail('E-mail se nepodařilo změnit. Zkontroluj, že je platný.');
    else setMsg({ ok: true, t: 'Poslali jsme potvrzovací odkaz. E-mail se změní, až na něj klikneš.' });
  }
  async function toggleNews(v: boolean) {
    setNews(v);
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return;
    const { error } = await sb.from('profiles').update({ news_opt_in: v }).eq('id', user.id);
    if (error) { setNews(!v); fail(); }
  }

  const otherName = (l: LinkRow) => l.name || l.invitedEmail || (parent ? 'dítětem' : 'rodičem');

  const n = (k: number) => <span className="dx-num" aria-hidden="true">{k}</span>;
  return (
    <div className="dx">
      <section className="dx-hero">
        <div>
          <span className="dx-eyebrow"><i />{parent ? 'Účet rodiče' : 'Účet žáka'} · s námi od {fmt(me.since)}</span>
          <h1>{parent ? 'Dobrý den' : 'Ahoj'}{me.name ? <>, <u>{me.name}</u></> : ''}.</h1>
          <p>{me.email}</p>
          <div className="dx-act">
            {parent ? <Link className="btn pri" href="/rodic">Pokrok dítěte →</Link> : <Link className="btn pri" href="/pokrok">Můj pokrok →</Link>}
            <button type="button" className="btn" onClick={async () => { await sb.auth.signOut(); router.push('/'); router.refresh(); }}>Odhlásit se</button>
          </div>
        </div>
        <div className="dx-pass" aria-label="Balíček">
          <header><span>Přijato · balíček</span><span>2026/27</span></header>
          <span className="dx-plan">{plan ? PLAN_N[plan.plan] : 'Zdarma'}</span>
          <span style={{ fontSize: 14, color: '#4B4766' }}>{plan ? PLAN_T[plan.plan] : 'Vstupní test a první lekce z každého modulu.'}</span>
          <dl>
            <dt>Platí do</dt><dd>{plan ? fmt(plan.valid_until) : '–'}</dd>
            <dt>{parent ? 'Dítě' : 'Rodič'}</dt><dd>{active.length ? active.map(otherName).join(', ') : 'nepropojeno'}</dd>
            {!parent && <><dt>Série</dt><dd>🔥 {streak} {streak === 1 ? 'den' : streak > 1 && streak < 5 ? 'dny' : 'dní'}</dd></>}
          </dl>
          {plan ? <span className="dx-stamp">odemčeno ✓</span> : <Link className="btn pri" href="/cenik" style={{ alignSelf: 'stretch', justifyContent: 'center', color: '#fff' }}>Odemknout vše →</Link>}
        </div>
        {!parent && (
          <div className="dx-kpis">
            <div><b>{attempts.length}</b><span>{attempts.length === 1 ? 'test' : attempts.length > 1 && attempts.length < 5 ? 'testy' : 'testů'} nanečisto</span></div>
            <div><b>{last ? `${last.got}/${last.max}` : '–'}</b><span>poslední test</span></div>
            <div><b>🔥 {streak}</b><span>dní v řadě</span></div>
            <div><b>{p.goal.points ?? (chosen || '–')}</b><span>{p.goal.points ? 'cílových bodů' : chosen ? `${chosen === 1 ? 'vybraná škola' : 'vybrané školy'}` : 'cíl zatím nemáš'}</span></div>
          </div>
        )}
      </section>

      {msg && <p className={`fb ${msg.ok ? 'ok' : 'bad'}`} role="status" style={{ margin: 0 }}>{msg.t}</p>}

      {invites.length > 0 && (
        <section className="dx-paper">
          <h2>📩 Pozvánky pro tebe</h2>
          {invites.map((i) => (
            <div key={i.link_id} className="lnkwait" style={{ flexWrap: 'wrap' }}>
              <span><b>{i.initiator_name || 'Někdo'}</b> {i.initiated_by === 'parent' ? 'tě zve k propojení jako rodič.' : 'tě zve k propojení jako dítě.'}</span>
              <div className="tbtns">
                <button type="button" className="btn pri" onClick={() => call('accept_link', { p_link: i.link_id }, 'Hotovo, účty jsou propojené.')}>Přijmout</button>
                <button type="button" className="btn" onClick={() => call('revoke_link', { p_link: i.link_id }, 'Pozvánka je odmítnutá.')}>Odmítnout</button>
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="dx-cols">
        <section className="dx-paper">
          <h2>{n(1)}{parent ? 'Propojení s dítětem' : 'Propojení s rodičem'}</h2>
          {active.map((l) => (
            <div key={l.id} style={{ display: 'grid', gap: 8 }}>
              <div className="lnkok">✅ <span>Propojeno s účtem <b>{otherName(l)}</b></span></div>
              <span className="small muted">{parent ? 'Vidíte testy, procvičování, pokrok i cíl dítěte. Nic za něj ale nevyplníte ani nezměníte.' : 'Rodič vidí tvoje testy, procvičování, pokrok a cíl. Nemůže za tebe nic vyplňovat ani měnit.'}</span>
              {l.needsConsent && l.otherId && <button type="button" className="btn pri" style={{ alignSelf: 'flex-start' }} onClick={() => call('give_parent_consent', { p_child: l.otherId, p_version: TERMS_VERSION }, 'Souhlas je uložený.')}>Dávám souhlas s používáním Přijata</button>}
              {parent && <Link className="btn pri" href="/rodic" style={{ alignSelf: 'flex-start' }}>Přehled dítěte →</Link>}
              <button type="button" className="linkbtn" style={{ alignSelf: 'flex-start', color: 'var(--bad)' }} onClick={() => confirm('Opravdu zrušit propojení?') && call('revoke_link', { p_link: l.id }, 'Propojení je zrušené.')}>Zrušit propojení</button>
            </div>
          ))}
          {pending.map((l) => (
            <div key={l.id} style={{ display: 'grid', gap: 8 }}>
              <div className="lnkwait">⏳ <span>Pozvánka čeká na přijetí{l.invitedEmail ? <> · <b>{l.invitedEmail}</b></> : null}.</span></div>
              <button type="button" className="linkbtn" style={{ alignSelf: 'flex-start' }} onClick={() => call('revoke_link', { p_link: l.id }, 'Pozvánka je zrušená.')}>Zrušit pozvánku</button>
            </div>
          ))}
          {links.length === 0 && <span className="muted">{parent ? 'Zadejte kód z účtu dítěte (najde ho v sekci Můj účet). Nebo ať dítě zadá váš kód, případně mu pošlete pozvánku e-mailem.' : 'Propoj si účet s rodičem. Rodič se přihlásí sám a uvidí tvoje výsledky a pokrok.'}</span>}

          <div className="lnkcode">
            <span className="small muted">{parent ? 'Váš kód pro dítě' : 'Tvůj kód pro rodiče'}</span>
            {code ? <><b>{code}</b><button type="button" className="linkbtn" onClick={copy}>{copied ? 'Zkopírováno ✓' : 'Kopírovat'}</button></> : <button type="button" className="btn" onClick={makeCode}>Vytvořit kód</button>}
            <span className="small muted">{parent ? 'Dítě ho zadá ve svém účtu.' : 'Rodič ho zadá ve svém účtu. Kód platí 7 dní.'}</span>
          </div>

          <span className="small muted">{parent ? 'Nebo zadejte kód, který najdete v účtu dítěte:' : 'Nebo zadej kód, který má rodič ve svém účtu:'}</span>
          <form onSubmit={useCode} className="krjf"><input className="gin" name="code" placeholder="ABCD-1234" required autoCapitalize="characters" aria-label="Kód" style={{ textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700 }} /><button className="btn pri">Propojit</button></form>

          <span className="small muted">{parent ? 'Nebo pozvěte dítě e-mailem:' : 'Nebo pošli rodiči pozvánku e-mailem:'}</span>
          <form onSubmit={invite} className="krjf"><input className="gin" type="email" name="email" inputMode="email" placeholder={parent ? 'E-mail dítěte' : 'rodic@email.cz'} required aria-label="E-mail" /><button className="btn">Pozvat</button></form>
        </section>
        <div className="dx-stack">
          {!parent && (
            <section className="dx-paper">
              <h2>{n(2)}Cílová škola</h2>
            {chosen > 0 || p.goal.points ? (<>
              <div className="ubig">{p.goal.points ? `${p.goal.points} bodů` : `${chosen} ${chosen === 1 ? 'škola' : chosen < 5 ? 'školy' : 'škol'}`}</div>
              <span className="muted">{chosen > 0 ? `Vybrané školy: ${chosen} z 3.` : 'Školy zatím nemáš vybrané.'}</span>
              <Link className="btn" href="/cil">Upravit cíl</Link>
            </>) : (<>
              <span className="muted">Zatím nemáš nastavený cíl. Vyber školy, kam se hlásíš, a po každém testu uvidíš, kolik bodů ti chybí.</span>
              <Link className="btn pri" href="/cil">Nastavit cíl →</Link>
            </>)}
            </section>
          )}
          <section className="dx-paper">
            <h2>{n(parent ? 2 : 3)}E-maily</h2>
          <label className="fchk"><input type="checkbox" checked={news} onChange={(e) => toggleNews(e.target.checked)} /><span>Tipy k přípravě na přijímačky</span></label>
          <span className="small muted">E-maily k účtu (potvrzení, pozvánky) ti přijdou vždy.</span>
          </section>
          <section className="dx-paper">
            <h2>{n(parent ? 3 : 4)}Účet</h2>
          <label className="fl"><span className="small muted">Jméno nebo přezdívka</span>
            <div className="krjf"><input className="gin" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} /><button type="button" className="btn" onClick={saveName} disabled={name.trim() === me.name}>Uložit</button></div></label>
          <label className="fl"><span className="small muted">E-mail</span>
            <div className="krjf"><input className="gin" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /><button type="button" className="btn" onClick={saveEmail}>Změnit</button></div></label>
            {plan && <Link className="btn" href="/cenik" style={{ alignSelf: 'flex-start' }}>Změnit balíček</Link>}
          </section>
        </div>
      </div>
    </div>
  );
}
