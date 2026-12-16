import { DailyPractice } from '@/components/DailyPractice';
import { canNeed } from '@/lib/access';
import { EmailGate } from '@/components/EmailGate';
import { LockedArea } from '@/components/LockedArea';

export const metadata = { title: 'Denní procvičování z češtiny – Přijato' };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams?: Promise<{ dopredu?: string }> }) {
  const ahead = (await searchParams)?.dopredu === '1';
  const access = await canNeed('cz');
  if (access.needsLogin) return <EmailGate title="Zadej e-mail a vyzkoušej 8 příkladů z češtiny zdarma" lead="Vyzkoušej 8 příkladů z různých oblastí češtiny k přijímačkám. U každého uvidíš vysvětlení. Bez hesla a bez karty." next="/denni-cj" />;
  const locked = (
    <LockedArea eyebrow="Denní procvičování z češtiny" title="Každý den 8 příkladů z češtiny"
      lead="Pravopis, větné členy, slovní druhy a další. Algoritmus hlídá, co ti dělá potíže, a vrací ti to, dokud to nebudeš umět."
      facts={[['8', 'příkladů denně']]}
      bullets={{ title: 'Jak to funguje', items: ['každý den nové příklady z různých oblastí češtiny', 'u každé chyby krátké vysvětlení proč', 'co zapomínáš, se vrací dřív', 'vidíš, jak se ti daří'] }}
      subject="cz" loggedIn={access.loggedIn} free={{ href: '/cestina', label: 'Nejdřív zdarma: první lekce češtiny' }} />
  );
  return <DailyPractice subject="cj" ahead={ahead} trial={!access.ok} lockedView={access.ok ? undefined : locked} />;
}
