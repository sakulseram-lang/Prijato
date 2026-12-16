import { describe, it, expect } from 'vitest';
import { decideSync } from '@/lib/client/progress-merge';

const withSkill = (extra = {}) => ({ steps: { '1.1': 3 }, ...extra });
describe('decideSync', () => {
  it('nový prohlížeč, nic na serveru: nic', () => expect(decideSync({}, null, 'u1')).toBe('none'));
  it('místní pokrok bez účtu se po přihlášení nahraje', () => expect(decideSync(withSkill({ _at: 5 }), null, 'u1')).toBe('push'));
  it('prázdný místní stav stáhne server', () => expect(decideSync({}, withSkill({ _at: 5 }), 'u1')).toBe('pull'));
  it('vyhrává novější verze', () => {
    expect(decideSync(withSkill({ _at: 10 }), withSkill({ _at: 5 }), 'u1')).toBe('push');
    expect(decideSync(withSkill({ _at: 5 }), withSkill({ _at: 10 }), 'u1')).toBe('pull');
    expect(decideSync(withSkill({ _at: 5 }), withSkill({ _at: 5 }), 'u1')).toBe('none');
  });
  it('pokrok jiného účtu se nepřenese na nový účet', () => {
    expect(decideSync(withSkill({ _uid: 'u2', _at: 99 }), null, 'u1')).toBe('none');
    expect(decideSync(withSkill({ _uid: 'u2', _at: 99 }), withSkill({ _at: 1 }), 'u1')).toBe('pull');
  });
});
