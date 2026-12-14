import { notFound } from 'next/navigation';
import { CZ_LESSONS, CZECH_MODULES } from '@/lib/content';
import { LessonView } from '@/components/LessonView';

export const generateStaticParams = () => Object.keys(CZ_LESSONS).map((id) => ({ id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = CZ_LESSONS[id];
  if (!l) notFound();
  const m = CZECH_MODULES.find((x) => x.les.some(([i]) => i === id));
  return <LessonView cz id={id} lesson={{ name: l.name, steps: l.steps }} moduleLabel={m ? `Čeština · modul ${m.num} · ${m.name}` : 'Čeština'} />;
}
