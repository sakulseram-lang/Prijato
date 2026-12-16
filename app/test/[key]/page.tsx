import { notFound } from 'next/navigation';
import { TESTS_FULL as TESTS } from '@/lib/tests-server';
import { stripAnswers } from '@/lib/engine/grade';
import { testNeed } from '@/lib/access-rules';
import { canTakeTest } from '@/lib/access';
import { TestRunner } from '@/components/TestRunner';
import { TestFunnel } from '@/components/TestFunnel';
import { LockedArea } from '@/components/LockedArea';

// Přístup se kontroluje při každém požadavku; zamčený test nepošle do prohlížeče žádnou úlohu.
export const dynamic = 'force-dynamic';
export const generateMetadata = async ({ params }: { params: Promise<{ key: string }> }) => ({ title: `${TESTS[(await params).key]?.full ?? 'Test'} – Přijato` });

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const t = TESTS[key];
  if (!t) notFound();
  const access = await canTakeTest(key);
  if (!access.ok) {
    const cz = testNeed(key) === 'cz';
    const pts = t.tasks.reduce((a, q) => a + q.pts, 0);
    const topics = [...new Set(t.tasks.map((q) => q.topic))].slice(0, 14);
    return (
      <LockedArea
        eyebrow={cz ? 'Test z češtiny' : 'Test nanečisto z matiky'} title={t.full}
        lead="Přesně podle stavby Cermatu, na čas a bez kalkulačky. Po odevzdání dostaneš rozbor každé úlohy, kde ztrácíš body a plán, co dál."
        facts={[[String(t.tasks.length), 'úloh'], [String(pts), pts === 1 ? 'bod' : pts < 5 ? 'body' : 'bodů'], [String(t.min), 'minut']]}
        chips={topics.length ? { title: 'Co tenhle test prověří', items: topics } : undefined}
        bullets={{ title: 'Po odevzdání uvidíš', items: ['kolik bodů máš a kolik ti chybí do cílové školy', 'u každé úlohy správné řešení a postup slovy, krok za krokem', 'čas, který ti zabrala každá úloha, a kde ztrácíš minuty', 'které lekce si zopakovat, aby ti body naskočily nejrychleji'] }}
        subject={cz ? 'cz' : 'ma'} loggedIn={access.loggedIn} free={{ href: '/test/vstup', label: 'Nejdřív zdarma: vstupní test z matematiky s rozborem' }} />
    );
  }
  const test = stripAnswers(t); // správné odpovědi a postupy do prohlížeče nejdou; hodnotí server
  if (t.key === 'vstup' || t.key.startsWith('cj')) return <TestFunnel test={test} />; // cíl → účet → start testu (vstupní test z matiky a testy z češtiny)
  return <TestRunner test={test} />;
}
