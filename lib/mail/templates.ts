// E-maily mimo přihlášení (pozvánka rodič–dítě, potvrzení platby). Stejný vzhled jako šablony v supabase/templates/.
const P = '#6D4AFF', G = '#16A34A', INK = '#1B1440', MUTED = '#5B5877';
const SITE = () => (process.env.NEXT_PUBLIC_SITE_URL || 'https://prijato.eu').replace(/\/$/, '');

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export type Mail = { subject: string; html: string; text: string };
type Parts = { pre: string; h: string; lead: string; cta: string; url: string; note: string };

function layout({ pre, h, lead, cta, url, note }: Parts): string {
  const u = esc(url);
  return `<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Přijato</title></head>
<body style="margin:0;padding:0;background:#F4F2FB">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F4F2FB">${esc(pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F2FB"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px">
<tr><td align="center" style="padding:0 0 18px"><span style="font:800 34px/1 Arial Black,Arial,Helvetica,sans-serif;color:${P};letter-spacing:-1px">P<span style="color:${G};font-size:24px;vertical-align:4px">&#10003;</span>řijato</span></td></tr>
<tr><td style="background:#FFFFFF;border-radius:20px;border:1px solid #E6E2F5">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
 <tr><td style="height:6px;background:${P};border-radius:20px 20px 0 0;font-size:0;line-height:0">&nbsp;</td></tr>
 <tr><td style="padding:32px 32px 8px;font-family:Arial,Helvetica,sans-serif">
  <h1 style="margin:0 0 12px;font:800 26px/1.25 Arial,Helvetica,sans-serif;color:${INK}">${h}</h1>
  <p style="margin:0 0 24px;font:16px/24px Arial,Helvetica,sans-serif;color:${MUTED}">${lead}</p>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px"><tr><td align="center" bgcolor="${P}" style="border-radius:14px"><a href="${u}" style="display:inline-block;padding:16px 30px;font:800 17px/1 Arial,Helvetica,sans-serif;color:#FFFFFF;text-decoration:none;border-radius:14px">${esc(cta)}</a></td></tr></table>
 </td></tr>
 <tr><td style="padding:12px 32px 30px;font:13px/20px Arial,Helvetica,sans-serif;color:#8A87A3">${note}<br><br>Tlačítko nefunguje? Vlož tento odkaz do prohlížeče:<br><a href="${u}" style="color:${P};word-break:break-all">${u}</a></td></tr>
 </table>
</td></tr>
<tr><td align="center" style="padding:18px 12px 0;font:12px/18px Arial,Helvetica,sans-serif;color:#8A87A3"><b style="color:${MUTED}">Přijato</b> · příprava na přijímačky z matematiky a češtiny<br>Přijato není oficiální aplikace Cermatu (CZVV).</td></tr>
</table></td></tr></table></body></html>
`;
}

const plain = (h: string, lead: string, url: string, note: string) => `${h}\n\n${lead}\n\n${url}\n\n${note}\n\nPřijato · Cermat tě nezaskočí.`;

/** Pozvánka k propojení účtů. `fromName` je jméno toho, kdo zve (smí být prázdné), `fromRole` jeho role. */
export function invitationEmail(fromName: string, fromRole: 'rodic' | 'zak'): Mail {
  const who = fromName.trim() ? esc(fromName.trim()) : fromRole === 'rodic' ? 'Tvůj rodič' : 'Tvoje dítě';
  const whoPlain = fromName.trim() || (fromRole === 'rodic' ? 'Tvůj rodič' : 'Tvoje dítě');
  const lead = fromRole === 'rodic'
    ? `${who} tě zve do Přijata. Po propojení uvidí tvůj pokrok v přípravě na přijímačky. Nastavení tvého účtu uvidět nemůže.`
    : `${who} tě zve do Přijata. Po propojení uvidíš jeho pokrok v přípravě na přijímačky. Nastavení jeho účtu vidět nebudeš.`;
  const leadPlain = lead.replace(who, whoPlain);
  const note = 'Přihlas se nebo si založ účet přes tento e-mail. Pozvánku pak uvidíš ve svém účtu a potvrdíš ji jedním kliknutím. Pokud o pozvánku nestojíš, nic nedělej.';
  const url = `${SITE()}/ucet`;
  return {
    subject: fromRole === 'rodic' ? 'Rodič tě zve do Přijata' : 'Dítě tě zve do Přijata',
    html: layout({ pre: 'Potvrď propojení účtů ve svém účtu v Přijatu.', h: 'Pozvánka do Přijata', lead, cta: 'Otevřít Přijato →', url, note }),
    text: plain('Pozvánka do Přijata', leadPlain, url, note),
  };
}

const PACK: Record<string, string> = { matematika: 'Matematika', cestina: 'Čeština', komplet: 'Komplet' };

/** Potvrzení platby. Zatím se nikde nevolá, použije ji webhook platební brány (bod 10 v TODO.md). */
export function paymentEmail(pack: string, amountCzk: number, validUntil?: string): Mail {
  const name = PACK[pack] ?? pack;
  const price = `${new Intl.NumberFormat('cs-CZ').format(amountCzk)} Kč`;
  const until = validUntil ? ` Máš ho do ${esc(validUntil)}.` : '';
  const h = 'Platba proběhla, děkujeme!';
  const lead = `Balíček <b>${esc(name)}</b> máš odemčený (${esc(price)}).${until} Všechny lekce a testy najdeš hned po přihlášení.`;
  const note = 'Tento e-mail slouží jako potvrzení platby. Dotaz k platbě? Odpověz na tento e-mail.';
  const url = `${SITE()}/prehled`;
  return {
    subject: `Balíček ${name} je odemčený`,
    html: layout({ pre: `Balíček ${name} je odemčený.`, h, lead, cta: 'Začít se učit →', url, note }),
    text: plain(h, lead.replace(/<\/?b>/g, '').replace(/&amp;/g, '&'), url, note),
  };
}
