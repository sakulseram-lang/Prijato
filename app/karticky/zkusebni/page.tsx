import Link from 'next/link';
import cards from '@/content/data/cards.json';
import { LESSON_META } from '@/lib/content-meta';
import { trialCards, type RawCard } from '@/lib/engine/deck';
import { CardsDeck } from '@/components/CardsDeck';
import { PackageOffer } from '@/components/PackageOffer';
import { getAccess } from '@/lib/access';

export const metadata = { title: 'Zkušební kartičky – Přijato' };
export const dynamic = 'force-dynamic';
const CARDS = cards as unknown as Record<string, RawCard[]>;

/** Zkušební procvičování kartiček zdarma: pár kartiček z různých modulů. Ostatní kartičky jsou v lekcích balíčku. */
export default async function Page() {
  const items = trialCards(CARDS, 12);
  const total = Object.values(CARDS).reduce((a, c) => a + c.length, 0);
  const mods = [...new Set(items.map((x) => x.lesson.split('.')[0]))].length;
  const access = await getAccess();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {(!access.paywall || !access.ma) && (
      <section className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 6, background: 'linear-gradient(135deg,#fff 60%,#6D4AFF12)' }}>
        <b className="sg" style={{ fontSize: 20 }}>🎁 Zkušební kartičky zdarma</b>
        <span>{items.length} kartiček z {mods} různých modulů, ať vidíš, jak se s nimi pracuje. V balíčku Matematika jich máš {total}, rozdělených po lekcích.</span>
        <span className="small muted">Otoč kartičku, zkus si vzpomenout a řekni, jak ti to šlo. Co nejde, se vrátí.</span>
      </section>
      )}
      <CardsDeck items={items} lessonName="" />
      {access.paywall && !access.ma && <PackageOffer subject="ma" loggedIn={access.loggedIn} free={{ href: '/lekce/1.1', label: `Nejdřív zdarma: lekce 1.1 ${LESSON_META['1.1']?.name ?? ''}` }} />}
      <p className="small muted" style={{ margin: 0 }}><Link href="/prehled">← Zpět na přehled lekcí</Link></p>
    </div>
  );
}
