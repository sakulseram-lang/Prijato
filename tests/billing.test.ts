import { describe, it, expect } from 'vitest';
import { createHmac } from 'node:crypto';
import { verifyStripeSignature, validUntil } from '@/lib/billing';

const sign = (body: string, t: number, s: string) => `t=${t},v1=${createHmac('sha256', s).update(`${t}.${body}`).digest('hex')}`;
describe('Stripe podpis', () => {
  it('přijme platný', () => expect(verifyStripeSignature('{}', sign('{}', 1000, 'k'), 'k', 1100)).toBe(true));
  it('odmítne jiné tělo, klíč, starý čas i chybějící hlavičku', () => {
    expect(verifyStripeSignature('{x}', sign('{}', 1000, 'k'), 'k', 1100)).toBe(false);
    expect(verifyStripeSignature('{}', sign('{}', 1000, 'k'), 'jiny', 1100)).toBe(false);
    expect(verifyStripeSignature('{}', sign('{}', 1000, 'k'), 'k', 5000)).toBe(false);
    expect(verifyStripeSignature('{}', null, 'k')).toBe(false);
  });
});
describe('validUntil', () => {
  it('konec sezóny', () => { expect(validUntil(new Date('2026-12-17'))).toBe('2027-06-30'); expect(validUntil(new Date('2027-03-01'))).toBe('2027-06-30'); });
});
