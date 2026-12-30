import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { ProgressSync } from '@/components/ProgressSync';
import { SITE } from '@/lib/site';
import './prototype-injected.css';
import './globals.css';

export const metadata: Metadata = { title: 'Přijato – příprava na přijímačky', description: 'Cermat tě nezaskočí. Matematika a čeština pro deváťáky.' };

export const viewport: Viewport = { colorScheme: 'only light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ProgressSync />
        <SiteHeader />
        <main className="wrap" id="app">{children}</main>
        <footer className="foot"><div className="wrap"><b>Přijato</b><span>Cermat tě nezaskočí.</span><span className="small muted">{SITE.provozovatel && <>Provozuje {SITE.provozovatel} · </>}<a href={`mailto:${SITE.email}`}>{SITE.email}</a>{SITE.telefon && <> · {SITE.telefon}</>}{SITE.ico && <> · IČO {SITE.ico}</>}</span><span className="small muted"><Link href="/navod">Jak se učit</Link> · <Link href="/podminky">Podmínky</Link> · <Link href="/soukromi">Ochrana údajů</Link></span><span className="small muted" style={{ flex: '1 1 320px', textAlign: 'right' }}>Přijato není oficiální aplikace Cermatu (CZVV) a není s ním nijak spojené.</span></div></footer>
      </body>
    </html>
  );
}
