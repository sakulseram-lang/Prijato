'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MINI, type MiniTask } from '@/lib/generators/mini';
import { withSeed } from '@/lib/generators/rng';
import { checkAnswer, formatNum, parseNum } from '@/lib/engine/answers';
import { dayNo, streakLength, type PlanItem } from '@/lib/engine/leitner';
import { dailyPlan8 } from '@/lib/engine/daily';
import { LESSONS, lessonName } from '@/lib/content';
import { finishDaily, markSeen, recordSkill, useProgress } from '@/lib/client/progress';
import { hasDaily, vyber } from '@/lib/daily/registry';
import { LEVELS, LEVEL_COLOR, LEVEL_NAME, type Hotove, type Level } from '@/lib/daily/types';
import { updateLevel } from '@/lib/engine/level';

export const WHY: Record<PlanItem['why'], [string, string]> = { 'nejde ti': ['#FDECEC', '#DC2626'], nové: ['var(--blueT)', 'var(--blueD)'], opakování: ['#E7F7EC', '#16A34A'] };
const WHY_TEXT: Record<PlanItem['why'], string> = { 'nejde ti': 'tohle ti zatím nejde', nové: 'nové téma', opakování: 'opakování, ať nezapomeneš' };
export const LESSON_IDS = Object.keys(LESSONS).sort((a, b) => a.localeCompare(b, 'cs', { numeric: true }));
const days = (n: number) => (n === 1 ? 'den' : n < 5 ? 'dny' : 'dní');

// Jedno zadání v dávce. Generovaná zadání (h) mají úroveň L/S/T, ostatní lekce zatím používají mini-test (t).
type Item = PlanItem & { h?: Hotove; t?: MiniTask };

const rnd = () => Math.random();
function makeItem(x: PlanItem, level: Level, seen: ReadonlySet<string>, avoidId?: string): Item {
  if (hasDaily(x.id)) { const h = vyber(x.id, level, rnd, seen, avoidId); if (h) return { ...x, h }; }
  const all = withSeed(Math.floor(rnd() * 2 ** 31), MINI[x.id]);
  return { ...x, t: all[Math.floor(rnd() * all.length)] };
}
const pretty = (e: string) => e.replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\*/g, '·').replace(/-/g, '−');
const solHtml = (lines: string[]) => `<ol style="margin:6px 0 0;padding-left:22px;display:flex;flex-direction:column;gap:6px">${lines.map((l) => `<li>${l}</li>`).join('')}</ol>`;

function Donut({ pct }: { pct: number }) {
  const R = 52, C = 2 * Math.PI * R, col = pct >= 0.7 ? '#16A34A' : '#F59E0B';
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label={`${Math.round(pct * 100)} % správně`}>
      <circle cx="70" cy="70" r={R} fill="none" stroke="var(--soft)" strokeWidth="16" />
      <circle cx="70" cy="70" r={R} fill="none" stroke={col} strokeWidth="16" strokeLinecap="round" strokeDasharray={`${C * pct} ${C}`} transform="rotate(-90 70 70)" />
      <text x="70" y="78" textAnchor="middle" fontSize="28" fontWeight="800" fill="currentColor">{Math.round(pct * 100)} %</text>
    </svg>
  );
}

export function DailyPractice({ preview }: { preview?: string } = {}) {
  const p = useProgress();
  const [items, setItems] = useState<Item[] | null>(null);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<boolean[]>([]);
  const [fb, setFb] = useState<{ ok: boolean; val: string; note?: string } | null>(null);
  const [val, setVal] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const seen = new Set(Object.keys(p.seen ?? {}));
    let list: Item[];
    if (preview) { // ukázka: celá lekce na všech třech úrovních
      const lv: Level[] = ['L', 'L', 'S', 'S', 'S', 'T', 'T', 'T'];
      list = lv.map((l) => ({ ...makeItem({ id: preview, why: 'nové' }, l, seen), lvl: l } as Item));
    } else {
      list = dailyPlan8(LESSON_IDS, p.skills, p.steps, dayNo()).map((x) => makeItem(x, p.skills[x.id]?.lvl ?? 'L', seen));
      markSeen(list.flatMap((x) => (x.h ? [x.h.key] : [])));
    }
    setItems(list);
  }, [p.skills, p.steps, p.seen, preview]);
  useEffect(() => { if (!fb) input.current?.focus(); }, [i, fb, items]);

  if (!items) return <p className="muted">Načítám dnešní dávku…</p>;
  const n = items.length;
  const streak = streakLength(p.streak, dayNo());

  if (i >= n) {
    const ok = res.filter(Boolean).length;
    return (
      <section className="card" style={{ padding: 28, marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
        <Donut pct={n ? ok / n : 0} />
        <div style={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h1 style={{ margin: 0, fontSize: 32 }}>{preview ? 'Ukázka hotová!' : 'Hotovo na dnes!'} {ok} z {n}</h1>
          {!preview && <span className="pill" style={{ alignSelf: 'flex-start', background: 'var(--warnT)', color: 'var(--warn)', fontSize: 17, fontWeight: 800, padding: '8px 16px' }}>🔥 {streak} {days(streak)} v řadě</span>}
          <p className="muted" style={{ margin: 0 }}>{preview ? 'V ukázce se nic neukládá. Skutečná dávka se řídí tím, co ti jde a co ne.' : 'Aplikace si zapamatovala, co ti šlo a co ne. Zítra dostaneš znovu hlavně to, co ti dnes nešlo.'}</p>
          <div className="navrow" style={{ justifyContent: 'flex-start' }}><Link className="btn pri" href="/testy">Zpět na testy</Link><Link className="btn" href="/prehled">Do lekcí</Link></div>
        </div>
      </section>
    );
  }

  const it = items[i], { id, why } = it;
  const h = it.h, t = it.t;
  const q = h ? h.q : t!.q, img = h ? h.img : t!.img, unit = h ? h.u : t!.u;
  const lvl: Level | undefined = h?.uroven;
  const kind = h?.typ ?? 'num', isFrac = h ? h.frac : !!t!.frac, isExpr = h ? kind === 'expr' : !!t?.ex;
  const hint = isExpr ? 'výraz, např. 3x² − 2x + 1' : isFrac ? 'zlomek v základním tvaru, např. 3/4' : '';
  const correct = h ? (kind === 'expr' ? pretty(h.ex ?? '') : kind === 'yn' ? (h.yn ? 'ANO' : 'NE') : kind === 'mc' ? `${String.fromCharCode(65 + (h.ok ?? 0))}) ${h.opts?.[h.ok ?? 0]}${unit ? ` ${unit}` : ''}` : (h.frac ? `${h.exact[0]}/${h.exact[1]}` : formatNum(h.a)) + (unit ? ` ${unit}` : '')) : t!.ex ? t!.ex : t!.disp ?? formatNum(t!.a) + (t!.u ? (t!.u === '°' ? '' : ' ') + t!.u : '');
  const solution = h ? solHtml(h.sol) : t!.sol;
  const [bg, fg] = WHY[why];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = val.trim();
    if (!v) return;
    let ok: boolean;
    if (h && kind === 'expr') ok = checkAnswer({ ex: h.ex, fac: h.fac }, v);
    else if (h && kind === 'yn') ok = v === (h.yn ? 'A' : 'N');
    else if (h && kind === 'mc') ok = Number(v) === h.ok;
    else if (h) ok = checkAnswer({ a: h.a, frac: h.frac }, v) && (!h.frac || v.includes('/')); // zlomek se zadává jako zlomek
    else ok = checkAnswer(t!, v) || (!!t!.frac && parseNum(v) != null && Math.abs((parseNum(v) as number) - t!.a) < 1e-9);
    let note: string | undefined;
    if (h) { // co se stalo s úrovní: vždy to řekneme, ať je pravidlo vidět
      const before = p.skills[id], was = (before?.lvl ?? 'L') as Level, after = updateLevel(before, ok, dayNo());
      if (after.lvl !== was) note = LEVELS.indexOf(after.lvl) > LEVELS.indexOf(was) ? `⬆ Úroveň se zvyšuje: další příklady z této lekce budou ${LEVEL_NAME[after.lvl]}.` : `⬇ Úroveň se snižuje: další příklady z této lekce budou ${LEVEL_NAME[after.lvl]}.`;
      else if (!ok) note = was === 'L' ? 'Jsi na nejlehčí úrovni. Projdi si postup a zkus další příklad.' : `Úroveň ${LEVEL_NAME[was]}: ještě jedna chyba po sobě a příště dostaneš lehčí příklad.`;
      else if (was === 'T') note = 'Správně! Jsi na nejtěžší úrovni.';
      else note = after.good >= 3 && dayNo() - after.upDay < 2 ? 'Správně! Na vyšší úroveň můžeš nejdřív po 2 dnech od posledního zvýšení.' : `Správně! Řada správných: ${after.good} ze 3 do zvýšení úrovně.`;
    }
    if (!preview) recordSkill(id, ok, true, h?.uroven);
    setFb({ ok, val: v, note }); setRes((r) => [...r, ok]);
  };
  const next = () => { if (i === items.length - 1 && !preview) finishDaily(); setI(i + 1); setFb(null); setVal(''); };

  return (
    <>
      <div className="crumb"><Link href="/testy">← Procvičování</Link><span aria-hidden="true">/</span><span>{preview ? `Ukázka: lekce ${preview}` : 'Denní procvičování'}</span>{!preview && streak > 0 && <span style={{ marginLeft: 'auto' }}>🔥 {streak} {days(streak)}</span>}</div>
      <div className="lesson">
        <section className="card art">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
            <p className="eyebrow" style={{ margin: 0 }}>Příklad {i + 1} z {items.length} · {id} {lessonName(id)}</p>
            <span className="pill" style={{ background: bg, color: fg }}>{WHY_TEXT[why]}</span>
            {lvl ? <span className="pill" style={{ background: LEVEL_COLOR[lvl][0], color: LEVEL_COLOR[lvl][1], fontWeight: 800 }} title="Úroveň zadání: lehká, střední nebo těžká">{LEVEL_NAME[lvl]} úroveň</span> : <span className="pill" style={{ background: 'var(--soft)', color: 'var(--muted)' }} title="Pro tuto lekci zatím nemáme generovaná zadání s úrovněmi. Použijeme mini-test.">zatím bez úrovní</span>}
          </div>
          <div className="math" style={{ margin: 0, fontSize: 'clamp(20px,2.6vw,24px)', fontWeight: 600, lineHeight: 1.4 }}><span dangerouslySetInnerHTML={{ __html: q }} /></div>
          {img && <div dangerouslySetInnerHTML={{ __html: img }} />}
          <form id="dnForm" className="math" autoComplete="off" style={{ fontSize: 22 }} onSubmit={submit}>
            {kind === 'yn' || kind === 'mc' ? (
              <fieldset style={{ border: 0, margin: 0, padding: 0 }} disabled={!!fb}>
                <legend className="muted" style={{ font: "500 13px 'Plus Jakarta Sans',sans-serif", marginBottom: 6 }}>Vyber odpověď</legend>
                <div className="opts" style={kind === 'yn' ? { gridTemplateColumns: 'repeat(2,minmax(0,140px))' } : undefined}>
                  {(kind === 'yn' ? [['A', 'ANO'], ['N', 'NE']] : (h?.opts ?? []).map((o, k) => [String(k), `${String.fromCharCode(65 + k)}) ${o}${unit ? ` ${unit}` : ''}`])).map(([k, l]) => (
                    <label key={k} className="opt"><input type="radio" name="dn" checked={(fb ? fb.val : val) === k} onChange={() => setVal(k)} /><span>{l}</span></label>
                  ))}
                </div>
              </fieldset>
            ) : (
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, font: "500 13px 'Plus Jakarta Sans',sans-serif" }} className="muted">
              Tvoje odpověď{unit ? ` (v ${unit})` : ''}{hint ? ` · ${hint}` : ''}
              <input ref={input} className="ans" inputMode={isExpr || isFrac ? 'text' : 'decimal'} autoCapitalize="off" spellCheck={false} disabled={!!fb} value={fb ? fb.val : val} onChange={(e) => setVal(e.target.value)} />
              </label>
            )}
            {!fb && <button className="btn pri" type="submit" disabled={!val.trim()}>Zkontrolovat</button>}
          </form>
          {fb && (
            <>
              <div className={`fb ${fb.ok ? 'ok' : 'bad'}`}><b className="t">{fb.ok ? 'Správně!' : 'Tohle nevyšlo.'}</b>
                <div className="math" style={{ fontSize: 18 }} dangerouslySetInnerHTML={{ __html: fb.ok ? `Správně: ${correct}` : `<b>Postup krok za krokem:</b>${solution}<div style="margin-top:8px"><b>Správný výsledek: ${correct}</b></div>` }} /></div>
              {fb.note && <p className="small" style={{ margin: 0, padding: '10px 14px', borderRadius: 12, background: 'var(--blueT)', color: 'var(--blueD)' }}>{fb.note}</p>}
              <div className="navrow"><Link className="btn" href={`/lekce/${id}`}>Zopakovat lekci</Link><button className="btn pri" onClick={next}>{i < items.length - 1 ? 'Další příklad →' : 'Dokončit →'}</button></div>
            </>
          )}
        </section>
        <aside className="side"><div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <b className="sg" style={{ fontSize: 18 }}>Dnešní dávka</b>
          <div className="grid4">{items.map((x, k) => <span key={k} className={`cell ${k < res.length ? (res[k] ? 'g' : 'r') : k === i ? 'cur' : ''}`} style={{ cursor: 'default', flexDirection: 'column', lineHeight: 1.1 }} title={x.h ? `${LEVEL_NAME[x.h.uroven]} úroveň` : 'zatím bez úrovně'}>{k + 1}<small style={{ fontSize: 10, fontWeight: 800, color: x.h && k >= res.length && k !== i ? LEVEL_COLOR[x.h.uroven][1] : undefined, opacity: x.h ? 1 : 0.6 }}>{x.h ? x.h.uroven : '–'}</small></span>)}</div>
          <p className="small muted" style={{ margin: 0 }}>Písmeno pod číslem je úroveň příkladu: L lehká, S střední, T těžká. Příklady vybral algoritmus: nejvíc to, co ti nejde, něco nového a občas to, co už umíš.</p>
          <details className="small" style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }} open>
            <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Jak se mění obtížnost</summary>
            <ul style={{ margin: '8px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <li><b style={{ color: LEVEL_COLOR.L[1] }}>Lehká (L):</b> jeden krok, jednoduchá čísla.</li>
              <li><b style={{ color: LEVEL_COLOR.S[1] }}>Střední (S):</b> 2 až 3 kroky, desetinná čísla, záporná čísla.</li>
              <li><b style={{ color: LEVEL_COLOR.T[1] }}>Těžká (T):</b> víc kroků a chyták jako u přijímaček.</li>
              <li><b>Výš:</b> 3 správné po sobě. Další skok nejdřív po 2 dnech.</li>
              <li><b>Níž:</b> 2 špatné po sobě. Dávka má vždy 8 příkladů. Co ti nejde, se vrátí v dalších dnech.</li>
              <li>Zatím mají úrovně jen lekce 1.2. U ostatních je „zatím bez úrovní“, ty doplníme.</li>
            </ul>
          </details>
        </div></aside>
      </div>
    </>
  );
}
