import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { amountHaler, createPayment, isPaymentId, settlePayment, validUntil } from '@/lib/billing';

describe('validUntil', () => {
  it('konec sezóny', () => { expect(validUntil(new Date('2026-12-17'))).toBe('2027-06-30'); expect(validUntil(new Date('2027-03-01'))).toBe('2027-06-30'); });
});
describe('číslo platby', () => {
  it('jen číslice', () => { expect(isPaymentId('3000000001')).toBe(true); for (const x of [null, '', '1&a=2', 'abc', 5]) expect(isPaymentId(x)).toBe(false); });
});

describe('GoPay', () => {
  type Row = Record<string, unknown>;
  let pay: Row, events: Record<string, Row>, subs: Row[], dbDown: boolean, mails: string[];
  const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status });
  beforeEach(() => {
    pay = {}; events = {}; subs = []; dbDown = false; mails = [];
    for (const [k, v] of Object.entries({ GOPAY_API: 'https://gopay.test/api', GOPAY_GOID: '8123456789', GOPAY_CLIENT_ID: 'id', GOPAY_CLIENT_SECRET: 'taj', SUPABASE_SERVICE_ROLE_KEY: 'k', NEXT_PUBLIC_SUPABASE_URL: 'https://sb.test', RESEND_API_KEY: 'r' })) vi.stubEnv(k, v);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', async (u: string, init: RequestInit = {}) => {
      const url = String(u), body = init.body ? String(init.body) : '';
      if (url.endsWith('/oauth2/token')) return json({ access_token: 'T' });
      if (url.endsWith('/payments/payment')) { const d = JSON.parse(body); pay = { ...d, id: 3000000001, state: 'CREATED', gw_url: 'https://gopay.test/gw' }; return json(pay); }
      if (url.includes('/payments/payment/')) return json(pay);
      if (url.includes('resend')) { mails.push(JSON.stringify(JSON.parse(body).to)); return json({ id: 1 }); }
      if (dbDown) return json({}, 500);
      if (url.includes('payment_events')) {
        if (init.method === 'POST') { const d = JSON.parse(body); events[d.provider_event_id] = d.payload; return json([], 201); }
        if (init.method === 'PATCH') return json([]);
        const e = events[decodeURIComponent(url.match(/eq\.([^&]+)/)![1])]; return json(e ? [{ payload: e }] : []);
      }
      if (url.includes('subscriptions')) {
        if (init.method === 'PATCH') { Object.assign(subs[0], JSON.parse(body)); return json([]); }
        const d = JSON.parse(body); if (subs.some((x) => x.provider_payment_id === d.provider_payment_id)) return json([]);
        subs.push(d); return json([d], 201);
      }
      return json([]);
    });
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });
  const koupit = () => createPayment({ plan: 'komplet', payer_id: 'rodic', payer_email: 'r@test.cz', beneficiary_email: 'd@test.cz', parent_emails: [] }, 'https://prijato.eu');

  it('založí platbu se správnou cenou a adresami', async () => {
    expect(await koupit()).toBe('https://gopay.test/gw');
    expect(pay).toMatchObject({ amount: amountHaler('komplet'), currency: 'CZK', target: { goid: 8123456789 }, callback: { notification_url: 'https://prijato.eu/api/gopay', return_url: 'https://prijato.eu/api/gopay/navrat' } });
  });
  it('nezaplacená platba nic neodemkne', async () => { await koupit(); expect(await settlePayment('3000000001')).toBe('CREATED'); expect(subs).toHaveLength(0); });
  it('zaplacená odemkne právě jednou a pošle e-maily jednou', async () => {
    await koupit(); pay.state = 'PAID';
    expect(await settlePayment('3000000001')).toBe('PAID'); const n = mails.length; await settlePayment('3000000001');
    expect(subs).toHaveLength(1); expect(subs[0]).toMatchObject({ provider: 'gopay', plan: 'komplet', payer_id: 'rodic', beneficiary_email: 'd@test.cz' });
    expect(mails).toHaveLength(n);
  });
  it('jiná částka ani cizí číslo neodemkne', async () => {
    await koupit(); pay.state = 'PAID'; pay.amount = 100; expect(await settlePayment('3000000001')).toBe(null);
    expect(await settlePayment('999')).toBe(null); expect(subs).toHaveLength(0);
  });
  it('vrácení peněz balíček zamkne', async () => { await koupit(); pay.state = 'PAID'; await settlePayment('3000000001'); pay.state = 'REFUNDED'; await settlePayment('3000000001'); expect(subs[0].status).toBe('refunded'); });
  it('výpadek databáze skončí chybou, ne tichým ztracením platby', async () => { await koupit(); pay.state = 'PAID'; dbDown = true; await expect(settlePayment('3000000001')).rejects.toThrow(); await expect(koupit()).rejects.toThrow(); });
});
