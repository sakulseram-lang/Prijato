'use client';
import Link from 'next/link';
import type { Module } from '@/lib/content';
import { useProgress } from '@/lib/client/progress';

export function ModuleList({ modules, counts }: { modules: Module[]; counts: Record<string, number> }) {
  const p = useProgress();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {modules.map((m) => (
        <section key={m.num} className="card" style={{ padding: 20, borderLeft: `6px solid ${m.c}` }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>Modul {m.num} · {m.name}</h2>
          <p className="muted" style={{ margin: '4px 0 12px' }}>{m.desc}</p>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }}>
            {m.les.map(([id, name]) => {
              const n = counts[id] ?? 0;
              const done = Math.min(p.steps[id] ?? 0, n);
              const score = p.scores[id];
              return (
                <li key={id}>
                  <Link href={`/lekce/${id}`} style={{ display: 'flex', gap: 12, alignItems: 'center', textDecoration: 'none', padding: '10px 12px', borderRadius: 12, background: m.t }}>
                    <b>{id}</b><span style={{ flex: 1 }}>{name}</span>
                    <span className="small muted">{done >= n && n ? '✓ prošlo' : `${done}/${n} kroků`}{score != null ? ` · test ${score} %` : ''}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
