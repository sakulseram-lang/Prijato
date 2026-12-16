'use client';
import { EmailForm } from '@/components/EmailGate';
import { AuthShell } from '@/components/AuthShell';

/** Zdarma obsah jen e-mailem (odkaz do schránky, bez hesla). `onDone` se už nevolá: po kliknutí na odkaz se člověk vrátí na `next`. */
export function EmailRegister({ next, onTab }: { next?: string; onTab?: (t: 'reg' | 'log') => void; onDone?: () => void } = {}) {
  return (
    <AuthShell tab="reg" onTab={onTab}>
      <EmailForm next={next} />
    </AuthShell>
  );
}
