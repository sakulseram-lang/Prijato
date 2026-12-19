// E-maily mimo přihlášení (pozvánka rodič–dítě, potvrzení platby). Stejný vzhled jako šablony v supabase/templates/.
const F = "'Plus Jakarta Sans','Segoe UI','Helvetica Neue',Arial,sans-serif";
const P = '#6D4AFF', INK = '#1B1440', MUTED = '#5B5877';
const SITE = () => (process.env.NEXT_PUBLIC_SITE_URL || 'https://prijato.eu').replace(/\/$/, '');

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export type Mail = { subject: string; html: string; text: string };
type Parts = { pre: string; h: string; lead: string; cta: string; url: string; note: string };

function layout({ pre, h, lead, cta, url, note }: Parts): string {
  const u = esc(url);
  return `<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Přijato</title><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");</style></head>
<body style="margin:0;padding:0;background:#EFECFA">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#EFECFA">${esc(pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFECFA"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px">
<tr><td bgcolor="${P}" style="background:${P};background-image:linear-gradient(135deg,#5B3BF0 0%,#7C5CFF 55%,#A78BFA 100%);border-radius:24px 24px 0 0;padding:34px 32px 38px">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
  <td valign="middle"><div style="font:800 34px/1 ${F};color:#FFFFFF;letter-spacing:-1px">P<span style="color:#4ADE80;font-size:25px;vertical-align:3px">&#10003;</span>řijato</div><div style="font:14px/20px ${F};color:#E4DEFF;padding-top:8px">Cermat tě nezaskočí.</div></td>
  <td width="76" align="right" valign="middle"><div style="width:64px;height:64px;background:#FFFFFF;background:rgba(255,255,255,.2);border-radius:32px;text-align:center;font:800 34px/64px ${F};color:#FFFFFF">&#10003;</div></td>
 </tr></table>
</td></tr>
<tr><td style="background:#FFFFFF;border-radius:0 0 24px 24px;padding:36px 32px 34px;border-bottom:1px solid #E6E0FA">
 <h1 style="margin:0 0 14px;font:800 30px/1.2 ${F};color:${INK};letter-spacing:-.5px">${h}</h1>
 <p style="margin:0 0 30px;font:17px/27px ${F};color:${MUTED}">${lead}</p>
 <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 34px"><tr><td align="center" bgcolor="${P}" style="background:${P};background-image:linear-gradient(135deg,#6D4AFF,#8B5CF6);border-radius:14px;box-shadow:0 8px 20px rgba(109,74,255,.35)"><a href="${u}" style="display:inline-block;padding:18px 34px;font:800 17px/1 ${F};color:#FFFFFF;text-decoration:none;border-radius:14px">${esc(cta)}</a></td></tr></table>
 <p style="margin:0;font:13px/20px ${F};color:#8A87A3">${note}</p>
 <p style="margin:14px 0 0;font:12px/19px ${F};color:#A5A2BB">Tlačítko nefunguje? Vlož tento odkaz do prohlížeče:<br><a href="${u}" style="color:${P};word-break:break-all">${u}</a></p>
</td></tr>
<tr><td align="center" style="padding:22px 12px 0;font:12px/18px ${F};color:#8A87A3"><b style="color:${P}">Přijato</b> · příprava na přijímačky z matematiky a češtiny<br><br>Přijato není oficiální aplikace Cermatu (CZVV).</td></tr>
</table></td></tr></table></body></html>
`;
}

const plain = (h: string, lead: string, url: string, note: string) => `${h}\n\n${lead}\n\n${url}\n\n${note}\n\nPřijato · Cermat tě nezaskočí.`;

/** Pozvánka k propojení účtů. `fromName` je jméno toho, kdo zve (smí být prázdné), `fromRole` jeho role. */
export function invitationEmail(fromName: string, fromRole: 'rodic' | 'zak', toEmail = ''): Mail {
  const who = fromName.trim() ? esc(fromName.trim()) : fromRole === 'rodic' ? 'Tvůj rodič' : 'Tvoje dítě';
  const whoPlain = fromName.trim() || (fromRole === 'rodic' ? 'Tvůj rodič' : 'Tvoje dítě');
  const lead = fromRole === 'rodic'
    ? `${who} tě zve do Přijata. Po propojení uvidí tvůj pokrok v přípravě na přijímačky. Nastavení tvého účtu uvidět nemůže.`
    : `${who} tě zve do Přijata. Po propojení uvidíš jeho pokrok v přípravě na přijímačky. Nastavení jeho účtu vidět nebudeš.`;
  const leadPlain = lead.replace(who, whoPlain);
  const note = 'Odkaz tě zavede rovnou na založení účtu (když už ho máš, přepni na Přihlásit se). Pozvánku pak uvidíš v účtu a potvrdíš ji jedním kliknutím. Pokud o pozvánku nestojíš, nic nedělej.';
  // Kdo je pozvaný, ten je opačná role než zvoucí: odkaz rovnou předvybere roli a vyplní e-mail.
  const q = new URLSearchParams({ role: fromRole === 'rodic' ? 'zak' : 'rodic', ...(toEmail ? { email: toEmail } : {}) });
  const url = `${SITE()}/registrace?${q}`;
  return {
    subject: fromRole === 'rodic' ? 'Rodič tě zve do Přijata' : 'Dítě tě zve do Přijata',
    html: layout({ pre: 'Potvrď propojení účtů ve svém účtu v Přijatu.', h: 'Pozvánka do Přijata', lead, cta: 'Založit účet a potvrdit →', url, note }),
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
