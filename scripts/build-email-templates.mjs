// Vygeneruje HTML šablony e-mailů pro Supabase Auth do supabase/templates/. Spuštění: node scripts/build-email-templates.mjs
import fs from 'node:fs';
const out = new URL('../supabase/templates/', import.meta.url);
const P = '#6D4AFF', G = '#16A34A', INK = '#1B1440', MUTED = '#5B5877';
const link = (type) => `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=${type}`; // ověření na serveru, funguje v každém prohlížeči

const perk = (ic, b, t) => `<tr><td width="40" valign="top" style="padding:0 0 12px;font-size:22px;line-height:26px">${ic}</td><td valign="top" style="padding:0 0 12px;font:15px/22px Arial,Helvetica,sans-serif;color:${INK}"><b>${b}</b><br><span style="color:${MUTED}">${t}</span></td></tr>`;

const page = ({ pre, h, lead, cta, perks, note, type }) => { const URL_ = link(type); return `<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Přijato</title></head>
<body style="margin:0;padding:0;background:#F4F2FB">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#F4F2FB">${pre}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F2FB"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px">
<tr><td align="center" style="padding:0 0 18px"><span style="font:800 34px/1 Arial Black,Arial,Helvetica,sans-serif;color:${P};letter-spacing:-1px">P<span style="color:${G};font-size:24px;vertical-align:4px">&#10003;</span>řijato</span></td></tr>
<tr><td style="background:#FFFFFF;border-radius:20px;border:1px solid #E6E2F5">
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
 <tr><td style="height:6px;background:${P};border-radius:20px 20px 0 0;font-size:0;line-height:0">&nbsp;</td></tr>
 <tr><td style="padding:32px 32px 8px;font-family:Arial,Helvetica,sans-serif">
  <h1 style="margin:0 0 12px;font:800 26px/1.25 Arial,Helvetica,sans-serif;color:${INK}">${h}</h1>
  <p style="margin:0 0 24px;font:16px/24px Arial,Helvetica,sans-serif;color:${MUTED}">${lead}</p>
  <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px"><tr><td align="center" bgcolor="${P}" style="border-radius:14px"><a href="${URL_}" style="display:inline-block;padding:16px 30px;font:800 17px/1 Arial,Helvetica,sans-serif;color:#FFFFFF;text-decoration:none;border-radius:14px">${cta}</a></td></tr></table>
 </td></tr>
 ${perks ? `<tr><td style="padding:4px 32px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F5FF;border-radius:14px"><tr><td style="padding:18px 18px 6px"><div style="font:800 13px/1 Arial,Helvetica,sans-serif;color:${P};letter-spacing:.06em;text-transform:uppercase;margin:0 0 14px">Co tě po kliknutí čeká zdarma</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${perks}</table></td></tr></table></td></tr>` : ''}
 <tr><td style="padding:12px 32px 30px;font:13px/20px Arial,Helvetica,sans-serif;color:#8A87A3">${note}<br><br>Tlačítko nefunguje? Vlož tento odkaz do prohlížeče:<br><a href="${URL_}" style="color:${P};word-break:break-all">${URL_}</a></td></tr>
 </table>
</td></tr>
<tr><td align="center" style="padding:18px 12px 0;font:12px/18px Arial,Helvetica,sans-serif;color:#8A87A3"><b style="color:${MUTED}">Přijato</b> · příprava na přijímačky z matematiky a češtiny<br>Tenhle e-mail jsi dostal, protože někdo zadal tvůj e-mail v Přijatu. Pokud jsi to nebyl ty, nic nedělej.</td></tr>
</table></td></tr></table></body></html>
`; };

const PERKS = perk('📊', 'Vstupní test z matematiky s rozborem', 'zjistíš, kde ztrácíš body a jestli bys teď dosáhl na svou školu')
  + perk('🗓️', 'Plán na míru', 'co se učit dřív a co až potom')
  + perk('📚', 'První lekce z každého modulu', 'výklad, vyřešené příklady a mini-test')
  + perk('🎯', '8 příkladů denně', 'algoritmus nabídne to, co ti nejde');
const NOTE = 'Odkaz platí 1 hodinu a jde použít jen jednou. Heslo nepotřebuješ.';

const T = {
  confirmation: { type: 'signup', subject: 'Potvrď e-mail a otevři Přijato zdarma', pre: 'Jedno kliknutí a máš zdarma vstupní test z matematiky s rozborem.', h: 'Vítej v Přijatu! 👋', lead: 'Stačí jedno kliknutí a jsi uvnitř. Bez hesla a bez platební karty.', cta: 'Potvrdit e-mail a začít zdarma →', perks: PERKS, note: NOTE },
  magic_link: { type: 'magiclink', subject: 'Tvůj odkaz do Přijata', pre: 'Klikni a pokračuj tam, kde jsi skončil.', h: 'Tvůj přihlašovací odkaz', lead: 'Klikni na tlačítko a vrátíš se přímo do Přijata. Všechno, co jsi už udělal, na tebe čeká.', cta: 'Otevřít Přijato →', perks: '', note: NOTE },
  email_change: { type: 'email_change', subject: 'Potvrď nový e-mail v Přijatu', pre: 'Potvrď změnu e-mailu u svého účtu.', h: 'Potvrď nový e-mail', lead: 'Chceš u účtu v Přijatu změnit e-mail. Potvrď to kliknutím. Pokrok i výsledky testů ti zůstanou.', cta: 'Potvrdit nový e-mail →', perks: '', note: 'Pokud jsi změnu nežádal, tento e-mail ignoruj a e-mail u účtu zůstane stejný.' },
  recovery: { type: 'recovery', subject: 'Nastav si nové heslo do Přijata', pre: 'Odkaz na nastavení nového hesla.', h: 'Nové heslo', lead: 'Klikni na tlačítko a nastav si nové heslo. Pokrok i výsledky testů ti zůstanou.', cta: 'Nastavit nové heslo →', perks: '', note: 'Pokud jsi o nové heslo nežádal, tento e-mail ignoruj. Heslo zůstane stejné.' },
};
const meta = {};
for (const [k, v] of Object.entries(T)) { fs.writeFileSync(new URL(`${k}.html`, out), page(v)); meta[k] = v.subject; }
fs.writeFileSync(new URL('subjects.json', out), JSON.stringify(meta, null, 2) + '\n');
console.log('hotovo', Object.keys(T).join(', '));
