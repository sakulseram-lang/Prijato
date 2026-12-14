import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/info-cz.json';
export const metadata = { title: 'Přijímačky z češtiny – Přijato' };
export default function Page() { return <StaticPage html={d.html} />; }
