import { describe, expect, it } from 'vitest';
import { guaranteeUntilFor, parsePlan, planPrice, toHaler, validUntilFor } from '@/lib/payments';

describe('platby', () => {
  it('plán z odkazu', () => {
    expect(parsePlan('ma')).toBe('matematika');
    expect(parsePlan('cz')).toBe('cestina');
    expect(parsePlan('komplet')).toBe('komplet');
    expect(parsePlan('zdarma')).toBeNull();
    expect(parsePlan(undefined)).toBeNull();
  });
  it('cena na serveru a v haléřích', () => {
    expect(planPrice('komplet')).toBe(790);
    expect(toHaler(planPrice('matematika'))).toBe(49000);
  });
  it('přístup do konce června sezóny', () => {
    expect(validUntilFor(new Date('2026-12-17T10:00:00Z'))).toBe('2027-06-30');
    expect(validUntilFor(new Date('2027-03-01T10:00:00Z'))).toBe('2027-06-30');
    expect(validUntilFor(new Date('2027-07-01T10:00:00Z'))).toBe('2028-06-30');
  });
  it('vrácení peněz do 7 dní', () => {
    expect(guaranteeUntilFor(new Date('2026-12-17T00:00:00Z'))).toBe('2026-12-24T00:00:00.000Z');
  });
});
