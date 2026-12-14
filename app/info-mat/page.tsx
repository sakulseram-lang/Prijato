import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/info-mat.json';
export const metadata = { title: 'Přijímačky z matematiky – Přijato' };
export default function Page() { return <StaticPage html={d.html} />; }
