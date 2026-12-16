// Vygeneruje HTML šablony e-mailů pro Supabase Auth do supabase/templates/. Spuštění: node scripts/build-email-templates.mjs
import fs from 'node:fs';
const out = new URL('../supabase/templates/', import.meta.url);
const F = "'Plus Jakarta Sans','Segoe UI','Helvetica Neue',Arial,sans-serif";
const P = '#6D4AFF', G = '#16A34A', INK = '#1B1440', MUTED = '#5B5877';
// Ověření na serveru (funguje v každém prohlížeči). {{ .RedirectTo }} je stránka, kam se člověk po kliknutí vrátí.
const link = (type) => `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=${type}&next={{ .RedirectTo }}`;

const tile = ([ic, b, t], right) => `<td width="50%" valign="top" style="padding:0 ${right ? 0 : 5}px 10px ${right ? 5 : 0}px"><table role="presentation" width="100%" height="100%" cellpadding="0" cellspacing="0" style="background:#F7F5FF;border:1px solid #ECE8FB;border-radius:16px"><tr><td height="104" valign="top" style="height:104px;padding:16px 16px 14px"><div style="width:40px;height:40px;background:#FFFFFF;border-radius:12px;text-align:center;font:22px/40px ${F};margin:0 0 10px">${ic}</div><div style="font:700 15px/20px ${F};color:${INK};margin:0 0 4px">${b}</div><div style="font:13px/19px ${F};color:${MUTED}">${t}</div></td></tr></table></td>`;
const tiles = (a) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" >${[0, 2].map((k) => `<tr>${tile(a[k], false)}${tile(a[k + 1], true)}</tr>`).join('')}</table>`;

const page = ({ pre, h, lead, cta, perks, note, type, badge }) => { const URL_ = link(type); return `<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Přijato</title><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");</style></head>
<body style="margin:0;padding:0;background:#EFECFA">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#EFECFA">${pre}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFECFA"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px">
<tr><td bgcolor="${P}" style="background:${P};background-image:linear-gradient(135deg,#5B3BF0 0%,#7C5CFF 55%,#A78BFA 100%);border-radius:24px 24px 0 0;padding:34px 32px 38px">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
  <td valign="middle"><div style="font:800 34px/1 ${F};color:#FFFFFF;letter-spacing:-1px">P<span style="color:#4ADE80;font-size:25px;vertical-align:3px">&#10003;</span>řijato</div><div style="font:14px/20px ${F};color:#E4DEFF;padding-top:8px">Cermat tě nezaskočí.</div></td>
  <td width="76" align="right" valign="middle"><div style="width:64px;height:64px;background:#FFFFFF;background:rgba(255,255,255,.2);border-radius:32px;text-align:center;font:800 34px/64px ${F};color:#FFFFFF">&#10003;</div></td>
 </tr></table>
</td></tr>
<tr><td style="background:#FFFFFF;border-radius:0 0 24px 24px;padding:36px 32px 34px;border-bottom:1px solid #E6E0FA">
 ${badge ? `<div style="display:inline-block;background:#DCFCE7;color:#15803D;font:800 12px/1 ${F};letter-spacing:.08em;text-transform:uppercase;padding:8px 12px;border-radius:999px;margin:0 0 16px">${badge}</div>` : ''}
 <h1 style="margin:0 0 14px;font:800 30px/1.2 ${F};color:${INK};letter-spacing:-.5px">${h}</h1>
 <p style="margin:0 0 30px;font:17px/27px ${F};color:${MUTED}">${lead}</p>
 <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 34px"><tr><td align="center" bgcolor="${P}" style="background:${P};background-image:linear-gradient(135deg,#6D4AFF,#8B5CF6);border-radius:14px;box-shadow:0 8px 20px rgba(109,74,255,.35)"><a href="${URL_}" style="display:inline-block;padding:18px 34px;font:800 17px/1 ${F};color:#FFFFFF;text-decoration:none;border-radius:14px">${cta}</a></td></tr></table>
 ${perks ? `<div style="font:800 12px/1 ${F};color:${P};letter-spacing:.08em;text-transform:uppercase;margin:0 0 14px">Co tě čeká zdarma</div>${tiles(perks)}` : ''}
 <p style="margin:${perks ? '18px' : '0'} 0 0;font:13px/20px ${F};color:#8A87A3">${note}</p>
 <p style="margin:14px 0 0;font:12px/19px ${F};color:#A5A2BB">Tlačítko nefunguje? Vlož tento odkaz do prohlížeče:<br><a href="${URL_}" style="color:${P};word-break:break-all">${URL_}</a></p>
</td></tr>
<tr><td align="center" style="padding:22px 12px 0;font:12px/18px ${F};color:#8A87A3"><b style="color:${P}">Přijato</b> · příprava na přijímačky z matematiky a češtiny<br>Tenhle e-mail jsi dostal, protože někdo zadal tvůj e-mail v Přijatu. Pokud jsi to nebyl ty, nic nedělej.<br><br>Přijato není oficiální aplikace Cermatu (CZVV).</td></tr>
</table></td></tr></table></body></html>
`; };

const PERKS = [
  ['📊', 'Vstupní test', 'z matematiky s rozborem, kde ztrácíš body'],
  ['🗓️', 'Plán na míru', 'co se učit dřív a co až potom'],
  ['📚', 'První lekce', 'z každého modulu s mini-testem'],
  ['🎯', '8 příkladů denně', 'vybereme ti to, co ti nejde'],
];
const NOTE = 'Odkaz platí 1 hodinu a jde použít jen jednou. Heslo nepotřebuješ.';

const T = {
  confirmation: { type: 'signup', subject: 'Potvrď e-mail a otevři Přijato zdarma', pre: 'Jedno kliknutí a máš zdarma vstupní test z matematiky s rozborem.', h: 'Vítej v Přijatu! 👋', lead: 'Stačí jedno kliknutí a jsi uvnitř. Žádné heslo, žádná karta.', cta: 'Potvrdit e-mail a začít zdarma →', perks: PERKS, note: NOTE, badge: 'Zdarma, bez karty' },
  magic_link: { type: 'magiclink', subject: 'Tvůj odkaz do Přijata', pre: 'Klikni a pokračuj tam, kde jsi skončil.', h: 'Tvůj přihlašovací odkaz', lead: 'Klikni na tlačítko a vrátíš se přímo do Přijata. Všechno, co jsi už udělal, na tebe čeká.', cta: 'Otevřít Přijato →', perks: '', note: NOTE },
  email_change: { type: 'email_change', subject: 'Potvrď nový e-mail v Přijatu', pre: 'Potvrď změnu e-mailu u svého účtu.', h: 'Potvrď nový e-mail', lead: 'Chceš u účtu v Přijatu změnit e-mail. Potvrď to kliknutím. Pokrok i výsledky testů ti zůstanou.', cta: 'Potvrdit nový e-mail →', perks: '', note: 'Pokud jsi změnu nežádal, tento e-mail ignoruj a e-mail u účtu zůstane stejný.' },
  recovery: { type: 'recovery', subject: 'Nastav si nové heslo do Přijata', pre: 'Odkaz na nastavení nového hesla.', h: 'Nové heslo', lead: 'Klikni na tlačítko a nastav si nové heslo. Pokrok i výsledky testů ti zůstanou.', cta: 'Nastavit nové heslo →', perks: '', note: 'Pokud jsi o nové heslo nežádal, tento e-mail ignoruj. Heslo zůstane stejné.' },
};
const meta = {};
for (const [k, v] of Object.entries(T)) { fs.writeFileSync(new URL(`${k}.html`, out), page(v)); meta[k] = v.subject; }
fs.writeFileSync(new URL('subjects.json', out), JSON.stringify(meta, null, 2) + '\n');
console.log('hotovo', Object.keys(T).join(', '));
