import { SITE } from '@/lib/site';
export const metadata = { title: 'Ochrana údajů – Přijato' };
export default function Page() {
  return (
    <article className="card art" style={{ marginTop: 16 }}>
      <p className="eyebrow">Koncept</p>
      <h1 style={{ margin: 0 }}>Zásady ochrany osobních údajů</h1>
      <p className="muted">Pracovní znění. Před spuštěním ho musí zkontrolovat právník.</p>
      <h2>Správce</h2><p>{SITE.provozovatel && <>{SITE.provozovatel}{SITE.ico && <>, IČO {SITE.ico}</>}. </>}Kontakt: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <h2>Co ukládáme</h2><ul><li>jméno, e-mail a roli (žák, rodič),</li><li>propojení rodič–dítě a souhlas rodiče,</li><li>výsledky testů, pokrok v lekcích a cílové školy.</li></ul>
      <h2>Proč</h2><p>Aby fungoval účet, plán procvičování a přehled pro rodiče. Údaje neprodáváme a nepoužíváme k reklamě.</p>
      <h2>Vaše práva</h2><p>Můžete žádat o výpis, opravu nebo smazání údajů na <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </article>
  );
}
