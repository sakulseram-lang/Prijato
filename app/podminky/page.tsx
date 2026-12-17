import { PRICE, kc } from '@/lib/prices';
export const metadata = { title: 'Podmínky používání – Přijato' };
export default function Page() {
  return (
    <article className="card art" style={{ marginTop: 16 }}>
      <p className="eyebrow">Koncept</p>
      <h1 style={{ margin: 0 }}>Podmínky používání</h1>
      <p className="muted">Pracovní znění. Před spuštěním ho musí zkontrolovat právník.</p>
      <h2>Provozovatel</h2><p>[PROVOZOVATEL], IČO [IČO], e-mail kontakt@prijato.cz.</p>
      <h2>O co jde</h2><p>Přijato je výukový web na přípravu na jednotné přijímací zkoušky. <b>Není to oficiální aplikace Cermatu.</b> Úlohy jsou naše vlastní a jen se drží typu a stylu zkoušek.</p>
      <h2>Věk a souhlas rodiče</h2><p>Kdo je mladší 15 let, potřebuje souhlas rodiče nebo zákonného zástupce. Rodič ho dává při propojení účtů.</p>
      <h2>Platba a přístup</h2><p>Platí se jednou a přístup trvá do přijímaček. Nic se samo neobnovuje. Cena: matematika i čeština (Komplet) {kc(PRICE.komplet)} Kč, jen matematika {kc(PRICE.ma)} Kč, jen čeština {kc(PRICE.cz)} Kč. Lhůta pro vrácení peněz: 7 dní.</p>
      <h2>Garance a odpovědnost</h2><p>Výsledek přijímaček závisí na žákovi a škole. Nemůžeme slíbit přijetí. Podmínky případné garance doplníme před spuštěním plateb.</p>
    </article>
  );
}
