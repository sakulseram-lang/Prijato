'use client';
import Link from 'next/link';
import { useAccess } from '@/lib/client/access';

/** Pro nezaplaceného návštěvníka: velké tlačítko na první lekci zdarma. Kdo balíček má (nebo zámky nejsou), nevidí nic. */
export function LockBanner({ subject = 'ma', trial }: { subject?: 'ma' | 'cz'; trial?: { href: string; label: string } }) {
  const a = useAccess();
  if (!a.ready || !a.paywall || a[subject] || !trial) return null;
  return <div className="tbtns"><Link className="btn pri big" href={trial.href} style={{ fontSize: 22, padding: '18px 32px' }}>{trial.label}</Link></div>;
}
