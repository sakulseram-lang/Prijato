'use client';
// Pokrok v lekcích (pro rodiče v Přehledu dítěte): kolik kroků dítě prošlo, jak dopadly mini-testy a jak mu téma jde v procvičování.
import { useState } from 'react';
import { MATH_MODULES, CZECH_MODULES, LESSON_META, CZ_META } from '@/lib/content';
import { useProgress } from '@/lib/client/progress';
import { skillLevel } from '@/lib/engine/leitner';

const LV = [{ n: 'nezačato', c: 'var(--muted)' }, { n: 'nejde mu', c: '#DC2626' }, { n: 'učí se', c: '#D97706' }, { n: 'učí se', c: '#D97706' }, { n: 'umí', c: '#16A34A' }, { n: 'umí', c: '#16A34A' }];
const col = (v: number) => (v >= 80 ? '#16A34A' : v >= 50 ? '#D97706' : '#DC2626');

export function LessonsProgress() {
  const p = useProgress();
  const [sub, setSub] = useState<'ma' | 'cj'>('ma');
  const cz = sub === 'cj';
  const mods = (cz ? CZECH_MODULES : MATH_MODULES).slice(0, cz ? 6 : 4);
  const key = (id: string) => (cz ? 'c' + id : id);
  const nSteps = (id: string) => (cz ? CZ_META[id]?.n : LESSON_META[id]?.n) ?? 0;
  const all = mods.flatMap((m) => m.les.map(([id]) => id)).filter((id) => nSteps(id));
  const done = all.filter((id) => (p.steps[key(id)] ?? 0) >= nSteps(id)).length;
  const started = all.filter((id) => (p.steps[key(id)] ?? 0) > 0).length;
  const sc = all.map((id) => p.scores[key(id)]).filter((v): v is number => v != null);
  const avg = sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : null;
  const umi = all.filter((id) => { const s = p.skills[key(id)]; return s && skillLevel(s) >= 4; }).length;

  return (
    <section className="dx-paper">
      <h2>Lekce</h2>
      <span className="muted">Kolik kroků výkladu dítě prošlo, nejlepší výsledek mini-testu (6 úloh) a jak mu téma jde v denním procvičování.</span>
      <div className="dx-sub" role="tablist">
        <button type="button" role="tab" aria-selected={!cz} className={!cz ? 'on' : ''} onClick={() => setSub('ma')}>🔢 Matematika</button>
        <button type="button" role="tab" aria-selected={cz} className={cz ? 'on' : ''} onClick={() => setSub('cj')}>📖 Čeština</button>
      </div>
      <div className="nstats" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))' }}>
        <div><b>{done} / {all.length}</b><span>hotových lekcí</span></div>
        <div><b>{started}</b><span>rozpracovaných i hotových</span></div>
        <div><b style={{ color: avg == null ? undefined : col(avg) }}>{avg == null ? '–' : `${avg} %`}</b><span>průměr mini-testů ({sc.length})</span></div>
        <div><b>{umi}</b><span>témat umí (procvičování)</span></div>
      </div>
      <div className="dx-les" style={{ fontSize: 12, fontWeight: 800, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.06em' }}><span>Lekce</span><span>Výklad</span><span className="r">Mini-test</span></div>
      {mods.map((m) => (
        <div key={m.num}>
          <p className="dx-modh">Modul {m.num} · {m.name}</p>
          {m.les.filter(([id]) => nSteps(id)).map(([id, name]) => {
            const n = nSteps(id), st = Math.min(p.steps[key(id)] ?? 0, n), score = p.scores[key(id)], sk = p.skills[key(id)], lv = sk ? skillLevel(sk) : 0;
            return (
              <div className="dx-les" key={id}>
                <span><b>{id} {name}</b>{lv > 0 && <span className="small" style={{ color: LV[lv].c, fontWeight: 700 }}> · {LV[lv].n}</span>}</span>
                <span title={`${st} z ${n} kroků`} style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span className="dx-bar" style={{ flex: 1 }}><i style={{ width: `${(st / n) * 100}%`, background: st >= n ? '#16A34A' : '#6D4AFF' }} /></span><span className="small muted">{st}/{n}</span></span>
                <span className="r" style={{ color: score == null ? 'var(--muted)' : col(score) }}>{score == null ? '–' : `${score} %`}</span>
              </div>
            );
          })}
        </div>
      ))}
    </section>
  );
}
