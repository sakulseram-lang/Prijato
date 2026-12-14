'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';

const on = (p: string, re: RegExp) => re.test(p);
export function SiteHeader() {
  const p = usePathname() || '/';
  const links: [string, string, boolean][] = [
    ['/', 'Domů', p === '/'],
    ['/prehled', 'Lekce', on(p, /^\/(prehled|lekce|mini|karticky|cestina|navod)/)],
    ['/procvicovani', 'Procvičování', on(p, /^\/(procvicovani|denni|cil)/)],
    ['/testy', 'Testy nanečisto', on(p, /^\/(testy|test|vysledky|souhrnny-test|statistiky-testu)/)],
    ['/pokrok', 'Můj pokrok', on(p, /^\/(pokrok|rodic)/)],
  ];
  return (
    <header className="top"><div className="wrap">
      <Logo />
      <nav className="nav" aria-label="Hlavní menu">{links.map(([h, t, a]) => <Link key={h} href={h} className={a ? 'on' : undefined}>{t}</Link>)}</nav>
      <span style={{ flex: 1 }} />
      <Link className={`navcta${p.startsWith('/cenik') ? ' on' : ''}`} href="/cenik">Ceník</Link>
      <Link className="me" href="/ucet" aria-label="Můj účet"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 20 C5.5 15.5 18.5 15.5 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></Link>
    </div></header>
  );
}
