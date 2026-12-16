import { notFound } from 'next/navigation';
import { CZ_LESSONS } from '@/lib/cz-server';
import { canViewLesson } from '@/lib/access';
import { buildItems } from '@/lib/engine/deck';
import { CardsDeck } from '@/components/CardsDeck';
import { EmailGate } from '@/components/EmailGate';
import { LockedLesson } from '@/components/LockedLesson';

// Přístup se kontroluje při každém požadavku (nikdy se nesmí uložit jako statická stránka).
export const dynamic = 'force-dynamic';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = CZ_LESSONS[id];
  if (!l || !l.cards.length) notFound();
  const access = await canViewLesson(id, 'cz');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a vyzkoušej kartičky z češtiny zdarma" lead="Otoč kartičku, zkus si vzpomenout a řekni, jak ti to šlo. Bez hesla a bez karty." next={`/cestina/karticky/${id}`} />;
  if (!access.ok) return <LockedLesson id={id} name={l.name} subject="cz" loggedIn={access.loggedIn} kind="karticky" />;
  return <CardsDeck items={buildItems({ [id]: l.cards }, id)} lessonId={id} lessonName={l.name} backHref={`/cestina/lekce/${id}`} subject="cj" />;
}
