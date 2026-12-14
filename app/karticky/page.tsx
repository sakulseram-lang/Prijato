import cards from '@/content/data/cards.json';
import { LESSONS } from '@/lib/content';
import { buildItems, sortLessons, type RawCard } from '@/lib/engine/deck';
import { CardsDeck } from '@/components/CardsDeck';

export const metadata = { title: 'Kartičky – Přijato' };
const ALL = cards as unknown as Record<string, RawCard[]>;

export default function KartickyPage() {
  const lessons = sortLessons(Object.keys(ALL)).map((id) => ({ id, name: LESSONS[id]?.name ?? id, count: ALL[id].length }));
  return <CardsDeck items={buildItems(ALL)} lessons={lessons} />;
}
