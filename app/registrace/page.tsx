import { RegisterForm } from '@/components/RegisterForm';
export const metadata = { title: 'Registrace – Přijato' };
// Odkaz z pozvánky: /registrace?role=rodic&email=… předvybere roli a vyplní e-mail.
export default async function Page({ searchParams }: { searchParams: Promise<{ role?: string; email?: string }> }) {
  const { role, email } = await searchParams;
  return <RegisterForm defaultRole={role === 'rodic' ? 'rodic' : 'zak'} defaultEmail={typeof email === 'string' && email.length <= 200 ? email : ''} />;
}
