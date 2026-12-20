'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
import { TERMS_VERSION } from '@/lib/legal';
import { useProgress } from '@/lib/client/progress';
import { dayNo, streakLength } from '@/lib/engine/leitner';
import { Avatar, IcCheck, IcLock, IcLogout, IcMail, IcTarget, IcFlame, IcPlus } from '@/components/Icons';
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

  const otherName = (l: LinkRow) => l.name || l.invitedEmail || (parent ? 'dítě' : 'rodič');
  const kidNames = active.map(otherName).join(', ');
  const unlocked = plan ? (plan.plan === 'komplet' ? 'oba předměty' : plan.plan === 'matematika' ? 'matematiku' : 'češtinu') : '';
  const feats: [boolean, string][] = plan ? [
    [true, 'Všechny lekce a mini-testy'], [true, 'Testy nanečisto s rozborem'], [true, 'Denní procvičování bez omezení'], [plan.plan === 'komplet', 'Matematika i čeština'],
  ] : [[true, 'Vstupní test'], [true, 'První lekce z každého modulu'], [false, 'Ostatní lekce, testy a procvičování']];

  const connect = (
    <>
      <div className="dx-sect"><b>{parent ? 'Váš kód pro dítě' : 'Tvůj kód pro rodiče'}</b>
        <div className="dx-codebox">
          {code ? <><span className="dx-code">{code}</span><button type="button" className="linkbtn" onClick={copy}>{copied ? 'Zkopírováno ✓' : 'Kopírovat'}</button></> : <button type="button" className="btn" onClick={makeCode}>Vytvořit kód</button>}
        </div>
        <span className="small muted">{parent ? 'Dítě ho zadá ve svém účtu.' : 'Rodič ho zadá ve svém účtu. Kód platí 7 dní.'}</span>
      </div>
      <div className="dx-sect"><b>{parent ? 'Zadejte kód z účtu dítěte' : 'Zadej kód z účtu rodiče'}</b>
        <form onSubmit={useCode} className="krjf"><input className="gin" name="code" placeholder="ABCD-1234" required autoCapitalize="characters" aria-label="Kód" style={{ textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700 }} /><button className="btn pri">Propojit</button></form>
      </div>
      <div className="dx-sect"><b>{parent ? 'Nebo pozvěte dítě e-mailem' : 'Nebo pošli rodiči pozvánku e-mailem'}</b>
        <form onSubmit={invite} className="krjf"><input className="gin" type="email" name="email" inputMode="email" placeholder={parent ? 'E-mail dítěte' : 'rodic@email.cz'} required aria-label="E-mail" /><button className="btn">Pozvat</button></form>
      </div>
    </>
  );

  return (
    <div className="dx">
      <header className="dx-head">
        <Avatar name={me.name || me.email} size={64} square />
        <div className="dx-headtx">
          <span className="dx-eyebrow">{parent ? 'Účet rodiče' : 'Účet žáka'} · s námi od {fmt(me.since)}</span>
          <h1>{parent ? 'Dobrý den' : 'Ahoj'}{me.name ? `, ${me.name}` : ''}</h1>
          <p>{me.email}</p>
        </div>
        <div className="dx-headact">
          {parent ? <Link className="btn pri" href="/rodic">Pokrok dítěte →</Link> : <Link className="btn pri" href="/pokrok">Můj pokrok →</Link>}
          <button type="button" className="btn" onClick={async () => { await sb.auth.signOut(); router.push('/'); router.refresh(); }}><IcLogout size={16} /> Odhlásit se</button>
        </div>
      </header>

      {!parent && (
        <div className="dx-kpis">
          <div><span>Testy nanečisto</span><b>{attempts.length}</b></div>
          <div><span>Poslední test</span><b>{last ? `${last.got}/${last.max}` : '–'}</b></div>
          <div><span>Dní v řadě</span><b><IcFlame size={22} className="dx-flame" /> {streak}</b></div>
          <div><span>{p.goal.points ? 'Cílové body' : 'Cílové školy'}</span><b>{p.goal.points ?? (chosen || '–')}</b></div>
        </div>
      )}

      {msg && <p className={`fb ${msg.ok ? 'ok' : 'bad'}`} role="status" style={{ margin: 0 }}>{msg.t}</p>}

      {invites.length > 0 && (
        <section className="dx-paper">
          <h2><span className="dx-ic"><IcMail size={18} /></span>Pozvánky pro {parent ? 'vás' : 'tebe'}</h2>
          {invites.map((i) => (
            <div key={i.link_id} className="dx-row warn">
              <span><b>{i.initiator_name || 'Někdo'}</b> {i.initiated_by === 'parent' ? (parent ? 'vás zve k propojení jako rodiče.' : 'tě zve k propojení jako rodič.') : (parent ? 'vás zve k propojení jako dítě.' : 'tě zve k propojení jako dítě.')}</span>
              <div className="tbtns">
                <button type="button" className="btn pri" onClick={() => call('accept_link', { p_link: i.link_id }, 'Hotovo, účty jsou propojené.')}>Přijmout</button>
                <button type="button" className="btn" onClick={() => call('revoke_link', { p_link: i.link_id }, 'Pozvánka je odmítnutá.')}>Odmítnout</button>
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="dx-cols">
        <div className="dx-stack">
          <section className="dx-paper">
            <h2><span className="dx-num">1</span>{parent ? 'Propojení s dítětem' : 'Propojení s rodičem'}</h2>
            {active.map((l) => (
              <div key={l.id} className="dx-linkcard">
                <div className="dx-row ok">
                  <Avatar name={otherName(l)} size={40} square />
                  <div className="dx-grow"><b>{otherName(l)}</b><span className="dx-okt"><IcCheck size={14} /> Propojeno</span></div>
                  {parent && <Link className="btn pri" href="/rodic">Přehled dítěte →</Link>}
                </div>
                <span className="small muted">{parent ? 'Vidíte testy, procvičování, pokrok i cíl dítěte. Nic za něj ale nevyplníte ani nezměníte.' : 'Rodič vidí tvoje testy, procvičování, pokrok a cíl. Nemůže za tebe nic vyplňovat ani měnit.'}</span>
                {l.needsConsent && l.otherId && <button type="button" className="btn pri" onClick={() => call('give_parent_consent', { p_child: l.otherId, p_version: TERMS_VERSION }, 'Souhlas je uložený.')}>Dávám souhlas s používáním Přijata</button>}
                <button type="button" className="linkbtn dx-danger" onClick={() => confirm('Opravdu zrušit propojení?') && call('revoke_link', { p_link: l.id }, 'Propojení je zrušené.')}>Zrušit propojení</button>
              </div>
            ))}
            {pending.map((l) => (
              <div key={l.id} className="dx-linkcard">
                <div className="dx-row warn"><span>⏳ Pozvánka čeká na přijetí{l.invitedEmail ? <> · <b>{l.invitedEmail}</b></> : null}.</span></div>
                <button type="button" className="linkbtn" onClick={() => call('revoke_link', { p_link: l.id }, 'Pozvánka je zrušená.')}>Zrušit pozvánku</button>
              </div>
            ))}
            {links.length === 0 && <span className="muted">{parent ? 'Zadejte kód z účtu dítěte (najde ho v sekci Můj účet). Nebo ať dítě zadá váš kód, případně mu pošlete pozvánku e-mailem.' : 'Propoj si účet s rodičem. Rodič se přihlásí sám a uvidí tvoje výsledky a pokrok.'}</span>}
            {links.length === 0 ? connect : (
              <details className="dx-more"><summary><IcPlus size={16} /> {parent ? 'Propojit dalšího rodiče nebo dítě' : 'Propojit dalšího rodiče'}</summary><div className="dx-morein">{connect}</div></details>
            )}
          </section>

          {!parent && (
            <section className="dx-paper">
              <h2><span className="dx-num">2</span>Cílová škola</h2>
              {chosen > 0 || p.goal.points ? (<>
                <div className="ubig">{p.goal.points ? `${p.goal.points} bodů` : `${chosen} ${chosen === 1 ? 'škola' : chosen < 5 ? 'školy' : 'škol'}`}</div>
                <span className="muted">{chosen > 0 ? `Vybrané školy: ${chosen} z 3.` : 'Školy zatím nemáš vybrané.'}</span>
                <Link className="btn" href="/cil"><IcTarget size={16} /> Upravit cíl</Link>
              </>) : (<>
                <span className="muted">Zatím nemáš nastavený cíl. Vyber školy, kam se hlásíš, a po každém testu uvidíš, kolik bodů ti chybí.</span>
                <Link className="btn pri" href="/cil">Nastavit cíl →</Link>
              </>)}
            </section>
          )}

          <section className="dx-paper">
            <h2><span className="dx-num">{parent ? 2 : 3}</span>E-maily</h2>
            <label className="dx-check"><input type="checkbox" checked={news} onChange={(e) => toggleNews(e.target.checked)} /><span><b>Tipy k přípravě na přijímačky</b><small>Krátké rady, jak {parent ? 'dítěti s přípravou pomoct' : 'se líp připravit'}.</small></span></label>
            <span className="small muted">E-maily k účtu (potvrzení, pozvánky) {parent ? 'vám' : 'ti'} přijdou vždy.</span>
          </section>

          <section className="dx-paper">
            <h2><span className="dx-num">{parent ? 3 : 4}</span>Účet</h2>
            <label className="fl"><span className="small muted">Jméno nebo přezdívka</span>
              <div className="krjf"><input className="gin" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} /><button type="button" className="btn" onClick={saveName} disabled={name.trim() === me.name}>Uložit</button></div></label>
            <label className="fl"><span className="small muted">E-mail</span>
              <div className="krjf"><input className="gin" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /><button type="button" className="btn" onClick={saveEmail}>Změnit</button></div></label>
          </section>
        </div>

        <aside className="dx-plan" aria-label="Balíček">
          <div className="dx-plan-top">
            <div className="dx-plan-k"><span>{parent ? 'Váš balíček' : 'Tvůj balíček'}</span><span>2026/27</span></div>
            <b className="dx-plan-n">{plan ? PLAN_N[plan.plan] : 'Zdarma'}</b>
            <span className="dx-plan-s">{active.length ? `${parent ? 'Pro dítě' : 'Rodič'}: ${kidNames}` : plan ? `Odemčeno: ${unlocked}` : (parent ? 'Balíček zatím není koupený' : 'Vstupní test a první lekce z každého modulu.')}</span>
          </div>
          <ul className="dx-feat">
            {feats.map(([ok, t]) => <li key={t} className={ok ? '' : 'off'}>{ok ? <IcCheck size={18} className="dx-yes" /> : <IcLock size={18} />}{t}</li>)}
          </ul>
          <div className="dx-plan-row"><span>Platí do</span><b>{plan ? fmt(plan.valid_until) : '–'}</b></div>
          {plan ? <Link className="dx-plan-link" href="/cenik">{plan.plan === 'komplet' ? 'Podívat se do ceníku' : 'Změnit balíček'}</Link> : <>
            <Link className="btn pri dx-plan-cta" href="/cenik">Odemknout vše →</Link>
            <Link className="dx-plan-link" href="/cenik">Porovnat balíčky v ceníku</Link>
          </>}
        </aside>
      </div>
    </div>
  );
}
