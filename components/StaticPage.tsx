'use client';
// Vykreslí stránku vygenerovanou z prototypu (content/generated, náš vlastní obsah) a oživí odkazy, posuny, video a odpočet.
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const daysLeft = () => Math.max(0, Math.ceil((new Date('2027-04-12T08:00:00+02:00').getTime() - Date.now()) / 86400000));
const dny = (n: number) => (n === 1 ? 'den' : n < 5 ? 'dny' : 'dní');

export function StaticPage({ html, krj }: { html: string; krj?: Record<string, string> }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const [video, setVideo] = useState(false);
  const sent = useRef<string | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const n = daysLeft();
    el.querySelectorAll('.cdown').forEach((c) => {
      const num = c.querySelector('.cd-n'), b = c.querySelector('b');
      if (num) num.textContent = String(n);
      if (b) b.textContent = `${dny(n)} do přijímaček`;
      if (!n) (c as HTMLElement).style.display = 'none';
    });
    const thanks = (box: Element, email: string) => { box.innerHTML = '<b>✅ Hotovo</b><span class="muted">Statistiku a informace o přijímačkách pošleme na <b></b>.</span>'; box.querySelector('b + span b')!.textContent = email; };
    const sendMail = async (btn: HTMLButtonElement) => {
      const box = btn.closest('.krjmail'), inp = el.querySelector('#krjE') as HTMLInputElement | null, err = el.querySelector('.krjerr');
      if (!box || !inp || !err) return;
      const em = inp.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { err.textContent = 'Zadejte platný e-mail.'; return; }
      err.textContent = ''; btn.disabled = true;
      try {
        const kraj = (el.querySelector('#krjS') as HTMLSelectElement | null)?.value ?? 'ČR';
        const r = await fetch('/api/rodic-email', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, kraj }) });
        if (!r.ok) throw new Error(((await r.json().catch(() => null)) as { error?: string } | null)?.error ?? 'Nepodařilo se odeslat.');
        sent.current = em; thanks(box, em);
      } catch (x) { err.textContent = (x as Error).message; btn.disabled = false; }
    };
    const click = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const a = t.closest('a[href^="/"]') as HTMLAnchorElement | null;
      if (a && !e.metaKey && !e.ctrlKey && a.target !== '_blank') { e.preventDefault(); router.push(a.getAttribute('href')!); return; }
      const sc = t.closest('[data-scroll]') as HTMLElement | null;
      if (sc) document.getElementById(sc.dataset.scroll!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (t.closest('[data-video]')) setVideo(true);
      const mb = t.closest('[data-krjmail]') as HTMLButtonElement | null;
      if (mb) void sendMail(mb);
    };
    const change = (e: Event) => {
      const s = e.target as HTMLSelectElement;
      if (krj && s.dataset?.krj) { const box = el.querySelector('#body'); if (box) { box.outerHTML = krj[s.value] ?? krj['ČR']; const ns = el.querySelector('#krjS') as HTMLSelectElement | null; if (ns) ns.value = s.value; const mb = el.querySelector('.krjmail'); if (mb && sent.current) thanks(mb, sent.current); } }
    };
    el.addEventListener('click', click); el.addEventListener('change', change);
    return () => { el.removeEventListener('click', click); el.removeEventListener('change', change); };
  }, [html, krj, router]);

  useEffect(() => {
    if (!video) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setVideo(false);
    document.body.style.overflow = 'hidden'; window.addEventListener('keydown', k);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); };
  }, [video]);

  return (
    <>
      {/* Skutečný obal (ne display: contents): podle něj Next po přechodu odroluje nahoru. Rozložení jako main.wrap. */}
      <div ref={root} style={{ display: 'flex', flexDirection: 'column', gap: 24 }} dangerouslySetInnerHTML={{ __html: html }} />
      {video && (
        <div className="vmodal" role="dialog" aria-modal="true" aria-label="Ukázka Přijata" onClick={(e) => e.target === e.currentTarget && setVideo(false)}>
          <div className="vinner">
            <button type="button" className="vclose" aria-label="Zavřít video" onClick={() => setVideo(false)}><span aria-hidden="true">✕</span> Zavřít</button>
            <div className="vbox vfull"><div className="vsoon"><span className="vdot big"><svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 L19 12 L8 19 Z" fill="#fff" /></svg></span><b>Video připravujeme</b><span>Tady bude 90sekundová ukázka Přijata.</span></div></div>
          </div>
        </div>
      )}
    </>
  );
}
