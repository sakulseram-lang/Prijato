import { notFound } from 'next/navigation';
import { TESTS_FULL as TESTS } from '@/lib/tests-server';
import { stripAnswers } from '@/lib/engine/grade';
import { CZ_NAN, CZ_TEST_KEYS, NAN } from '@/lib/nextTests';
import { CombinedRunner } from '@/components/CombinedTest';
import { canNeed } from '@/lib/access';
import { LockedArea } from '@/components/LockedArea';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Souhrnný test – Přijato' };

const strip = (k: string) => stripAnswers(TESTS[k]);

export default async function Page({ params }: { params: Promise<{ m: string; c: string }> }) {
  const { m, c } = await params;
  if (!NAN.some(([k]) => k === m) || !([...CZ_TEST_KEYS, ...CZ_NAN.map(([k]) => k)] as string[]).includes(c)) notFound();
  const access = await canNeed('both');
  if (!access.ok) return <LockedArea eyebrow="Souhrnný test" title="Souhrnný test: matematika + čeština" lead="Nejdřív matematika na čas, pak pauza, pak čeština. Výsledky uvidíš až po obou částech, přesně jako u skutečných přijímaček." facts={[['2', 'předměty'], ['1', 'společný rozbor']]} bullets={{ title: 'Co ti to dá', items: ['zkoušku celého dne najednou, ne po částech', 'společný rozbor a doporučení pro oba předměty', 'jasno, kolik bodů máš dohromady'] }} subject="both" loggedIn={access.loggedIn} free={{ href: '/test/vstup', label: 'Nejdřív zdarma: vstupní test s rozborem' }} />;
  return <CombinedRunner math={strip(m)} cj={strip(c)} />;
}
