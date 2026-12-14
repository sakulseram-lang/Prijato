import { notFound } from 'next/navigation';
import { LESSONS, moduleOf } from '@/lib/content';
import cards from '@/content/data/cards.json';
import { LessonView } from '@/components/LessonView';

export const generateStaticParams = () => Object.keys(LESSONS).map((id) => ({ id }));

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = LESSONS[id];
  if (!lesson) notFound();
  const m = moduleOf(id);
  return <LessonView id={id} lesson={lesson} moduleLabel={m ? `Modul ${m.num} · ${m.name}` : ''} cardCount={(cards as Record<string, unknown[]>)[id]?.length ?? 0} />;
}
