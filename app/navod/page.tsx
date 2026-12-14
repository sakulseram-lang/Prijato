import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/navod.json';
export const metadata = { title: 'Jak se učit – Přijato' };
export default function Page() { return <StaticPage html={d.html} />; }
