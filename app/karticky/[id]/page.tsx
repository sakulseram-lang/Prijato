import { notFound } from 'next/navigation';
import cards from '@/content/data/cards.json';
import { LESSON_META } from '@/lib/content-meta';
import { canViewLesson } from '@/lib/access';
import { buildItems, type RawCard } from '@/lib/engine/deck';
import { CardsDeck } from '@/components/CardsDeck';
import { EmailGate } from '@/components/EmailGate';
import { LockedLesson } from '@/components/LockedLesson';

const CARDS = cards as unknown as Record<string, RawCard[]>;

// Přístup se kontroluje při každém požadavku (nikdy se nesmí uložit jako statická stránka).
export const dynamic = 'force-dynamic';

export default async function KartyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = LESSON_META[id];
  if (!CARDS[id] || !meta) notFound();
  const access = await canViewLesson(id, 'ma');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a vyzkoušej kartičky zdarma" lead="Otoč kartičku, zkus si vzpomenout a řekni, jak ti to šlo. Bez hesla a bez karty." next={`/karticky/${id}`} />;
  if (!access.ok) return <LockedLesson id={id} name={meta.name} subject="ma" loggedIn={access.loggedIn} kind="karticky" />;
  return <CardsDeck items={buildItems(CARDS, id)} lessonId={id} lessonName={meta.name} />;
}
