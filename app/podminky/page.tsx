import Link from 'next/link';
import { PRICE, kc } from '@/lib/prices';
import { SITE, PRODEJ, PROVOZOVATEL } from '@/lib/site';
import { TERMS_DATE } from '@/lib/legal';
export const metadata = { title: 'Podmínky používání – Přijato' };
export default function Page() {
  const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <article className="card art" style={{ marginTop: 16 }}>
      <h1 style={{ margin: 0 }}>Podmínky používání</h1>
      <p className="muted">Platí od {TERMS_DATE}.</p>
      <h2>Kdo Přijato provozuje</h2><p>{PROVOZOVATEL}. Napsat nám můžete na {mail}.</p>
      <h2>O co jde</h2><p>Přijato je výukový web na přípravu na jednotné přijímací zkoušky. <b>Není to oficiální aplikace Cermatu</b> a s Cermatem není nijak spojené. Úlohy jsou naše vlastní, jen se drží typu a stylu zkoušek.</p>
      <h2>Účet</h2><p>Účet je zdarma a stačí k němu e-mail. Účet je pro jednoho žáka nebo rodiče. Zrušit ho můžete kdykoli, stačí napsat na {mail}.</p>
      <h2>Věk a souhlas rodiče</h2><p>Kdo je mladší 15 let, potřebuje souhlas rodiče nebo zákonného zástupce. Rodič ho dává při propojení účtů.</p>
      <h2>Co s obsahem můžete dělat</h2><p>Lekce, testy a kartičky jsou pro vaši vlastní přípravu. Bez našeho souhlasu je prosím nekopírujte, nezveřejňujte ani neprodávejte.</p>
      {PRODEJ ? (
        <><h2>Platba a přístup</h2><p>Platí se jednou a přístup trvá do přijímaček. Nic se samo neobnovuje. Matematika i čeština (Komplet) stojí {kc(PRICE.komplet)} Kč, jen matematika {kc(PRICE.ma)} Kč, jen čeština {kc(PRICE.cz)} Kč. Když vám Přijato nesedne, do {SITE.vraceniDni} dnů od zaplacení vám vrátíme celou částku. Stačí napsat na {mail}. Tím nejsou dotčena vaše zákonná práva spotřebitele.</p></>
      ) : (
        <><h2>Placené balíčky</h2><p>Balíčky zatím neprodáváme a žádné platby nepřijímáme. Podmínky nákupu tu zveřejníme dřív, než prodej spustíme. Ceny najdete v <Link href="/cenik">ceníku</Link>.</p></>
      )}
      <h2>Co nemůžeme slíbit</h2><p>Výsledek přijímaček závisí na žákovi a na škole, proto nemůžeme slíbit přijetí. Body škol vycházejí z dat Cermatu za rok 2026 a pro další rok jsou jen orientační.</p>
      <h2>Změny podmínek</h2><p>Když podmínky změníme, zveřejníme na téhle stránce nové znění a datum, od kterého platí.</p>
    </article>
  );
}
