'use client';
import { useState } from 'react';

const OTHER = '__jine';
/** Rodič vybere propojené dítě, nebo zadá e-mail dítěte (dítě se pak jen přihlásí tímto e-mailem). Žák platí sám sobě, bez výběru. */
export function BuyButton({ plan, kids, label = 'Zaplatit', parent = false }: { plan: string; kids: { id: string; name: string }[]; label?: string; parent?: boolean }) {
  const [child, setChild] = useState(kids[0]?.id ?? OTHER);
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const byEmail = parent && (kids.length === 0 || child === OTHER);
  async function go(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr('');
    const body = parent ? (byEmail ? { plan, childEmail: email } : { plan, child }) : { plan };
    const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.url) location.href = j.url; else { setErr(j.error ?? 'Něco se nepovedlo.'); setBusy(false); }
  }
  return <form onSubmit={go} style={{ display: 'grid', gap: 14 }}>
    {parent && kids.length > 0 && (
      <label className="fl"><span className="small muted">Pro koho platíte</span>
        <select className="gin" value={child} onChange={(e) => setChild(e.target.value)}>
          {kids.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
          <option value={OTHER}>Jiné dítě (zadám e-mail)</option>
        </select>
      </label>
    )}
    {byEmail && (
      <label className="fl"><span className="small muted">E-mail dítěte</span>
        <input className="gin" type="email" required autoComplete="off" placeholder="dite@email.cz" value={email} onChange={(e) => setEmail(e.target.value)} />
        <span className="small muted">Dítě se přihlásí tímhle e-mailem a hned má vše odemčené. Pošleme mu i pozvánku, aby se jeho účet propojil s vaším a viděli jste jeho pokrok.</span>
      </label>
    )}
    <button className="btn pri big" disabled={busy} style={{ justifyContent: 'center' }}>{busy ? 'Chvilku…' : label}</button>
    {err && <p role="alert" style={{ color: '#DC2626', margin: 0 }}>{err}</p>}
  </form>;
}
