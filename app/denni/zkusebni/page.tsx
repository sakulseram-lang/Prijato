import { DailyPractice } from '@/components/DailyPractice';

// Zkušební sada zdarma: 8 příkladů z různých modulů. Nic se neukládá.
export const metadata = { title: 'Zkušební sada příkladů – Přijato' };
export default function Page() { return <DailyPractice preview="mix" />; }
