'use client';
import Link from 'next/link';
import { useAccess } from '@/lib/client/access';

const TXT = {
  ma: { pkg: 'Matematika', free: ['vstupní test z matematiky s rozborem', 'první lekce z každého modulu', 'prvních 8 příkladů denního procvičování'], paid: ['všechny lekce a mini-testy', 'neomezeně testů nanečisto', 'denní procvičování od algoritmu', 'Můj pokrok se statistikami'] },
  cz: { pkg: 'Čeština', free: ['první lekce z každého modulu', 'prvních 8 příkladů denního procvičování'], paid: ['všechny lekce a mini-testy', 'testy z češtiny', 'denní procvičování', 'Můj pokrok se statistikami'] },
} as const;

/** Pruh pro nezaplaceného návštěvníka: co má zdarma, co dostane s balíčkem. Kdo balíček má (nebo zámky nejsou), nevidí nic. */
export function LockBanner({ subject = 'ma', trial }: { subject?: 'ma' | 'cz'; trial?: { href: string; label: string } }) {
  const a = useAccess();
  if (!a.ready || !a.paywall || a[subject]) return null;
  const t = TXT[subject];
  return (
    <section className="card" style={{ padding: 20, display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center', border: '2px solid #6D4AFF', background: 'linear-gradient(135deg,#fff 60%,#6D4AFF12)' }}>
      <div style={{ flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <b className="sg" style={{ fontSize: 20 }}>🔓 Zdarma máš: {t.free.join(' · ')}</b>
        <span><b>S balíčkem {t.pkg} navíc:</b> {t.paid.join(' · ')}.</span>
      </div>
      <div className="navrow">{trial && <Link className="btn pri big" href={trial.href}>{trial.label}</Link>}<Link className={trial ? 'btn' : 'btn pri'} href="/cenik">Odemknout {t.pkg} →</Link>{!a.loggedIn && <Link className="btn" href="/prihlaseni">Už mám účet</Link>}</div>
    </section>
  );
}
