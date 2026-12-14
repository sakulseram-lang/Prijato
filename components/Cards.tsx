'use client';
import Link from 'next/link';
import { useState } from 'react';
import { H } from '@/components/ui';

type Card = [string, string, string]; // otázka, krátká odpověď, vysvětlení (HTML)

export function Cards({ id, name, cards }: { id: string; name: string; cards: Card[] }) {
  const [queue, setQueue] = useState<number[]>(() => cards.map((_, i) => i));
  const [shown, setShown] = useState(false);
  const [missed, setMissed] = useState<number[]>([]); // kartičky, které aspoň jednou nešly

  if (!queue.length) {
    return (
      <section className="card art" style={{ marginTop: 16 }}>
        <p className="eyebrow">Kartičky · {id} {name}</p>
        <h1 style={{ margin: 0 }}>Hotovo! Napoprvé {cards.length - missed.length} z {cards.length} kartiček{missed.length ? `, ${missed.length} ses vracel` : ''}.</h1>
        <div className="navrow"><Link className="btn" href={`/lekce/${id}`}>Zpět do lekce</Link><Link className="btn pri" href={`/mini/${id}`}>Mini-test →</Link></div>
      </section>
    );
  }
  const idx = queue[0];
  const [q, a, why] = cards[idx];
  const answer = (ok: boolean) => {
    if (!ok) setMissed((m) => (m.includes(idx) ? m : [...m, idx]));
    setQueue((cur) => (ok ? cur.slice(1) : [...cur.slice(1), idx])); // co nešlo, vrátí se na konec
    setShown(false);
  };
  return (
    <>
      <div className="crumb"><Link href={`/lekce/${id}`}>← Zpět do lekce</Link><span aria-hidden="true">/</span><span>Kartičky · {id} {name}</span><span style={{ marginLeft: 'auto' }}>Zbývá {queue.length}</span></div>
      <section className="card art" style={{ marginTop: 12 }}>
        <p className="eyebrow">Kartička {cards.length - queue.length + 1} z {cards.length}</p>
        <H as="p" className="math" html={q} />
        {shown ? (
          <>
            <div className="fb ok"><b className="t">{a}</b><H className="math" html={why} /></div>
            <div className="navrow"><button className="btn" onClick={() => answer(false)}>Ještě ne</button><button className="btn pri" onClick={() => answer(true)}>Uměl jsem →</button></div>
          </>
        ) : <button className="btn pri" style={{ alignSelf: 'flex-start' }} onClick={() => setShown(true)}>Ukázat odpověď</button>}
      </section>
    </>
  );
}
