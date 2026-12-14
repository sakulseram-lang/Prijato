import { StaticPage } from '@/components/StaticPage';
import { GoalForm } from '@/components/GoalForm';
import d from '@/content/generated/domu.json';

export const metadata = { title: 'Přijato – příprava na přijímačky' };
export default function Home() {
  const krj = d.krj as Record<string, string>;
  return (
    <>
      <StaticPage html={d.pre + krj['ČR'] + d.post} krj={krj} />
      <section id="skoly" style={{ maxWidth: 1180, margin: '0 auto', padding: '40px 20px 56px', display: 'grid', gap: 16, scrollMarginTop: 90 }}><GoalForm embedded /></section>
    </>
  );
}
