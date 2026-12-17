import { NextResponse } from 'next/server';
import { processGopayPayment } from '@/lib/payment-process';

// Sem GoPay vrací zákazníka po platbě (?id=…). Stav ověříme u GoPay a pošleme ho na přehled.
export const dynamic = 'force-dynamic';
export async function GET(req: Request) {
  const u = new URL(req.url);
  const id = u.searchParams.get('id') ?? '';
  let ok = false;
  if (/^\d{1,20}$/.test(id)) { try { ok = await processGopayPayment(id); } catch { ok = false; } }
  const site = (process.env.NEXT_PUBLIC_SITE_URL || u.origin).replace(/\/$/, '');
  return NextResponse.redirect(`${site}${ok ? '/prehled?platba=ok' : '/koupit?platba=nezaplaceno'}`, 303);
}
