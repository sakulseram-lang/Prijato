'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ProgressOverride, withDefaults, type Progress } from '@/lib/client/progress';
import { ProgressView } from '@/components/ProgressView';

export type Child = { id: string; name: string; data: Partial<Progress> | null };

/** Rodič vidí pokrok propojeného dítěte (jen čtení). Bez propojení nabídne cestu k propojení. */
export function ParentOverview({ kids }: { kids: Child[] }) {
  const [id, setId] = useState(kids[0]?.id);
  const kid = kids.find((k) => k.id === id);
  if (!kid) return <div className="card" style={{ padding: 24 }}><h1 className="h1" style={{ fontSize: 32 }}>Přehled dítěte</h1><p>Zatím nemáte propojené dítě. Propojíte se kódem nebo e-mailem.</p><Link className="btn" href="/ucet">Propojit s dítětem</Link></div>;
  return (
    <>
      {kids.length > 1 && <div className="dx-sub" role="tablist" aria-label="Dítě" style={{ marginTop: 16 }}>{kids.map((k) => <button key={k.id} type="button" role="tab" aria-selected={k.id === id} className={k.id === id ? 'on' : ''} onClick={() => setId(k.id)}>{k.name || 'Dítě'}</button>)}</div>}
      {!kid.data && <p className="small muted">{kid.name || 'Dítě'} zatím nic neprocvičovalo. Až začne, uvidíte to tady.</p>}
      <ProgressOverride.Provider value={withDefaults(kid.data)}><ProgressView parent childName={kid.name} /></ProgressOverride.Provider>
    </>
  );
}
