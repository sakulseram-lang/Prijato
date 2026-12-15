import { notFound } from 'next/navigation';
import { CZECH_MODULES } from '@/lib/content';
import { CZ_LESSONS } from '@/lib/cz-server';
import { canViewLesson } from '@/lib/access';
import { LessonView } from '@/components/LessonView';
import { LockedLesson } from '@/components/LockedLesson';

export const dynamic = 'force-dynamic';

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = CZ_LESSONS[id];
  if (!l) notFound();
  const access = await canViewLesson(id, 'cz'); // zdarma X.1, jinak balíček Čeština nebo Komplet
  if (!access.ok) return <LockedLesson id={id} name={l.name} subject="cz" loggedIn={access.loggedIn} />;
  const m = CZECH_MODULES.find((x) => x.les.some(([i]) => i === id));
  return <LessonView cz id={id} lesson={{ name: l.name, steps: l.steps }} moduleLabel={m ? `Čeština · modul ${m.num} · ${m.name}` : 'Čeština'} />;
}
