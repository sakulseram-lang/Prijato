import { notFound } from 'next/navigation';
import { TESTS } from '@/lib/content';
import { TestResults } from '@/components/TestResults';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(TESTS).map((key) => ({ key }));
export const metadata = { title: 'Výsledek testu – Přijato' };

// Výsledek se čte z prohlížeče (localStorage). Zadání a rozbor úloh si TestResults dotáhne ze serveru, a to jen s nárokem na test.
export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const t = TESTS[(await params).key];
  if (!t) notFound();
  return <TestResults test={t} />;
}
