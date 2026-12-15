import Link from 'next/link';

/** Zobrazí se místo placené lekce. Nenese žádný text lekce, jen její název. */
export function LockedLesson({ name, id, subject, loggedIn }: { name: string; id: string; subject: 'ma' | 'cz'; loggedIn: boolean }) {
  const pkg = subject === 'ma' ? 'Matematika' : 'Čeština';
  return (
    <section className="card art" style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <p className="eyebrow" style={{ margin: 0 }}>🔒 Lekce {id}</p>
      <h1 className="h1" style={{ margin: 0, fontSize: 'clamp(28px,4vw,40px)' }}>{name}</h1>
      <p style={{ margin: 0, fontSize: 18 }}>Tahle lekce je v balíčku <b>{pkg}</b> (nebo <b>Komplet</b>). Lekce X.1 z každého modulu je zdarma, ať si to můžeš vyzkoušet.</p>
      <div className="navrow">
        <Link className="btn pri" href="/cenik">Ukázat balíčky</Link>
        {!loggedIn && <Link className="btn" href="/prihlaseni">Už mám účet</Link>}
        <Link className="btn" href={subject === 'ma' ? '/prehled' : '/cestina'}>Zpět na přehled</Link>
      </div>
    </section>
  );
}
