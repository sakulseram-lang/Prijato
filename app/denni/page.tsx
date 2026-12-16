import { DailyPractice } from '@/components/DailyPractice';
import { canNeed } from '@/lib/access';
import { EmailGate } from '@/components/EmailGate';
import { LockedArea } from '@/components/LockedArea';

export const metadata = { title: 'Denní procvičování – Přijato' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams?: Promise<{ dopredu?: string }> }) {
  const ahead = (await searchParams)?.dopredu === '1';
  const access = await canNeed('ma');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a vyzkoušej 8 příkladů zdarma" lead="Vyzkoušej 8 příkladů z různých témat přijímaček, i s chytáky. U každého uvidíš postup krok za krokem. Bez hesla a bez karty." next="/denni" />;
  const locked = (
    <LockedArea eyebrow="Denní procvičování z matematiky" title="Každý den 8 příkladů přesně na tebe"
      lead="Algoritmus ví, co ti jde a co ne. Dá ti to, co potřebuješ procvičit, a co už umíš, nechá odpočinout. Stačí 15 minut denně."
      facts={[['8', 'příkladů denně'], ['3', 'úrovně obtížnosti']]}
      bullets={{ title: 'Jak to funguje', items: ['příklady se hlídají na opakování: co zapomínáš, se vrací dřív', 'tři správné po sobě = těžší úroveň, dvě špatné po sobě = lehčí', 'každý den nové příklady, stejné se 30 dní neopakují', 'každý den vidíš, co už umíš a co ještě chybí'] }}
      subject="ma" loggedIn={access.loggedIn} free={{ href: '/test/vstup', label: 'Nejdřív zdarma: vstupní test z matematiky s rozborem' }} />
  );
  return <DailyPractice ahead={ahead} trial={!access.ok} lockedView={access.ok ? undefined : locked} />;
}
