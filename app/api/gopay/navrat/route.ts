import { NextResponse } from 'next/server';
import { gopayOn, isPaymentId, settlePayment } from '@/lib/billing';

// Návrat z platební brány: zjistí skutečný stav a pošle člověka do účtu se správnou zprávou.
export async function GET(req: Request) {
  const u = new URL(req.url), id = u.searchParams.get('id');
  let platba = 'ceka';
  if (gopayOn() && isPaymentId(id)) {
    try {
      const s = await settlePayment(id);
      if (s === 'PAID') platba = 'ok';
      else if (s === 'CANCELED' || s === 'TIMEOUTED') platba = 'ne';
    } catch (e) { console.error('GoPay návrat', (e as Error).message); }
  }
  return NextResponse.redirect(new URL(`/ucet?platba=${platba}`, process.env.NEXT_PUBLIC_SITE_URL ?? u.origin), 303);
}
