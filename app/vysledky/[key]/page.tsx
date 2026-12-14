import { notFound } from 'next/navigation';
import { TESTS } from '@/lib/content';
import { TestResults } from '@/components/TestResults';

export const generateStaticParams = () => Object.keys(TESTS).map((key) => ({ key }));
export const metadata = { title: 'Výsledek testu – Přijato' };

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const t = TESTS[(await params).key];
  if (!t) notFound();
  return <TestResults test={t} />;
}
