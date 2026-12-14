import { notFound } from 'next/navigation';
import { CZ_LESSONS } from '@/lib/content';
import { CzMini } from '@/components/CzMini';

export const generateStaticParams = () => Object.keys(CZ_LESSONS).map((id) => ({ id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const l = CZ_LESSONS[id];
  if (!l) notFound();
  return <CzMini id={id} name={l.name} bank={l.bank} />;
}
