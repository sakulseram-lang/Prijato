import { describe, it, expect } from 'vitest';
import { CZECH_MODULES, TESTS } from '../lib/content';
import { CZ_LESSONS } from '../content/czech/all';
import { CZ_TESTS } from '../content/czech/tests';
import { gradeTask, type Answers } from '../lib/engine/grade';

const ALLOWED = new Set(['p', 'b', 'i', 'u', 'br', 'span', 'div', 'blockquote']);
const tagsOf = (html: string) => [...html.matchAll(/<\/?([a-z0-9]+)[^>]*>/gi)].map((m) => m[1].toLowerCase());
const lessons = Object.values(CZ_LESSONS);

describe('české lekce 1.1–6.7', () => {
  it('jsou všechny lekce z osnovy modulů 1 až 6', () => {
    const ids = CZECH_MODULES.flatMap((m) => m.les.map(([id]) => id));
    expect(ids).toHaveLength(37);
    expect(Object.keys(CZ_LESSONS).sort()).toEqual([...ids].sort());
  });
  it.each(lessons.map((l) => [l.id, l] as const))('lekce %s má kroky, příklad s řešením a kartičky a banku mini-testu', (_id, l) => {
    expect(l.steps.length).toBeGreaterThanOrEqual(1);
    expect(l.steps.some((s) => s.examples.length > 0)).toBe(true);
    for (const s of l.steps) for (const e of s.examples) { expect(e.s.length).toBeGreaterThan(0); expect(e.r).toBeTruthy(); }
    expect(l.bank.length).toBeGreaterThanOrEqual(6);
    expect(l.cards.length).toBeGreaterThanOrEqual(6);
    for (const c of l.cards) { expect(c[0].length).toBeGreaterThan(2); expect(c[1].length).toBeGreaterThan(1); }
    for (const q of l.bank) {
      expect(q.o.length).toBeGreaterThanOrEqual(2);
      expect(new Set(q.o).size).toBe(q.o.length);
      expect(q.c).toBeGreaterThanOrEqual(0); expect(q.c).toBeLessThan(q.o.length);
      expect(q.why.length).toBeGreaterThan(5);
    }
  });
  it('obsah používá jen povolené značky (žádné <br2> apod.) a neobsahuje zbytky šablon', () => {
    const bad: string[] = [];
    for (const l of lessons) {
      const html = [l.name, ...l.steps.flatMap((s) => [s.title, s.heading, s.html, ...s.examples.flatMap((e) => [e.typ, e.q, e.z, e.r, ...e.s.flat()])]), ...l.bank.flatMap((q) => [q.q, q.why, ...q.o]), ...l.cards.flat()].join('\n');
      for (const t of tagsOf(html)) if (!ALLOWED.has(t)) bad.push(`${l.id}: <${t}>`);
      if (/undefined|\[OVĚŘIT\]|\bnull\b|\$\{/.test(html)) bad.push(`${l.id}: zbytek šablony`);
    }
    expect(bad).toEqual([]);
  });
});

describe('modulové testy češtiny', () => {
  it('jsou v registru testů a mají očekávaný počet bodů', () => {
    const sum = (k: string) => CZ_TESTS[k].tasks.reduce((a, t) => a + t.pts, 0);
    expect(sum("cj1")).toBe(15); expect(sum("cj2")).toBe(14); expect(sum("cj3")).toBe(14);
    expect(sum("cj4")).toBe(15); expect(sum("cj5")).toBe(15); expect(sum("cj6")).toBe(30);
    for (const k of Object.keys(CZ_TESTS)) expect(TESTS[k].tasks.map((t) => t.id)).toEqual(CZ_TESTS[k].tasks.map((t) => t.id));
  });
  it('úlohy odkazují na existující lekce a mají rozbor; id jsou jedinečná', () => {
    for (const t of Object.values(CZ_TESTS)) {
      expect(new Set(t.tasks.map((x) => x.id)).size).toBe(t.tasks.length);
      for (const x of t.tasks) { expect(CZ_LESSONS[x.les.slice(1)], `${t.key} ${x.id}`).toBeTruthy(); expect(x.les[0]).toBe('c'); expect(x.exp, `${t.key} ${x.id}`).toBeTruthy(); }
    }
  });
  it('správná odpověď dá plný počet bodů, nesprávná nula', () => {
    for (const t of Object.values(CZ_TESTS)) for (const x of t.tasks) {
      const good: Answers = { [x.id]: x.type === 'mc' ? String(x.c) : x.type === 'yn' ? String(x.a) : x.acc![0] };
      expect(gradeTask(x, good).got, `${t.key} ${x.id} správně`).toBe(x.pts);
      const wrong: Answers = { [x.id]: x.type === 'mc' ? String(((x.c ?? 0) + 1) % (x.o?.length ?? 2)) : x.type === 'yn' ? (x.a === 'A' ? 'N' : 'A') : 'xyz' };
      expect(gradeTask(x, wrong).got, `${t.key} ${x.id} špatně`).toBe(0);
    }
  });
  it('textové odpovědi: mezery a tečka nevadí, velikost písmen jen tam, kde se hlídá', () => {
    const a1 = CZ_TESTS.cj1.tasks.find((x) => x.id === 'A1')!;
    const a3 = { ...CZ_TESTS.cj3.tasks.find((x) => x.id === 'A3')!, id: 'X', cap: true, acc: ['Vysokých Tater'] };
    expect(gradeTask(a1, { A1: '  Byly. ' }).got).toBe(1);
    expect(gradeTask(a1, { A1: 'BYLY' }).got).toBe(1);
    expect(gradeTask(a3, { X: 'Vysokých  Tater' }).got).toBe(1);
    expect(gradeTask(a3, { X: 'vysokých Tater' }).got).toBe(0);
  });
});
