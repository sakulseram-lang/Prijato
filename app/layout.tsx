import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/Logo';
import './globals.css';
import './prototype-injected.css';

export const metadata: Metadata = { title: 'Přijato – příprava na přijímačky', description: 'Cermat tě nezaskočí. Matematika a čeština pro deváťáky.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header style={{ padding: '14px clamp(16px,4vw,40px)', display: 'flex', gap: 24, alignItems: 'center' }}>
          <Logo />
          <nav style={{ display: 'flex', gap: 16, flex: 1, flexWrap: 'wrap' }}><Link href="/prehled">Matematika</Link><Link href="/cestina">Čeština</Link><Link href="/testy">Procvičování</Link><Link href="/pokrok">Můj pokrok</Link><Link href="/cenik">Ceník</Link><Link href="/ucet" style={{ marginLeft: "auto" }}>Účet</Link></nav>
        </header>
        <main id="app" style={{ padding: '0 clamp(16px,4vw,40px) 60px', maxWidth: 1100, margin: '0 auto' }}>{children}</main>
        <footer className="small muted" style={{ textAlign: 'center', padding: 24 }}>Přijato není oficiální aplikace Cermatu. · <Link href="/navod">Jak se učit</Link> · <Link href="/podminky">Podmínky</Link> · <Link href="/soukromi">Ochrana údajů</Link></footer>
      </body>
    </html>
  );
}
