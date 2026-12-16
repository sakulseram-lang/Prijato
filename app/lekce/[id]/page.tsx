import { notFound } from 'next/navigation';
import { LESSON_META, moduleOf } from '@/lib/content-meta';
import { LESSONS } from '@/lib/lessons-server';
import { canViewLesson } from '@/lib/access';
import cards from '@/content/data/cards.json';
import { LessonView } from '@/components/LessonView';
import { EmailGate } from '@/components/EmailGate';
import { LockedLesson } from '@/components/LockedLesson';

// Přístup se kontroluje při každém požadavku (nikdy se nesmí uložit jako statická stránka).
export const dynamic = 'force-dynamic';

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = LESSON_META[id];
  if (!meta) notFound();
  // Text lekce se pošle do prohlížeče, jen když uživatel má na lekci nárok (zdarma X.1, jinak balíček).
  const access = await canViewLesson(id, 'ma');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a otevři první lekci zdarma" lead="Výklad, vyřešené příklady a mini-test s vysvětlením chyb. Bez hesla a bez karty." next={`/lekce/${id}`} />;
  if (!access.ok) return <LockedLesson id={id} name={meta.name} subject="ma" loggedIn={access.loggedIn} />;
  const m = moduleOf(id);
  return <LessonView id={id} lesson={LESSONS[id]} moduleLabel={m ? `Modul ${m.num} · ${m.name}` : ''} cardCount={(cards as Record<string, unknown[]>)[id]?.length ?? 0} />;
}
