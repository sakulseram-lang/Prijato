import { notFound } from 'next/navigation';
import { DailyPractice } from '@/components/DailyPractice';
import { ZADANI } from '@/lib/daily/registry';

// Ukázka denního procvičování jedné lekce (8 zadání: 2 lehká, 3 střední, 3 těžká). Nic se neukládá.
export const generateStaticParams = () => [...new Set(ZADANI.map((z) => z.lekce))].map((lekce) => ({ lekce }));
export const metadata = { title: 'Ukázka denního procvičování – Přijato' };
export default async function Page({ params }: { params: Promise<{ lekce: string }> }) {
  const { lekce } = await params;
  if (!ZADANI.some((z) => z.lekce === lekce)) notFound();
  return <DailyPractice preview={lekce} />;
}
