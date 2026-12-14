import { LESSONS, MATH_MODULES } from '@/lib/content';
import { ModuleList } from '@/components/ModuleList';

export const metadata = { title: 'Lekce z matematiky – Přijato' };

export default function Prehled() {
  return (
    <>
      <h1 style={{ margin: '12px 0 4px' }}>Matematika</h1>
      <p className="muted" style={{ marginTop: 0 }}>4 moduly, 25 lekcí. Začni lekcí 1.1.</p>
      <ModuleList modules={MATH_MODULES} counts={Object.fromEntries(Object.entries(LESSONS).map(([id, l]) => [id, l.steps.length]))} />
    </>
  );
}
