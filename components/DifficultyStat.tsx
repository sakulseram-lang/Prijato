'use client';
import { LEVELS, LEVEL_COLOR, LEVEL_NAME, LEVEL_WEIGHT, type Level } from '@/lib/daily/types';
import { useProgress } from '@/lib/client/progress';

/** Průměrná obtížnost = průměr úrovní správně vyřešených příkladů. Samé lehké 33 %, samé střední 67 %, samé těžké 100 %. */
export const avgDifficulty = (by: Record<Level, { n: number; ok: number }>): number | null => {
  const ok = LEVELS.reduce((s, l) => s + by[l].ok, 0);
  if (!ok) return null;
  return Math.round((LEVELS.reduce((s, l) => s + LEVEL_WEIGHT[l] * by[l].ok, 0) / ok / 3) * 100);
};

export function DifficultyStat() {
  const p = useProgress();
  const z = { n: 0, ok: 0 }, by: Record<Level, { n: number; ok: number }> = { L: p.byLevel?.L ?? z, S: p.byLevel?.S ?? z, T: p.byLevel?.T ?? z };
  const pct = avgDifficulty(by), total = LEVELS.reduce((s, l) => s + by[l].ok, 0);
  const col = pct == null ? 'var(--muted)' : pct < 50 ? LEVEL_COLOR.L[2] : pct < 84 ? LEVEL_COLOR.S[2] : LEVEL_COLOR.T[2];
  return (
    <section className="card pkc">
      <div className="anhead"><h2>Průměrná obtížnost</h2><span className="small muted">Počítá se jen ze správně vyřešených příkladů z denního procvičování.</span></div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 32px', alignItems: 'center' }}>
        <div style={{ minWidth: 150 }}>
          <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, color: col }}>{pct == null ? '–' : `${pct} %`}</div>
          <span className="small muted">{pct == null ? 'Zatím žádný správný příklad.' : `z ${total} správných příkladů`}</span>
        </div>
        <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ position: 'relative', height: 14, borderRadius: 8, background: `linear-gradient(90deg, ${LEVEL_COLOR.L[2]} 0 33%, ${LEVEL_COLOR.S[2]} 33% 67%, ${LEVEL_COLOR.T[2]} 67% 100%)`, opacity: pct == null ? 0.35 : 1 }} aria-hidden="true">
            {pct != null && <span style={{ position: 'absolute', left: `${pct}%`, top: -5, width: 4, height: 24, borderRadius: 2, background: 'var(--ink)', transform: 'translateX(-50%)', boxShadow: '0 0 0 2px #fff' }} />}
          </div>
          <div className="small muted" style={{ position: 'relative', height: 18 }}>
            {([[33, 'lehké'], [67, 'střední'], [100, 'těžké']] as const).map(([x, t]) => <span key={x} style={{ position: 'absolute', left: `${x}%`, transform: x === 100 ? 'translateX(-100%)' : 'translateX(-50%)', whiteSpace: 'nowrap' }}>samé {t} = {x} %</span>)}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {LEVELS.map((l) => {
          const r = by[l].n ? Math.round((by[l].ok / by[l].n) * 100) : null;
          return (
            <div key={l} className="lrow" style={{ gridTemplateColumns: '90px 1fr 190px' }}>
              <span className="pill" style={{ background: LEVEL_COLOR[l][0], color: LEVEL_COLOR[l][1], fontWeight: 800, justifySelf: 'start' }}>{LEVEL_NAME[l]}</span>
              <div className="lbar"><i style={{ width: `${r ?? 0}%`, background: LEVEL_COLOR[l][2] }} /></div>
              <span className="small muted">{by[l].ok} z {by[l].n} správně{r != null ? ` · ${r} %` : ''}</span>
            </div>
          );
        })}
      </div>
      <p className="small muted" style={{ margin: 0 }}>Čím těžší příklady řešíš správně, tím vyšší procento. Úroveň se zvyšuje, když ti příklady jdou rychle a správně.</p>
    </section>
  );
}
