import { describe, it, expect } from 'vitest';
import { CJ_JPZ } from '../content/czech/jpz/all';
import { CZ_LESSONS } from '../content/czech/all';
import { TESTS } from '../lib/content';
import { gradeAll, gradeTask, type Answers, type TestTask } from '../lib/engine/grade';

const tests = Object.values(CJ_JPZ);
const right = (x: TestTask): string => x.type === 'mc' ? String(x.c) : x.type === 'yn' ? String(x.a) : x.multi ? x.acc!.slice(0, x.multi).join(', ') : x.acc![0];
const wrong = (x: TestTask): string => x.type === 'mc' ? String(((x.c ?? 0) + 1) % (x.o?.length ?? 2)) : x.type === 'yn' ? (x.a === 'A' ? 'N' : 'A') : 'xyz';

describe('celé testy z češtiny (stavba JPZ)', () => {
  it.each(tests.map((t) => [t.key, t] as const))('%s: 30 úloh, 50 bodů, 60 minut, je v registru', (_k, t) => {
    expect(new Set(t.tasks.map((x) => x.id.split('.')[0])).size).toBe(30);
    expect(Math.round(t.tasks.reduce((a, x) => a + x.pts, 0) * 100) / 100).toBe(50);
    expect(t.min).toBe(60);
    expect(TESTS[t.key]?.tasks.map((x) => x.id)).toEqual(t.tasks.map((x) => x.id));
  });
  it.each(tests.map((t) => [t.key, t] as const))('%s: úlohy mají lekci, rozbor a správná odpověď dá plný počet', (_k, t) => {
    const good: Answers = {}, bad: Answers = {};
    for (const x of t.tasks) {
      expect(CZ_LESSONS[x.les.slice(1)], `${t.key} ${x.id}`).toBeTruthy();
      expect(x.exp, `${t.key} ${x.id}`).toBeTruthy();
      if (x.type === 'mc') expect(x.c).toBeLessThan(x.o!.length);
      good[x.id] = right(x); bad[x.id] = wrong(x);
    }
    const g = gradeAll(t.tasks, good), b = gradeAll(t.tasks, bad);
    t.tasks.forEach((x, k) => { expect(g[k].got, `${t.key} ${x.id} správně`).toBeCloseTo(x.pts); expect(b[k].got, `${t.key} ${x.id} špatně`).toBe(0); });
  });
});

describe('bodování jako u Cermatu', () => {
  const t = tests[0];
  it('ANO/NE: 4 správně = 2 b, 3 správně = 1 b, 2 správně = 0 b', () => {
    const g = t.tasks.filter((x) => x.type === 'yn' && x.grp === t.tasks.find((y) => y.type === 'yn')!.grp);
    expect(g).toHaveLength(4);
    const sum = (n: number) => { const a: Answers = {}; g.forEach((x, k) => { a[x.id] = k < n ? String(x.a) : x.a === 'A' ? 'N' : 'A'; }); return gradeAll(g, a).reduce((s, r) => s + r.got, 0); };
    expect(sum(4)).toBeCloseTo(2); expect(sum(3)).toBeCloseTo(1); expect(sum(2)).toBe(0);
  });
  it('víc slov: každá chybějící nebo nesprávná položka = −1 bod', () => {
    const x = t.tasks.find((y) => y.multi === 4)!;
    const [a, b, c, d] = x.acc!;
    expect(gradeTask(x, { [x.id]: `${a}, ${b}, ${c}, ${d}` }).got).toBe(4);
    expect(gradeTask(x, { [x.id]: `${d} ${c} ${b}` }).got).toBe(3);
    expect(gradeTask(x, { [x.id]: `${a}, ${b}, ${c}, kočka` }).got).toBe(2); // 1 nenalezeno + 1 navíc = 2 chyby (jako v klíči Cermatu)
    expect(gradeTask(x, { [x.id]: `${a}, pes, kočka, myš, ${b}` }).got).toBe(0);
  });
  it('seřazení: body jen za celé pořadí, mezery a čárky nevadí', () => {
    const x = t.tasks.find((y) => y.ord)!;
    expect(gradeTask(x, { [x.id]: x.acc![0].toLowerCase().split('').join(', ') }).got).toBe(3);
    expect(gradeTask(x, { [x.id]: x.acc![0].split('').reverse().join('') }).got).toBe(0);
  });
  it('podmět a přísudek: bod jen za obojí', () => {
    const [p, q] = t.tasks.filter((y) => y.id.startsWith('5.1'));
    expect(gradeAll([p, q], { [p.id]: p.acc![0], [q.id]: q.acc![0] }).reduce((s, r) => s + r.got, 0)).toBe(1);
    expect(gradeAll([p, q], { [p.id]: p.acc![0], [q.id]: 'nic' }).reduce((s, r) => s + r.got, 0)).toBe(0);
  });
});
