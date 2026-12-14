import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/navod-cz.json';
export const metadata = { title: 'Jak se učit češtinu – Přijato' };
export default function Page() { return <StaticPage html={d.html} />; }
