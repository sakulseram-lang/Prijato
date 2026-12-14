import { notFound } from 'next/navigation';
import { TESTS } from '@/lib/content';
import { CZ_TEST_KEYS, NAN } from '@/lib/nextTests';
import { CombinedRunner } from '@/components/CombinedTest';

export const dynamicParams = false;
export const generateStaticParams = () => NAN.flatMap(([m]) => CZ_TEST_KEYS.map((c) => ({ m, c })));
export const metadata = { title: 'Souhrnný test – Přijato' };

const strip = (k: string) => { const t = TESTS[k]; return { ...t, tasks: t.tasks.map(({ exp: _exp, ...r }) => r) }; };

export default async function Page({ params }: { params: Promise<{ m: string; c: string }> }) {
  const { m, c } = await params;
  if (!NAN.some(([k]) => k === m) || !(CZ_TEST_KEYS as readonly string[]).includes(c)) notFound();
  return <CombinedRunner math={strip(m)} cj={strip(c)} />;
}
