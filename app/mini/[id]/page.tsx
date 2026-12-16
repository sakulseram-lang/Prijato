import { notFound } from 'next/navigation';
import { LESSON_META } from '@/lib/content-meta';
import { canViewLesson } from '@/lib/access';
import { MiniTest } from '@/components/MiniTest';
import { EmailGate } from '@/components/EmailGate';
import { LockedLesson } from '@/components/LockedLesson';

// Přístup se kontroluje při každém požadavku (nikdy se nesmí uložit jako statická stránka).
export const dynamic = 'force-dynamic';

export default async function MiniPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = LESSON_META[id];
  if (!meta) notFound();
  const access = await canViewLesson(id, 'ma');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a vyzkoušej mini-test zdarma" lead="Šest úloh a po chybě vysvětlení krok za krokem. Bez hesla a bez karty." next={`/mini/${id}`} />;
  if (!access.ok) return <LockedLesson id={id} name={meta.name} subject="ma" loggedIn={access.loggedIn} kind="mini" />;
  return <MiniTest id={id} name={meta.name} />;
}
