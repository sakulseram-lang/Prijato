import { notFound } from 'next/navigation';
import { CZ_LESSONS } from '@/lib/cz-server';
import { canViewLesson } from '@/lib/access';
import { CzMini } from '@/components/CzMini';
import { EmailGate } from '@/components/EmailGate';
import { LockedLesson } from '@/components/LockedLesson';

export const dynamic = 'force-dynamic';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = CZ_LESSONS[id];
  if (!l) notFound();
  const access = await canViewLesson(id, 'cz');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a vyzkoušej mini-test z češtiny zdarma" lead="Úlohy s vysvětlením každé chyby. Bez hesla a bez karty." next={`/cestina/mini/${id}`} />;
  if (!access.ok) return <LockedLesson id={id} name={l.name} subject="cz" loggedIn={access.loggedIn} kind="mini" />;
  return <CzMini id={id} name={l.name} bank={l.bank} />;
}
