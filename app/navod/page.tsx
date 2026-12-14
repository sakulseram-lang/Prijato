import Link from 'next/link';
export const metadata = { title: 'Jak se učit – Přijato' };
const steps: [string, string, string][] = [
  ['1', 'Vyber si lekci', 'Klikni na lekci v kterémkoli modulu. Můžeš začít, kde chceš, nic není zamčené.'],
  ['2', 'Projdi kroky lekce', 'Výklad, „Zapamatuj si“, chyták a vyřešený příklad. Řešení si nejdřív zkus sám, pak ho odkryj.'],
  ['3', 'Zkus mini-test', '6 úloh s novými čísly. U chyby uvidíš vysvětlení krok za krokem. Test můžeš opakovat.'],
  ['4', 'Procvičuj každý den', 'V sekci Procvičování ti denní dávka vybere příklady podle toho, co ti nejde.'],
];
export default function Navod() {
  return (
    <>
      <div className="crumb"><Link href="/prehled">← Lekce</Link><span aria-hidden="true">/</span><span>Návod</span></div>
      <h1 style={{ margin: '8px 0', fontSize: 'clamp(32px,5vw,44px)' }}>Jak se učit v lekcích</h1>
      <p className="muted" style={{ fontSize: 18, maxWidth: 720 }}>Krátké lekce s obrázky. Po každé si ověříš, že tomu rozumíš.</p>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>{steps.map(([n, h, t]) => <div key={n} className="card" style={{ padding: 22, display: 'grid', gap: 8 }}><span className="mnum" style={{ background: '#6D4AFF' }}>{n}</span><h3 style={{ margin: 0 }}>{h}</h3><p className="muted" style={{ margin: 0 }}>{t}</p></div>)}</div>
      <section className="card" style={{ padding: 24, marginTop: 20 }}>
        <h2 style={{ marginTop: 0 }}>Jak se učit, aby to fungovalo</h2>
        <ul style={{ display: 'grid', gap: 10 }}>
          <li><b>Každý den kousek.</b> 20–30 minut denně ti dá víc než jeden dlouhý víkend.</li>
          <li><b>Nezapomeň na denní dávku příkladů.</b> Vrací ti věci, které ti nejdou, v těch správných odstupech.</li>
          <li><b>Chyby jsou dobré.</b> Z rozboru se naučíš nejvíc.</li>
          <li><b>Piš postup na papír.</b> U přijímaček taky nebudeš počítat v hlavě.</li>
        </ul>
        <p className="small muted">Pořadí lekcí není povinné. Když tě něco trápí ve škole zrovna teď, klidně začni tam.</p>
        <Link className="btn pri" href="/prehled">Na přehled lekcí</Link>
      </section>
    </>
  );
}
