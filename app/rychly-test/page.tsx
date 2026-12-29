import type { Metadata } from 'next';
import { QuickTest } from '@/components/QuickTest';
export const metadata: Metadata = {
  title: '5 úloh z přijímaček zdarma – Přijato',
  description: 'Zkuste 5 úloh z matiky a češtiny ve stylu přijímaček. Asi 5 minut, bez e-mailu a bez registrace.',
};
export default function Page() { return <QuickTest />; }
