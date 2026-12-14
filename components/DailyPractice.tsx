'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MINI, type MiniTask } from '@/lib/generators/mini';
import { withSeed } from '@/lib/generators/rng';
import { checkAnswer, formatNum, parseNum } from '@/lib/engine/answers';
import { dailyPlan, dayNo, streakLength, type PlanItem } from '@/lib/engine/leitner';
import { LESSONS, lessonName } from '@/lib/content';
import { finishDaily, recordSkill, useProgress } from '@/lib/client/progress';

export const WHY: Record<PlanItem['why'], [string, string]> = { 'nejde ti': ['#FDECEC', '#DC2626'], nové: ['var(--blueT)', 'var(--blueD)'], opakování: ['#E7F7EC', '#16A34A'] };
export const LESSON_IDS = Object.keys(LESSONS).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true }));
const days = (n: number) => (n === 1 ? 'den' : n < 5 ? 'dny' : 'dní');

type Item = PlanItem & { t: MiniTask };

export function DailyPractice() {
  const p = useProgress();
  const [items, setItems] = useState<Item[] | null>(null);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<boolean[]>([]);
  const [fb, setFb] = useState<{ ok: boolean; val: string } | null>(null);
  const [val, setVal] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const plan = dailyPlan(LESSON_IDS, p.skills, p.steps, dayNo());
    setItems(plan.map((x) => { const seed = Math.floor(Math.random() * 2 ** 31); const all = withSeed(seed, MINI[x.id]); return { ...x, t: all[Math.floor(Math.random() * all.length)] }; }));
  }, [p.skills, p.steps]);
  useEffect(() => { if (!fb) input.current?.focus(); }, [i, fb, items]);

  if (!items) return <p className="muted">Načítám dnešní dávku…</p>;
  const n = items.length;
  const streak = streakLength(p.streak, dayNo());

  if (i >= n) {
    const ok = res.filter(Boolean).length;
    return (
      <section className="card" style={{ padding: 28, marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h1 style={{ margin: 0, fontSize: 32 }}>Hotovo na dnes! {ok} z {n}</h1>
        <span className="pill" style={{ alignSelf: 'flex-start', background: 'var(--warnT)', color: 'var(--warn)', fontSize: 17, fontWeight: 800, padding: '8px 16px' }}>🔥 {streak} {days(streak)} v řadě</span>
        <p className="muted" style={{ margin: 0 }}>Aplikace si zapamatovala, co ti šlo a co ne. Zítra dostaneš znovu hlavně to, co ti dnes nešlo.</p>
        <div className="navrow" style={{ justifyContent: 'flex-start' }}><Link className="btn pri" href="/testy">Zpět na procvičování</Link><Link className="btn" href="/pokrok">Můj pokrok</Link></div>
      </section>
    );
  }

  const { t, id, why } = items[i];
  const hint = t.ex ? 'výraz, např. 3x² − 2x + 1' : t.frac ? 'zlomek v základním tvaru, např. 3/4' : '';
  const correct = t.ex ? t.ex : t.disp ?? formatNum(t.a) + (t.u ? (t.u === '°' ? '' : ' ') + t.u : '');
  const [bg, fg] = WHY[why];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = val.trim();
    if (!v) return;
    const ok = checkAnswer(t, v) || (!!t.frac && parseNum(v) != null && Math.abs((parseNum(v) as number) - t.a) < 1e-9); // nezkrácený zlomek bereme jako správně, jen u mini-testu upozorníme
    recordSkill(id, ok, true);
    setFb({ ok, val: v }); setRes((r) => [...r, ok]);
  };
  const next = () => { if (i === n - 1) finishDaily(); setI(i + 1); setFb(null); setVal(''); };

  return (
    <>
      <div className="crumb"><Link href="/testy">← Procvičování</Link><span aria-hidden="true">/</span><span>Denní procvičování</span>{streak > 0 && <span style={{ marginLeft: 'auto' }}>🔥 {streak} {days(streak)}</span>}</div>
      <div className="lesson">
        <section className="card art">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}><p className="eyebrow" style={{ margin: 0 }}>Příklad {i + 1} z {n} · {id} {lessonName(id)}</p><span className="pill" style={{ background: bg, color: fg }}>{why === 'nejde ti' ? 'tohle ti zatím nejde' : why === 'opakování' ? 'opakování, ať nezapomeneš' : 'nové téma'}</span></div>
          <div className="math" style={{ margin: 0, fontSize: 'clamp(20px,2.6vw,24px)', fontWeight: 600, lineHeight: 1.4 }}><span dangerouslySetInnerHTML={{ __html: t.q }} /></div>
          {t.img && <div dangerouslySetInnerHTML={{ __html: t.img }} />}
          <form className="math" autoComplete="off" style={{ fontSize: 22 }} onSubmit={submit}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, font: "500 13px 'Plus Jakarta Sans',sans-serif" }} className="muted">
              Tvoje odpověď{t.u ? ` (v ${t.u})` : ''}{hint ? ` · ${hint}` : ''}
              <input ref={input} className="ans" inputMode={t.ex || t.frac ? 'text' : 'decimal'} autoCapitalize="off" spellCheck={false} disabled={!!fb} value={fb ? fb.val : val} onChange={(e) => setVal(e.target.value)} />
            </label>
            {!fb && <button className="btn pri" type="submit">Zkontrolovat</button>}
          </form>
          {fb && (
            <>
              <div className={`fb ${fb.ok ? 'ok' : 'bad'}`}><b className="t">{fb.ok ? 'Správně!' : 'Tohle nevyšlo.'}</b>
                <div className="math" style={{ fontSize: 18 }} dangerouslySetInnerHTML={{ __html: fb.ok ? `Správně: ${correct}` : `<b>Postup krok za krokem:</b>${t.sol}<div>Správně: ${correct}</div>` }} /></div>
              <div className="navrow"><Link className="btn" href={`/lekce/${id}`}>Zopakovat lekci</Link><button className="btn pri" onClick={next}>{i < n - 1 ? 'Další příklad →' : 'Dokončit →'}</button></div>
            </>
          )}
        </section>
        <aside className="side"><div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <b className="sg" style={{ fontSize: 18 }}>Dnešní dávka</b>
          <div className="grid4">{items.map((_, k) => <span key={k} className={`cell ${k < res.length ? (res[k] ? 'g' : 'r') : k === i ? 'cur' : ''}`} style={{ cursor: 'default' }}>{k + 1}</span>)}</div>
          <p className="small muted" style={{ margin: 0 }}>Příklady vybírá algoritmus: nejvíc to, co ti nejde, něco nového a občas to, co už umíš.</p>
        </div></aside>
      </div>
    </>
  );
}
