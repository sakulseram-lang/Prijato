import { LoginForm } from '@/components/LoginForm';
export const metadata = { title: 'Přihlášení – Přijato' };
// next jen jako adresa na tomto webu (ne //cizi.web), ať přihlášení nejde zneužít k přesměrování jinam.
const safeNext = (n?: string) => (n && /^\/(?!\/)[\w\-/?=&.]*$/.test(n) ? n : undefined);
export default async function Page({ searchParams }: { searchParams: Promise<{ chyba?: string; next?: string }> }) {
  const { chyba, next } = await searchParams;
  return <LoginForm linkError={chyba === 'odkaz'} next={safeNext(next)} />;
}
