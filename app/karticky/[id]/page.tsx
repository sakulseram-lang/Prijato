import { notFound } from 'next/navigation';
import cards from '@/content/data/cards.json';
import { LESSONS } from '@/lib/content';
import { Cards } from '@/components/Cards';

const CARDS = cards as unknown as Record<string, [string, string, string][]>;
export const generateStaticParams = () => Object.keys(CARDS).map((id) => ({ id }));

export default async function KartyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!CARDS[id] || !LESSONS[id]) notFound();
  return <Cards id={id} name={LESSONS[id].name} cards={CARDS[id]} />;
}
