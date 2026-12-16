// Testy nanečisto z češtiny 8–30: složené z bloků hotových testů (vstupní, 1–7).
// Blok = výchozí text se svými úlohami, nebo samostatná úloha. Každý nový test vezme stavbu jednoho
// hotového testu a jeho bloky vymění za bloky jiných testů se stejnou stavbou (stejné typy úloh a body).
import type { TestDef, TestTask } from '@/lib/engine/grade';

const num = (id: string) => Number(id.match(/^\d+/)![0]);
const textKey = (q: string) => q.match(/<blockquote[^>]*>([\s\S]{0,200})/)?.[1] ?? null;

type Block = { src: string; nums: number[]; tasks: TestTask[]; sig: string };

/** Rozdělí test na bloky: po sobě jdoucí úlohy se stejným výchozím textem patří k sobě. */
function blocks(t: TestDef): Block[] {
  const byNum = new Map<number, TestTask[]>();
  for (const x of t.tasks) byNum.set(num(x.id), [...(byNum.get(num(x.id)) ?? []), x]);
  const out: Block[] = [];
  let prev: string | null = null;
  for (const [n, tasks] of byNum) {
    const key = textKey(tasks[0].q);
    const last = out[out.length - 1];
    if (key && last && key === prev) { last.nums.push(n); last.tasks.push(...tasks); } else out.push({ src: t.key, nums: [n], tasks: [...tasks], sig: '' });
    prev = key;
  }
  for (const b of out) b.sig = b.nums.map((n) => b.tasks.filter((x) => num(x.id) === n).map((x) => `${x.type}${x.multi ? 'm' : ''}${x.ord ? 'o' : ''}:${x.pts}`).join(',')).join('|');
  return out;
}

/** Přečísluje úlohy bloku (id, skupiny, čísla v zadání a nadpisu výchozího textu). */
function renumber(b: Block, to: number[]): TestTask[] {
  const map = new Map(b.nums.map((n, k) => [n, to[k]]));
  const m = (n: string) => String(map.get(Number(n)) ?? n);
  const id = (s: string) => s.replace(/^\d+/, m);
  const text = (s = '') => s
    .replace(/(<b>|\(|–)(\d+)(?=\.\d)/g, (_, p, n) => p + m(n))
    .replace(/(úloh(?:ám|ách|y)?|úloze) (\d+)–(\d+)/g, (_, w) => `${w} ${to[0]}–${to[to.length - 1]}`)
    .replace(/(úloze) (\d+)(?![–\d])/g, (_, w, n) => `${w} ${m(n)}`);
  return b.tasks.map((x) => ({ ...x, id: id(x.id), q: text(x.q), exp: text(x.exp), ...(x.grp ? { grp: x.grp.replace(/^g(\d+)/, (_, n) => `g${m(n)}`) } : {}) }));
}

/** Jednoduchý deterministický generátor náhody (stejné testy při každém sestavení). */
const rng = (seed: number) => () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };

export function remix(sources: TestDef[], from: number, to: number): TestDef[] {
  const all = sources.map(blocks);
  const pool = all.flat();
  const out: TestDef[] = [];
  for (let k = from; k <= to; k++) {
    const r = rng(k * 7919);
    const tplIdx = (k - from) % sources.length, tpl = all[tplIdx];
    const used = new Set<Block>();
    const tasks = tpl.flatMap((b) => {
      const cand = pool.filter((c) => c.sig === b.sig && !used.has(c) && c.src !== sources[tplIdx].key);
      const pick = cand.length ? cand[Math.floor(r() * cand.length)] : b;
      used.add(pick);
      return renumber(pick, b.nums);
    });
    const sum = Math.round(tasks.reduce((a, t) => a + t.pts, 0) * 100) / 100;
    if (sum !== 50 || new Set(tasks.map((t) => t.id)).size !== tasks.length) throw new Error(`cjn${k}: špatně složený test`);
    out.push({ key: `cjn${k}`, num: String(k), name: `Test nanečisto z češtiny ${k}`, full: `Test nanečisto z češtiny ${k}`, col: '#DC2626', min: 60, note: 'Mix úloh z předchozích testů, jiná kombinace.', fixed: true, tasks });
  }
  return out;
}
