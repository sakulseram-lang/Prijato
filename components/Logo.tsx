import Link from 'next/link';

// Značka Přijato: písmeno P se zelenou fajfkou v očku, za ním „řijato“ (jako v prototypu).
export const LogoMark = ({ w = 15.8, h = 19 }: { w?: number; h?: number }) => (
  <svg width={w} height={h} viewBox="0 -1 83 101" aria-hidden="true" style={{ display: 'inline-block', verticalAlign: 'baseline', overflow: 'visible' }}>
    <path d="M9 0 V100" stroke="#6D4AFF" strokeWidth="18" />
    <path d="M9 9 H40 C62 9 72 20 72 33.5 C72 47 62 58 40 58 H9" stroke="#6D4AFF" strokeWidth="18" fill="none" strokeLinejoin="round" />
    <path d="M29 34 L36.5 41.5 L51 26" stroke="#16A34A" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Logo = () => (
  <Link className="logo" href="/" aria-label="Přijato – domů"><LogoMark /><span>řijato</span></Link>
);
