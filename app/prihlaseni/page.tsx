import { LoginForm } from '@/components/LoginForm';
export const metadata = { title: 'Přihlášení – Přijato' };
export default async function Page({ searchParams }: { searchParams: Promise<{ chyba?: string }> }) {
  const { chyba } = await searchParams;
  return <LoginForm linkError={chyba === 'odkaz'} />;
}
