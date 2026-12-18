'use client';
import { useState } from 'react';

export function BuyButton({ plan, kids, label = 'Zaplatit' }: { plan: string; kids: { id: string; name: string }[]; label?: string }) {
  const [child, setChild] = useState(kids[0]?.id ?? '');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true); setErr('');
    const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan, child: child || undefined }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.url) location.href = j.url; else { setErr(j.error ?? 'Něco se nepovedlo.'); setBusy(false); }
  }
  return <div style={{ display: 'grid', gap: 12 }}>
    {kids.length > 0 && <label>Pro koho platíte: <select value={child} onChange={(e) => setChild(e.target.value)}>{kids.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></label>}
    <button className="btn pri big" disabled={busy} onClick={go}>{busy ? 'Chvilku…' : label}</button>
    {err && <p role="alert" style={{ color: '#DC2626', margin: 0 }}>{err}</p>}
  </div>;
}
