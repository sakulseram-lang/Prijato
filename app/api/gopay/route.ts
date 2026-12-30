import { NextResponse } from 'next/server';
import { gopayOn, isPaymentId, settlePayment } from '@/lib/billing';

// Oznámení od GoPay (GET ?id=…). Nese jen číslo platby, stav si vždy zjistíme dotazem na GoPay.
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('id');
  if (!gopayOn()) return NextResponse.json({ error: 'off' }, { status: 503 });
  if (!isPaymentId(id)) return NextResponse.json({ error: 'bad id' }, { status: 400 });
  try { await settlePayment(id); return NextResponse.json({ ok: true }); }
  catch (e) { console.error('GoPay oznámení', (e as Error).message); return NextResponse.json({ error: 'retry' }, { status: 503 }); }
}
