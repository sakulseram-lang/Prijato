import type { Mail } from './templates';

// Pošle e-mail přes Resend (HTTP API). Bez RESEND_API_KEY nic neodešle a vrátí false, ať web nelže, že e-mail odešel.
export async function sendMail(to: string, mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const from = process.env.MAIL_FROM || 'Přijato <info@prijato.eu>';
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject: mail.subject, html: mail.html, text: mail.text, reply_to: process.env.MAIL_REPLY_TO || undefined }),
    });
    return r.ok;
  } catch { return false; }
}
