import { NextResponse } from 'next/server';
import { processGopayPayment } from '@/lib/payment-process';

// GoPay sem pošle ?id=… při změně stavu platby (i když zákazník zavře okno). Stav ověřujeme u GoPay.
export const dynamic = 'force-dynamic';
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('id') ?? '';
  if (!/^\d{1,20}$/.test(id)) return NextResponse.json({ ok: false }, { status: 400 });
  try { await processGopayPayment(id); } catch { return NextResponse.json({ ok: false }, { status: 502 }); } // 5xx = GoPay zkusí znovu
  return NextResponse.json({ ok: true });
}
