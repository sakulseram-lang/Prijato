import { notFound } from 'next/navigation';
import { TESTS } from '@/lib/content';
import { TestRunner } from '@/components/TestRunner';
import { TestFunnel } from '@/components/TestFunnel';

export const generateStaticParams = () => Object.keys(TESTS).map((key) => ({ key }));
export const generateMetadata = async ({ params }: { params: Promise<{ key: string }> }) => ({ title: `${TESTS[(await params).key]?.full ?? 'Test'} – Přijato` });

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const t = TESTS[(await params).key];
  if (!t) notFound();
  const test = { ...t, tasks: t.tasks.map(({ exp: _exp, ...r }) => r) };
  if (t.key === 'vstup') return <TestFunnel test={test} />; // cíl → účet → start testu
  return <TestRunner test={test} />;
}
