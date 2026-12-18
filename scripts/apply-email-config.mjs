// Nastaví v Supabase vlastní SMTP (odesílatel z prijato.eu) a nahraje české šablony z supabase/templates/.
// Spuštění (klíč nikam neukládej do gitu):
//   SUPABASE_ACCESS_TOKEN=sbp_... SMTP_PASS=re_... node scripts/apply-email-config.mjs
// Výchozí je Resend (smtp.resend.com, uživatel "resend", heslo = API klíč). Jiné služby: SMTP_HOST, SMTP_PORT, SMTP_USER.
import fs from 'node:fs';
const ref = process.env.SUPABASE_REF || 'xrrjanxwwfgkqeopombs';
const token = process.env.SUPABASE_ACCESS_TOKEN, pass = process.env.SMTP_PASS;
if (!pass) { console.error('Chybí SMTP_PASS (API klíč služby pro e-maily).'); process.exit(1); }
const dir = new URL('../supabase/templates/', import.meta.url);
const subjects = JSON.parse(fs.readFileSync(new URL('subjects.json', dir), 'utf8'));
const body = {
  smtp_admin_email: process.env.SMTP_FROM || 'info@prijato.eu',
  smtp_sender_name: 'Přijato',
  smtp_host: process.env.SMTP_HOST || 'smtp.resend.com',
  smtp_port: process.env.SMTP_PORT || '465',
  smtp_user: process.env.SMTP_USER || 'resend',
  smtp_pass: pass,
  rate_limit_email_sent: 100, // e-mailů za hodinu (výchozí 30 by při náporu nestačilo)
};
for (const k of Object.keys(subjects)) {
  body[`mailer_subjects_${k}`] = subjects[k];
  body[`mailer_templates_${k}_content`] = fs.readFileSync(new URL(`${k}.html`, dir), 'utf8');
}
const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };
const r = await fetch(`https://api.supabase.com/v1/projects/${ref}/config/auth`, { method: 'PATCH', headers, body: JSON.stringify(body) });
console.log(r.status, r.ok ? 'hotovo' : await r.text());
process.exit(r.ok ? 0 : 1);
