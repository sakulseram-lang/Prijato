'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/Logo';
import { useAccess } from '@/lib/client/access';

const on = (p: string, re: RegExp) => re.test(p);
export function SiteHeader() {
  const p = usePathname() || '/';
  const ac = useAccess();
  const [open, setOpen] = useState(false);
  const owns = ac.ready && ac.paywall && ac.loggedIn && ac.ma && ac.cz;
  // Kdo má Komplet, nepotřebuje reklamu na věci zdarma ani ceník: CSS ve globals.css schová značené části.
  useEffect(() => { document.documentElement.toggleAttribute('data-komplet', owns); }, [owns]);
  useEffect(() => { setOpen(false); }, [p]);
  const guest = !ac.loggedIn;
  const parent = ac.role === 'rodic';
  // Nepřihlášený návštěvník vidí krátké menu k úvodní stránce, přihlášený svoje části aplikace. Rodič jen Domů a Pokrok dítěte.
  const links: [string, string, boolean][] = guest ? [
    ['/#zdarma', 'Podívejte se do aplikace', false],
    ['/#pro-rodice', 'Pro rodiče', false],
    ['/cenik', 'Cena', p.startsWith('/cenik')],
    ['/prehled', 'Lekce', on(p, /^\/(prehled|lekce|mini|karticky|cestina|navod)/)],
    ['/#body-loni', 'Kolik bodů stačilo loni?', false],
  ] : parent ? [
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
    <header className={`top${guest ? ' guest' : ''}${open ? ' open' : ''}`}><div className="wrap">
      <Logo />
      {/* Než se zjistí přihlášení, menu drží místo, ale není vidět (jinak by přihlášenému problikla nabídka pro návštěvníky). */}
      <nav id="hlavni-menu" className="nav" aria-label="Hlavní menu" style={ac.ready ? undefined : { visibility: 'hidden' }}>
        {links.map(([h, t, a]) => <Link key={h} href={h} className={a ? 'on' : undefined} onClick={() => setOpen(false)}>{t}</Link>)}
        {!guest && !owns && <Link className={`navcta${p.startsWith('/cenik') ? ' on' : ''}`} href="/cenik" onClick={() => setOpen(false)}>Ceník</Link>}
      </nav>
      <span className="top-gap" />
      {ac.ready && (guest
        ? <Link className={`navlogin${p.startsWith('/prihlaseni') ? ' on' : ''}`} href="/prihlaseni">Přihlásit se</Link>
        : <Link className="me" href="/ucet" aria-label="Můj účet"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 20 C5.5 15.5 18.5 15.5 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></Link>)}
      <button type="button" className="menubtn" aria-expanded={open} aria-controls="hlavni-menu" onClick={() => setOpen((x) => !x)}>
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">{open
          ? <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          : <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />}</svg>
        Menu
      </button>
    </div></header>
  );
}
