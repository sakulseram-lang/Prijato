'use client';
// Můj pokrok: testy z češtiny a souhrnné testy. Matematika i denní procvičování jsou v pk-html (z prototypu).
import Link from 'next/link';
import { TESTS } from '@/lib/content';
import { useProgress, type Progress, type TestResult } from '@/lib/client/progress';

const pc = (a: { got: number; max: number }) => Math.round((a.got / a.max) * 100);
const cl = (v: number) => (v >= 80 ? '#16A34A' : v >= 50 ? '#D97706' : '#DC2626');
const num = (n: number) => String(n).replace('.', ',');
const plural = (n: number, a: string, b: string, c: string) => (n === 1 ? a : n < 5 ? b : c);
const Empty = ({ icon, h, t, href, btn }: { icon: string; h: string; t: string; href: string; btn: string }) => <section className="card pkc pkempty"><span style={{ fontSize: 40 }}>{icon}</span><b style={{ fontSize: 20 }}>{h}</b><p className="muted" style={{ margin: 0, maxWidth: 520 }}>{t}</p><Link className="btn pri" href={href}>{btn}</Link></section>;
const Tiles = ({ items }: { items: [string, string][] }) => <div className="nstats">{items.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>;

type Row = { key: string; href: string; name: string; sub: string; at: number; p: number };
function List({ rows }: { rows: Row[] }) {
  return <div className="pastlist">{rows.map((r) => <Link key={r.key} className="pastrow" href={r.href}><span className="pastn"><b>{r.name}</b><span className="small muted">{r.sub}</span></span><span className="pastbar"><i style={{ width: `${Math.max(3, r.p)}%`, background: cl(r.p) }} /></span><b className="pasts" style={{ color: cl(r.p) }}>{r.p} %</b></Link>)}</div>;
}
const stats = (ps: number[]) => [String(ps.length), `${Math.round(ps.reduce((s, v) => s + v, 0) / ps.length)} %`, `${Math.max(...ps)} %`, `${ps[ps.length - 1]} %`] as const;

/** Testy z češtiny (výsledky modulových a souhrnných testů). */
export function CzTests() {
  const p = useProgress();
  const A = Object.entries(p.results).filter(([k]) => k.startsWith('cj')).flatMap(([k, l]) => l.map((r) => ({ ...r, key: k }))).sort((a, b) => a.at - b.at);
  if (!A.length) return <Empty icon="📖" h="Zatím žádný test z češtiny" t="Napiš test z češtiny nebo souhrnný test (matematika + čeština) a výsledky tu uvidíš. Body z češtiny ze souhrnných testů se započítají sem." href="/testy" btn="Na testy nanečisto" />;
  const ps = A.map(pc), [n, avg, best, last] = stats(ps);
  return (
    <section className="card pkc">
      <div className="anhead"><h2>Testy z češtiny</h2><span className="small muted">Včetně češtiny ze souhrnných testů.</span></div>
      <Tiles items={[[n, plural(A.length, 'test', 'testy', 'testů')], [avg, 'průměr'], [best, 'nejlepší'], [last, 'poslední']]} />
      <List rows={A.slice().reverse().map((a) => ({ key: a.key + a.at, href: `/vysledky/${a.key}`, name: TESTS[a.key]?.full ?? a.key, sub: new Date(a.at).toLocaleDateString('cs-CZ'), at: a.at, p: pc(a) }))} />
    </section>
  );
}

/** Souhrnné testy: jen výsledky souhrnných testů (matematika + čeština dohromady, zvlášť i celkem). */
export function CombinedStats() {
  const p = useProgress();
  const find = (key: string, at: number): TestResult | undefined => (p.results[key] ?? []).find((r) => r.at === at);
  const C = (p.combined ?? []).map((c) => ({ c, m: find(c.mathKey, c.mathAt), j: find(c.cjKey, c.cjAt) })).filter((x): x is { c: NonNullable<Progress['combined']>[number]; m: TestResult; j: TestResult } => !!x.m && !!x.j).sort((a, b) => a.c.at - b.c.at);
  if (!C.length) return <Empty icon="🧪" h="Zatím žádný souhrnný test" t="Souhrnný test zahrnuje matematiku i češtinu za sebou. Až ho napíšeš, uvidíš tu průměry a výsledky všech souhrnných testů." href="/souhrnny-test" btn="Spustit souhrnný test" />;
  const tot = C.map((x) => pc({ got: x.m.got + x.j.got, max: x.m.max + x.j.max })), [n, avg, best, last] = stats(tot);
  const avgOf = (f: (x: (typeof C)[number]) => number) => Math.round(C.reduce((s, x) => s + f(x), 0) / C.length);
  return (
    <section className="card pkc">
      <div className="anhead"><h2>Souhrnné testy</h2><span className="small muted">Jen testy, kde jsi psal matematiku a češtinu za sebou.</span></div>
      <Tiles items={[[n, plural(C.length, 'souhrnný test', 'souhrnné testy', 'souhrnných testů')], [avg, 'průměr celkem'], [best, 'nejlepší'], [last, 'poslední']]} />
      <div className="small muted">Průměr z matematiky: <b>{avgOf((x) => pc(x.m))} %</b> · průměr z češtiny: <b>{avgOf((x) => pc(x.j))} %</b></div>
      <div className="pastlist">{C.slice().reverse().map((x, k) => { const t = tot[C.length - 1 - k]; return (
        <Link key={x.c.at} className="pastrow" href={`/souhrnny-test/vysledek?at=${x.c.at}`}><span className="pastn"><b>Souhrnný test</b><span className="small muted">{new Date(x.c.at).toLocaleDateString('cs-CZ')} · matika {pc(x.m)} % · čeština {pc(x.j)} %</span></span><span className="pastbar"><i style={{ width: `${Math.max(3, t)}%`, background: cl(t) }} /></span><b className="pasts" style={{ color: cl(t) }}>{t} %</b></Link>); })}</div>
      <p className="small muted" style={{ margin: 0 }}>Body z těchto testů se počítají i do Matematiky a Češtiny zvlášť.</p>
    </section>
  );
}
