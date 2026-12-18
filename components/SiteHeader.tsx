'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Logo } from '@/components/Logo';
import { useAccess } from '@/lib/client/access';

const on = (p: string, re: RegExp) => re.test(p);
export function SiteHeader() {
  const p = usePathname() || '/';
  const ac = useAccess();
  const owns = ac.ready && ac.paywall && ac.loggedIn && ac.ma && ac.cz;
  // Kdo má Komplet, nepotřebuje reklamu na věci zdarma ani ceník: CSS ve globals.css schová značené části.
  useEffect(() => { document.documentElement.toggleAttribute('data-komplet', owns); }, [owns]);
  const parent = ac.role === 'rodic';
  // Rodič vidí jen Domů a Pokrok dítěte (učí se dítě, ne rodič).
  const links: [string, string, boolean][] = parent ? [
    ['/', 'Domů', p === '/'],
    ['/rodic', 'Pokrok dítěte', on(p, /^\/(rodic|pokrok)/)],
  ] : [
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
      {!owns && <Link className={`navcta${p.startsWith('/cenik') ? ' on' : ''}`} href="/cenik">Ceník</Link>}
      <Link className="me" href="/ucet" aria-label="Můj účet"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 20 C5.5 15.5 18.5 15.5 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></Link>
    </div></header>
  );
}
