import { PackageOffer, type OfferFor } from '@/components/PackageOffer';

export type AreaProps = {
  eyebrow: string; title: string; lead: string;
  facts?: [string, string][]; chips?: { title: string; items: string[] }; bullets?: { title: string; items: string[] };
  subject: OfferFor; loggedIn: boolean; free?: { href: string; label: string }; tone?: string;
};

/** Obecná zamčená obrazovka (testy, denní procvičování, souhrnný test). Nenese žádný obsah placeného materiálu, jen popis a počty. */
export function LockedArea({ eyebrow, title, lead, facts, chips, bullets, subject, loggedIn, free, tone }: AreaProps) {
  const col = tone ?? (subject === 'cz' ? '#DC2626' : '#6D4AFF');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 16 }}>
      <section className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', background: `linear-gradient(160deg, #fff 55%, ${col}14)` }}>
        <p className="eyebrow" style={{ margin: 0 }}>🔒 {eyebrow}</p>
        <h1 className="h1" style={{ margin: 0, fontSize: 'clamp(30px,4.5vw,46px)' }}>{title}</h1>
        <p style={{ margin: 0, fontSize: 19, maxWidth: 680 }}>{lead}</p>
        {facts && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {facts.map(([n, t]) => (
              <div key={t} style={{ background: '#fff', border: '1px solid var(--line, #E4E0F5)', borderRadius: 14, padding: '10px 14px', minWidth: 112 }}>
                <b style={{ fontSize: 26, color: col, display: 'block', lineHeight: 1.1 }}>{n}</b><span className="small muted">{t}</span>
              </div>
            ))}
          </div>
        )}
      </section>
      {(chips || bullets) && (
        <section className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bullets && (<><b className="sg" style={{ fontSize: 18 }}>{bullets.title}</b>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 10 }}>{bullets.items.map((x) => <li key={x} style={{ display: 'flex', gap: 10 }}><span style={{ color: col, fontWeight: 800 }}>→</span><span>{x}</span></li>)}</ul></>)}
          {chips && (<><b className="sg" style={{ fontSize: 18 }}>{chips.title}</b>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{chips.items.map((x) => <span key={x} className="pill" style={{ background: `${col}14`, color: col, fontWeight: 600 }}>{x}</span>)}</div></>)}
        </section>
      )}
      <PackageOffer subject={subject} loggedIn={loggedIn} free={free} />
    </div>
  );
}
