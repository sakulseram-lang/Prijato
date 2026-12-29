'use client';
import { useState } from 'react';

/** Rodič pošle odkaz na krátký test dítěti: na telefonu nabídka sdílení, jinde se odkaz zkopíruje. */
export function ShareTest({ className = 'btn' }: { className?: string }) {
  const [msg, setMsg] = useState('');
  const send = async () => {
    const url = `${location.origin}/rychly-test`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Přijato', text: 'Zkus si 5 úloh z přijímaček. Zabere to asi 5 minut.', url }); return; }
      catch (e) { if ((e as Error).name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); setMsg('Odkaz je zkopírovaný, stačí ho vložit do zprávy.'); }
    catch { setMsg(`Odkaz pro dítě: ${url}`); }
  };
  return <>
    <button type="button" className={className} onClick={send}>Poslat test dítěti</button>
    {msg && <span role="status" className="small" style={{ overflowWrap: 'anywhere' }}>{msg}</span>}
  </>;
}
