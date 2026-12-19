import { describe, it, expect } from 'vitest';
import { invitationEmail, paymentEmail } from '../lib/mail/templates';

describe('e-maily', () => {
  it('pozvánka escapuje jméno a má text bez HTML', () => {
    const m = invitationEmail('<b>Eva</b> & syn', 'rodic');
    expect(m.html).not.toContain('<b>Eva</b>');
    expect(m.html).toContain('&lt;b&gt;Eva&lt;/b&gt; &amp; syn');
    expect(m.text).toContain('<b>Eva</b> & syn');
    expect(m.subject).toBe('Rodič tě zve do Přijata');
  });
  it('pozvánka bez jména použije roli', () => {
    expect(invitationEmail('', 'zak').text).toContain('Tvoje dítě');
  });
  it('pozvánka vede na registraci s opačnou rolí a e-mailem', () => {
    expect(invitationEmail('Eva', 'rodic', 'dite@x.cz').text).toContain('/registrace?role=zak&email=dite%40x.cz');
    expect(invitationEmail('Ondra', 'zak', 'mama@x.cz').text).toContain('/registrace?role=rodic&email=mama%40x.cz');
  });
  it('platba ukáže balíček a cenu česky', () => {
    const m = paymentEmail('komplet', 1490);
    expect(m.subject).toBe('Balíček Komplet je odemčený');
    expect(m.text).toMatch(/1\s490 Kč/);
    expect(m.text).not.toContain('<b>');
  });
});
