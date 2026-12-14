import { StaticPage } from '@/components/StaticPage';
import d from '@/content/generated/cenik.json';
export const metadata = { title: 'Ceník – Přijato' };
export default function Page() { return <StaticPage html={d.html} />; }
