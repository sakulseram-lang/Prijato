// Vygeneruje HTML šablony e-mailů pro Supabase Auth do supabase/templates/. Spuštění: node scripts/build-email-templates.mjs
import fs from 'node:fs';
const out = new URL('../supabase/templates/', import.meta.url);
const P = '#6D4AFF', G = '#16A34A', INK = '#1B1440', MUTED = '#5B5877';
// Ověření na serveru (funguje v každém prohlížeči). {{ .RedirectTo }} je stránka, kam se člověk po kliknutí vrátí.
const link = (type) => `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=${type}&next={{ .RedirectTo }}`;

const perk = (b, t) => `<tr><td width="36" valign="top" style="padding:0 0 14px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="24" height="24" align="center" valign="middle" style="width:24px;height:24px;background:#DCFCE7;border-radius:12px;font:700 14px/24px Arial,Helvetica,sans-serif;color:${G}">&#10003;</td></tr></table></td><td valign="top" style="padding:0 0 14px;font:15px/22px Arial,Helvetica,sans-serif;color:${INK}"><b>${b}</b><br><span style="color:${MUTED}">${t}</span></td></tr>`;

const page = ({ pre, h, lead, cta, perks, note, type }) => { const URL_ = link(type); return `<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Přijato</title></head>
<body style="margin:0;padding:0;background:#EFECFA">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#EFECFA">${pre}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFECFA"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px">
<tr><td bgcolor="${P}" style="background:${P};border-radius:20px 20px 0 0;padding:30px 32px 28px">
 <div style="font:800 32px/1 Arial,Helvetica,sans-serif;color:#FFFFFF;letter-spacing:-1px">P<span style="color:#4ADE80;font-size:23px;vertical-align:3px">&#10003;</span>řijato</div>
 <div style="font:14px/20px Arial,Helvetica,sans-serif;color:#DDD6FF;padding-top:6px">Cermat tě nezaskočí.</div>
</td></tr>
<tr><td style="background:#FFFFFF;border-radius:0 0 20px 20px;padding:36px 32px 32px">
 <h1 style="margin:0 0 14px;font:800 26px/1.25 Arial,Helvetica,sans-serif;color:${INK}">${h}</h1>
 <p style="margin:0 0 28px;font:16px/26px Arial,Helvetica,sans-serif;color:${MUTED}">${lead}</p>
 <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 30px"><tr><td align="center" bgcolor="${P}" style="background:${P};border-radius:12px"><a href="${URL_}" style="display:inline-block;padding:16px 32px;font:700 16px/1 Arial,Helvetica,sans-serif;color:#FFFFFF;text-decoration:none;border-radius:12px">${cta}</a></td></tr></table>
 ${perks ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #ECE9F7;margin:0 0 6px"><tr><td style="padding:24px 0 10px;font:700 13px/1 Arial,Helvetica,sans-serif;color:${P};letter-spacing:.06em;text-transform:uppercase">Co tě čeká zdarma</td></tr></table><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${perks}</table>` : ''}
 <p style="margin:${perks ? '14px' : '0'} 0 0;font:13px/20px Arial,Helvetica,sans-serif;color:#8A87A3">${note}</p>
 <p style="margin:14px 0 0;font:13px/20px Arial,Helvetica,sans-serif;color:#8A87A3">Tlačítko nefunguje? Vlož tento odkaz do prohlížeče:<br><a href="${URL_}" style="color:${P};word-break:break-all">${URL_}</a></p>
</td></tr>
<tr><td align="center" style="padding:20px 12px 0;font:12px/18px Arial,Helvetica,sans-serif;color:#8A87A3">Tenhle e-mail jsi dostal, protože někdo zadal tvůj e-mail v Přijatu.<br>Pokud jsi to nebyl ty, nic nedělej.<br><br>Přijato není oficiální aplikace Cermatu (CZVV).</td></tr>
</table></td></tr></table></body></html>
`; };

const PERKS = perk('Vstupní test z matematiky s rozborem', 'zjistíš, kde ztrácíš body a jestli bys teď dosáhl na svou školu')
  + perk('Plán na míru', 'co se učit dřív a co až potom')
  + perk('První lekce z každého modulu', 'výklad, vyřešené příklady a mini-test')
  + perk('8 příkladů denně', 'algoritmus nabídne to, co ti nejde');
const NOTE = 'Odkaz platí 1 hodinu a jde použít jen jednou. Heslo nepotřebuješ.';

const T = {
  confirmation: { type: 'signup', subject: 'Potvrď e-mail a otevři Přijato zdarma', pre: 'Jedno kliknutí a máš zdarma vstupní test z matematiky s rozborem.', h: 'Vítej v Přijatu!', lead: 'Stačí jedno kliknutí a jsi uvnitř. Bez platební karty.', cta: 'Potvrdit e-mail a začít zdarma →', perks: PERKS, note: NOTE },
  magic_link: { type: 'magiclink', subject: 'Tvůj odkaz do Přijata', pre: 'Klikni a pokračuj tam, kde jsi skončil.', h: 'Tvůj přihlašovací odkaz', lead: 'Klikni na tlačítko a vrátíš se přímo do Přijata. Všechno, co jsi už udělal, na tebe čeká.', cta: 'Otevřít Přijato →', perks: '', note: NOTE },
  email_change: { type: 'email_change', subject: 'Potvrď nový e-mail v Přijatu', pre: 'Potvrď změnu e-mailu u svého účtu.', h: 'Potvrď nový e-mail', lead: 'Chceš u účtu v Přijatu změnit e-mail. Potvrď to kliknutím. Pokrok i výsledky testů ti zůstanou.', cta: 'Potvrdit nový e-mail →', perks: '', note: 'Pokud jsi změnu nežádal, tento e-mail ignoruj a e-mail u účtu zůstane stejný.' },
  recovery: { type: 'recovery', subject: 'Nastav si nové heslo do Přijata', pre: 'Odkaz na nastavení nového hesla.', h: 'Nové heslo', lead: 'Klikni na tlačítko a nastav si nové heslo. Pokrok i výsledky testů ti zůstanou.', cta: 'Nastavit nové heslo →', perks: '', note: 'Pokud jsi o nové heslo nežádal, tento e-mail ignoruj. Heslo zůstane stejné.' },
};
const meta = {};
for (const [k, v] of Object.entries(T)) { fs.writeFileSync(new URL(`${k}.html`, out), page(v)); meta[k] = v.subject; }
fs.writeFileSync(new URL('subjects.json', out), JSON.stringify(meta, null, 2) + '\n');
console.log('hotovo', Object.keys(T).join(', '));
