import { ProgressView } from '@/components/ProgressView';
import { getAccess } from '@/lib/access';

export const metadata = { title: 'Můj pokrok – Přijato' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const a = await getAccess();
  return <ProgressView preview={a.paywall && !a.ma && !a.cz} />; // bez balíčku ukázková data a nabídka
}
