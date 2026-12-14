import { notFound } from 'next/navigation';
import { LESSONS } from '@/lib/content';
import { MiniTest } from '@/components/MiniTest';

export const generateStaticParams = () => Object.keys(LESSONS).map((id) => ({ id }));

export default async function MiniPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!LESSONS[id]) notFound();
  return <MiniTest id={id} name={LESSONS[id].name} />;
}
