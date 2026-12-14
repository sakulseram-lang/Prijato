import type { ReactNode } from 'react';

export const Tick = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true" style={{ flex: 'none' }}>
    <circle cx="13" cy="13" r="13" fill="#16A34A" />
    <path d="M7.5 13.5 L11.5 17.5 L19 9" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const H = ({ html, className, as: T = 'div' }: { html: string; className?: string; as?: 'div' | 'span' | 'p' }) => <T className={className} dangerouslySetInnerHTML={{ __html: html }} />; // jen vlastní obsah z content/data

export type Pkg = { id: string; name: string; price: string; note: string; col: string; desc: string; cta: string; items: string[]; top?: boolean; was?: string };

export function PkgCard({ p, compact, href }: { p: Pkg; compact?: boolean; href: string }): ReactNode {
  return (
    <div className={`card pkg${p.top ? ' best' : ''}`}>
      {p.top && <span className="pbest">Nejvýhodnější</span>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span className="pdot" style={{ background: p.col }} /><b style={{ fontSize: 20 }}>{p.name}</b></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span className="price">{p.price}</span><span className="small muted">{p.note}</span>
        {p.was && <span className="small muted" style={{ textDecoration: 'line-through' }}>{p.was}</span>}
      </div>
      <p className="muted" style={{ margin: 0, fontSize: 15 }}>{p.desc}</p>
      {!compact && <ul>{p.items.map((t, i) => <li key={i}><Tick size={20} /><span>{t}</span></li>)}</ul>}
      <a className={`btn ${p.top ? 'pri ' : ''}big`} href={href}>{p.cta}{p.top ? ' →' : ''}</a>
    </div>
  );
}
