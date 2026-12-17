'use client';
import Link from 'next/link';
import { useState } from 'react';

export function BuyForm({ plan, name, price, children }: { plan: string; name: string; price: string; children?: { id: string; name: string }[] }) {
  const [agree, setAgree] = useState(false), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const [who, setWho] = useState('');
  const go = async () => {
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/platba/vytvorit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan, beneficiary: who || undefined }) });
      const j = (await r.json().catch(() => null)) as { url?: string; error?: string } | null;
      if (!r.ok || !j?.url) throw new Error(j?.error ?? 'Nepodařilo se.');
      window.location.href = j.url;
    } catch (e) { setErr((e as Error).message); setBusy(false); }
  };
  return (
    <div className="card" style={{ maxWidth: 520, margin: '0 auto' }}>
      <h2 style={{ marginTop: 0 }}>Balíček {name}</h2>
      <p style={{ fontSize: 28, fontWeight: 800, margin: '4px 0' }}>{price} Kč</p>
      <p className="muted">Platíš jednou, bez dalších plateb. Přístup máš do konce přijímaček. Do 7 dní od zaplacení ti peníze vrátíme.</p>
      {children && children.length > 0 && (
        <label style={{ display: 'block', margin: '12px 0' }}>Pro koho:{' '}
          <select value={who} onChange={(e) => setWho(e.target.value)}>
            <option value="">pro mě</option>
            {children.map((c) => <option key={c.id} value={c.id}>{c.name || 'dítě'}</option>)}
          </select>
        </label>
      )}
      <label style={{ display: 'flex', gap: 8, margin: '12px 0', alignItems: 'flex-start' }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 4 }} />
        <span>Souhlasím s <Link href="/podminky" target="_blank">obchodními podmínkami</Link>.</span>
      </label>
      {err && <p style={{ color: '#DC2626' }}>{err}</p>}
      <button className="btn pri big" disabled={!agree || busy} onClick={go}>{busy ? 'Přesměrovávám…' : `Zaplatit ${price} Kč →`}</button>
      <p className="muted" style={{ fontSize: 13 }}>Platba probíhá na zabezpečené bráně GoPay.</p>
    </div>
  );
}
