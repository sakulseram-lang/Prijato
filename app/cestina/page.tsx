import Link from 'next/link';
import { CZECH_MODULES, CZ_LESSONS } from '@/lib/content';

export const metadata = { title: 'Čeština – Přijato' };

export default function Cestina() {
  const total = CZECH_MODULES.reduce((a, m) => a + m.les.length, 0);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Předmět">
        <Link role="tab" aria-selected="false" href="/prehled">Matematika</Link>
        <Link role="tab" aria-selected="true" className="on cz" href="/cestina">Čeština</Link>
      </div>
      <p className="eyebrow">Přijímačky 2027</p>
      <h1 style={{ margin: '4px 0' }}>Čeština</h1>
      <p className="muted" style={{ fontSize: 18, maxWidth: 760 }}>{CZECH_MODULES.length} modulů a {total} krátkých lekcí podle typů úloh z přijímaček. Výklad, kartičky a mini-test v každé lekci, na konci modulu test jako u Cermatu.</p>
      <div className="card" style={{ padding: 18, background: '#FDECEC', margin: '12px 0 20px' }}><b>Čeština přibývá po modulech.</b> Hotové lekce mají odkaz. Zbytek osnovy je označený „brzy“.</div>
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))' }}>
        {CZECH_MODULES.map((m) => (
          <section key={m.num} className="card" style={{ padding: 20, borderLeft: `6px solid ${m.c}` }}>
            <h2 style={{ margin: 0, fontSize: 22 }}>Modul {m.num} · {m.name}</h2>
            <p className="muted" style={{ margin: '4px 0 12px' }}>{m.desc}</p>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 4 }}>{m.les.map(([id, name]) => <li key={id}><b>{id}</b> {CZ_LESSONS[id] ? <Link href={`/cestina/lekce/${id}`}>{name}</Link> : name} {!CZ_LESSONS[id] && <span className="small muted">· brzy</span>}</li>)}</ul>
          </section>
        ))}
      </div>
    </>
  );
}
