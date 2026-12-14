import type { Metadata } from 'next';
import Link from 'next/link';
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
          <Link href="/" className="sg" style={{ fontSize: 24, textDecoration: 'none', color: '#6D4AFF' }}>Přijato</Link>
          <nav style={{ display: 'flex', gap: 16, flex: 1 }}><Link href="/prehled">Lekce</Link><Link href="/cenik">Ceník</Link><Link href="/ucet" style={{ marginLeft: "auto" }}>Účet</Link></nav>
        </header>
        <main id="app" style={{ padding: '0 clamp(16px,4vw,40px) 60px', maxWidth: 1100, margin: '0 auto' }}>{children}</main>
        <footer className="small muted" style={{ textAlign: 'center', padding: 24 }}>Přijato není oficiální aplikace Cermatu.</footer>
      </body>
    </html>
  );
}
