import market from '@/content/data/marketing.json';
import { Tick, H, PkgCard, type Pkg } from '@/components/ui';

export const metadata = { title: 'Ceník – Přijato' };
const M = market as unknown as { PKGS: Pkg[]; PROWS: (string | number)[][]; PFAQ: string[][] };
const cell = (v: string | number, top: boolean) => v === 1 ? <Tick size={22} /> : v === 0 ? <span className="no" aria-label="ne">–</span> : <span className="small" style={top ? { fontWeight: 700, color: 'var(--ok)' } : { color: 'var(--muted)' }}>{v}</span>;

export default function Cenik() {
  return (
    <div className="home">
      <section className="h-sec">
        <h1 style={{ margin: '12px 0 4px' }}>Ceník</h1>
        <p className="sub">Platíte jednou a přístup máte až do přijímaček. Nic se samo neobnovuje.</p>
        <div className="pkgs">{M.PKGS.map((p) => <PkgCard key={p.id} p={p} href={p.id === 'free' ? '/prehled' : '#'} />)}</div>
        <p className="small muted" role="note">Platby zatím nejsou spuštěné. Ceny označené [CENA] se doplní před spuštěním.</p>
      </section>
      <section className="h-sec">
        <h2>Co je v kterém balíčku</h2>
        <div className="card scroll" style={{ padding: '8px 12px' }}><table><thead><tr><th></th>{M.PKGS.map((p) => <th key={p.id}>{p.name}</th>)}</tr></thead>
          <tbody>{M.PROWS.map(([r, ...c], i) => <tr key={i}><td style={{ fontWeight: 600 }}>{r}</td>{c.map((v, k) => <td key={k}>{cell(v, k === 3)}</td>)}</tr>)}</tbody></table></div>
      </section>
      <section className="h-sec">
        <h2>Časté otázky k platbě</h2>
        <div className="faq">{M.PFAQ.map(([q, a], k) => <details key={k}><summary>{q}</summary><H as="p" html={a} /></details>)}</div>
      </section>
    </div>
  );
}
