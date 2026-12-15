import { notFound } from 'next/navigation';
import { LESSON_META } from '@/lib/content-meta';
import { canViewLesson } from '@/lib/access';
import { MiniTest } from '@/components/MiniTest';
import { LockedLesson } from '@/components/LockedLesson';

// Přístup se kontroluje při každém požadavku (nikdy se nesmí uložit jako statická stránka).
export const dynamic = 'force-dynamic';

export default async function MiniPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = LESSON_META[id];
  if (!meta) notFound();
  const access = await canViewLesson(id, 'ma');
  if (!access.ok) return <LockedLesson id={id} name={meta.name} subject="ma" loggedIn={access.loggedIn} kind="mini" />;
  return <MiniTest id={id} name={meta.name} />;
}
