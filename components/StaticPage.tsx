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
    const click = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const a = t.closest('a[href^="/"]') as HTMLAnchorElement | null;
      if (a && !e.metaKey && !e.ctrlKey && a.target !== '_blank') { e.preventDefault(); router.push(a.getAttribute('href')!); return; }
      const sc = t.closest('[data-scroll]') as HTMLElement | null;
      if (sc) document.getElementById(sc.dataset.scroll!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (t.closest('[data-video]')) setVideo(true);
    };
    const change = (e: Event) => {
      const s = e.target as HTMLSelectElement;
      if (krj && s.dataset?.krj) { const box = el.querySelector('#body'); if (box) { box.outerHTML = krj[s.value] ?? krj['ČR']; const ns = el.querySelector('#krjS') as HTMLSelectElement | null; if (ns) ns.value = s.value; } }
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
      <div ref={root} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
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
