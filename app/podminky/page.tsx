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
      <h2>Kdo Přijato provozuje</h2><p>{PROVOZOVATEL}. Napsat nám můžete na {mail}{SITE.telefon && <>, telefon {SITE.telefon}</>}.</p>
      <h2>O co jde</h2><p>Přijato je výukový web na přípravu na jednotné přijímací zkoušky. <b>Není to oficiální aplikace Cermatu</b> a s Cermatem není nijak spojené. Úlohy jsou naše vlastní, jen se drží typu a stylu zkoušek.</p>
      <h2>Účet</h2><p>Účet je zdarma a stačí k němu e-mail. Účet je pro jednoho žáka nebo rodiče. Zrušit ho můžete kdykoli, stačí napsat na {mail}.</p>
      <h2>Věk a souhlas rodiče</h2><p>Kdo je mladší 15 let, potřebuje souhlas rodiče nebo zákonného zástupce. Rodič ho dává při propojení účtů.</p>
      <h2>Co s obsahem můžete dělat</h2><p>Lekce, testy a kartičky jsou pro vaši vlastní přípravu. Bez našeho souhlasu je prosím nekopírujte, nezveřejňujte ani neprodávejte.</p>
        <h2>Platba a přístup</h2>{!PRODEJ && <p><b>Prodej zatím neběží.</b> Tyhle podmínky začnou platit, až ho spustíme. Ceny najdete i v <Link href="/cenik">ceníku</Link>.</p>}<p>Platí se jednou a přístup trvá do přijímaček. Nic se samo neobnovuje. Matematika i čeština (Komplet) stojí {kc(PRICE.komplet)} Kč, jen matematika {kc(PRICE.ma)} Kč, jen čeština {kc(PRICE.cz)} Kč. Když vám Přijato nesedne, do {SITE.vraceniDni} dnů od zaplacení vám vrátíme celou částku. Stačí napsat na {mail}. Tím nejsou dotčena vaše zákonná práva spotřebitele.</p>
        <p>Platí se předem přes platební bránu GoPay, kartou nebo převodem. Smlouva vzniká zaplacením. Balíček se odemkne v účtu hned po potvrzení platby, dodání nic nestojí a potvrzení přijde e-mailem. Ceny jsou konečné.</p>
        <h2>Odstoupení od smlouvy</h2><p>Od nákupu přes internet může spotřebitel odstoupit do 14 dnů bez udání důvodu. Naše garance je delší, trvá {SITE.vraceniDni} dnů. V obou případech stačí e-mail a peníze vrátíme stejnou cestou, jakou přišly, nejpozději do 14 dnů.</p>
        <h2>Reklamace</h2><p>Když něco nefunguje nebo je v obsahu chyba, napište na {mail}, co se děje a z jakého e-mailu jste platili. Reklamaci vyřídíme nejpozději do 30 dnů. Chybu opravíme, a když to nepůjde, vrátíme peníze.</p>
        <h2>Spory</h2><p>Když se nedohodneme, může se spotřebitel obrátit na Českou obchodní inspekci (coi.gov.cz), která spory řeší mimosoudně.</p>
      <h2>Co nemůžeme slíbit</h2><p>Výsledek přijímaček závisí na žákovi a na škole, proto nemůžeme slíbit přijetí. Body škol vycházejí z dat Cermatu za rok 2026 a pro další rok jsou jen orientační.</p>
      <h2>Změny podmínek</h2><p>Když podmínky změníme, zveřejníme na téhle stránce nové znění a datum, od kterého platí.</p>
    </article>
  );
}
