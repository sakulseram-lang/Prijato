'use client';
import { useEffect, useRef, useState } from 'react';

const OTHER = '__jine';
const MAX_PARENTS = 3;
type Kid = { id: string; name: string };

/** Okno při koupi ve dvou krocích: 1) komu se odemkne balíček (e-mail dítěte), 2) e-maily rodičů, kteří uvidí jeho pokrok.
 *  Po zaplacení se účty propojí samy: každá strana jen jedním kliknutím potvrdí pozvánku. Žák platí sám sobě, takže v kroku 1 jen vidí svůj e-mail. */
export function BuyButton({ plan, kids, label = 'Zaplatit', parent = false, selfEmail = '' }: { plan: string; kids: Kid[]; label?: string; parent?: boolean; selfEmail?: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [child, setChild] = useState(kids[0]?.id ?? OTHER);
  const [email, setEmail] = useState('');
  const [parents, setParents] = useState<string[]>(['']);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const byEmail = parent && (kids.length === 0 || child === OTHER);
  useEffect(() => { dlg.current?.showModal(); }, []); // kdo přišel koupit, rovnou vidí okno
  const open = () => { setStep(1); setErr(''); dlg.current?.showModal(); };

  const next = (e: React.FormEvent) => { e.preventDefault(); setErr(''); setStep(2); };
  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr('');
    const extra = parents.map((x) => x.trim()).filter(Boolean);
    const body = { plan, parentEmails: extra, ...(parent ? (byEmail ? { childEmail: email } : { child }) : {}) };
    const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.url) location.href = j.url; else { setErr(j.error ?? 'Něco se nepovedlo.'); setBusy(false); }
  }
  const setP = (i: number, v: string) => setParents((a) => a.map((x, k) => (k === i ? v : x)));

  return <>
    <button type="button" className="btn pri big" style={{ justifyContent: 'center' }} onClick={open}>{label}</button>
    <dialog ref={dlg} className="buydlg" aria-labelledby="buydlg-h" onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
      <div className="buydlg-in">
        <div className="buydlg-top"><span className="small muted">Krok {step} ze 2</span><button type="button" className="linkbtn" onClick={() => dlg.current?.close()}>Zavřít</button></div>
        {step === 1 ? (
          <form onSubmit={next} style={{ display: 'grid', gap: 14 }}>
            <h2 id="buydlg-h" style={{ margin: 0 }}>{parent ? 'Komu balíček odemkneme?' : 'Balíček se odemkne na tvém účtu'}</h2>
            {parent ? <>
              {kids.length > 0 && (
                <label className="fl"><span className="small muted">Dítě</span>
                  <select className="gin" value={child} onChange={(e) => setChild(e.target.value)}>
                    {kids.map((k) => <option key={k.id} value={k.id}>{k.name} (propojené)</option>)}
                    <option value={OTHER}>Jiné dítě (zadám e-mail)</option>
                  </select>
                </label>
              )}
              {byEmail && (
                <label className="fl"><span className="small muted">E-mail dítěte</span>
                  <input className="gin" type="email" required autoComplete="off" placeholder="dite@email.cz" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <span className="small muted">Dítě se přihlásí tímto e-mailem a má hned vše odemčené. Účet ještě mít nemusí.</span>
                </label>
              )}
            </> : <p className="muted" style={{ margin: 0 }}>{selfEmail || 'Tvůj e-mail'}</p>}
            <button className="btn pri big" style={{ justifyContent: 'center' }}>Pokračovat</button>
          </form>
        ) : (
          <form onSubmit={pay} style={{ display: 'grid', gap: 14 }}>
            <h2 id="buydlg-h" style={{ margin: 0 }}>Kdo z rodičů uvidí pokrok?</h2>
            <p className="muted" style={{ margin: 0 }}>{parent ? 'Vy se s dítětem propojíte po zaplacení, dítě to potvrdí jedním kliknutím. Chcete přidat i druhého rodiče?' : 'Zadej e-mail rodičů. Dostanou pozvánku a po potvrzení uvidí tvůj pokrok. Můžeš to i přeskočit a propojit se později v účtu.'}</p>
            {parents.map((v, i) => (
              <label className="fl" key={i}><span className="small muted">{parent ? 'E-mail dalšího rodiče' : `E-mail rodiče ${parents.length > 1 ? i + 1 : ''}`}</span>
                <input className="gin" type="email" autoComplete="off" placeholder="rodic@email.cz" value={v} onChange={(e) => setP(i, e.target.value)} />
              </label>
            ))}
            {parents.length < MAX_PARENTS && <button type="button" className="linkbtn" style={{ justifySelf: 'start' }} onClick={() => setParents((a) => [...a, ''])}>+ Přidat dalšího rodiče</button>}
            {err && <p role="alert" style={{ color: '#DC2626', margin: 0 }}>{err}</p>}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn" onClick={() => { setStep(1); setErr(''); }}>Zpět</button>
              <button className="btn pri big" disabled={busy} style={{ flex: 1, justifyContent: 'center' }}>{busy ? 'Chvilku…' : label}</button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  </>;
}
