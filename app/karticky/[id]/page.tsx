import { notFound } from 'next/navigation';
import cards from '@/content/data/cards.json';
import { LESSONS } from '@/lib/content';
import { buildItems, type RawCard } from '@/lib/engine/deck';
import { CardsDeck } from '@/components/CardsDeck';

const CARDS = cards as unknown as Record<string, RawCard[]>;
export const generateStaticParams = () => Object.keys(CARDS).map((id) => ({ id }));

export default async function KartyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!CARDS[id] || !LESSONS[id]) notFound();
  return <CardsDeck items={buildItems(CARDS, id)} lessonId={id} lessonName={LESSONS[id].name} />;
}
