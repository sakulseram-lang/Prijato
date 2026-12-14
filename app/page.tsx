import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/domu.json';

export const metadata = { title: 'Přijato – příprava na přijímačky' };
export default function Home() {
  const krj = d.krj as Record<string, string>;
  return <StaticPage html={d.pre + krj['ČR'] + d.post} krj={krj} />;
}
