import { Landing } from '@/components/Landing';
import { LESSONS } from '@/lib/lessons-server';

export const metadata = {
  title: 'Přijato – příprava na přijímačky z matiky a češtiny',
  description: 'Online příprava na přijímačky na střední. Vstupní test zdarma ukáže, kde dítě ztrácí body, a denní procvičování vrací hlavně to, co mu nejde.',
};
export default function Home() {
  // Ukázka na úvodní stránce: první krok lekce 1.1, která je otevřená i bez e-mailu.
  const st = LESSONS['1.1'].steps[0];
  return <Landing sample={{ heading: st.heading, html: st.html }} />;
}
