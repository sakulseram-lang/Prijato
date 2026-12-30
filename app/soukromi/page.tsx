import { SITE, PRODEJ, PROVOZOVATEL } from '@/lib/site';
import { TERMS_DATE } from '@/lib/legal';
export const metadata = { title: 'Ochrana údajů – Přijato' };
export default function Page() {
  const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <article className="card art" style={{ marginTop: 16 }}>
      <h1 style={{ margin: 0 }}>Zásady ochrany osobních údajů</h1>
      <p className="muted">Platí od {TERMS_DATE}.</p>
      <h2>Kdo za údaje odpovídá</h2><p>Správcem je {PROVOZOVATEL}. Kontakt: {mail}.</p>
      <h2>Co ukládáme</h2>
      <ul>
        <li>e-mail, roli (žák, nebo rodič), jméno, pokud ho vyplníte, a údaj, jestli je žák mladší 15 let,</li>
        <li>propojení rodiče s dítětem a udělené souhlasy,</li>
        <li>výsledky testů, pokrok v lekcích a cílové školy,</li>
        <li>jestli chcete dostávat e-maily o novinkách.</li>
      </ul>
      <p>Bez účtu se pokrok ukládá jen ve vašem prohlížeči. Krátký test o 5 úlohách výsledek nikam neposílá.</p>
      <h2>Proč a na jakém základě</h2>
      <ul>
        <li>Aby fungoval účet, testy, plán procvičování a přehled pro rodiče (plnění smlouvy o používání webu).</li>
        <li>U dětí mladších 15 let na základě souhlasu rodiče.</li>
        <li>E-maily o novinkách a spuštění prodeje jen s vaším souhlasem. Vypnete je kdykoli v účtu.</li>
      </ul>
      <p>Údaje neprodáváme a nepoužíváme je k reklamě jiných firem.</p>
      <h2>Kdo nám s provozem pomáhá</h2>
      <ul>
        <li>Vercel (provoz webu),</li>
        <li>Supabase (databáze a přihlášení),</li>
        <li>Resend (odesílání e-mailů),</li>
        <li>Google Fonts (písma, Google při načtení vidí vaši IP adresu){PRODEJ ? ',' : '.'}</li>
        {PRODEJ && <li>GoPay (platby; dostane váš e-mail, číslo objednávky a částku, číslo karty se k nám nedostane).</li>}
      </ul>
      <p>Některé z těchto firem sídlí mimo EU, takže se údaje mohou zpracovávat i tam.</p>
      <h2>Jak dlouho</h2><p>Po dobu, co máte účet. Když požádáte o jeho zrušení, údaje smažeme. Necháme si jen to, co musíme uchovat ze zákona.</p>
      <h2>Cookies</h2><p>Používáme jen cookies nutné pro přihlášení. Reklamní ani sledovací cookies na webu nemáme.</p>
      <h2>Vaše práva</h2><p>Můžete chtít výpis, opravu, přenesení, omezení nebo smazání údajů, vznést námitku nebo odvolat souhlas. Napište na {mail}. Když nebudete spokojení, můžete se obrátit na Úřad pro ochranu osobních údajů (uoou.gov.cz).</p>
    </article>
  );
}
