import { NextResponse } from 'next/server';
import { TESTS_FULL } from '@/lib/tests-server';
import { canTakeTest } from '@/lib/access';
import { gradeAll, type Answers } from '@/lib/engine/grade';

// Hodnocení testu na serveru: správné odpovědi se do prohlížeče nikdy neposílají před odevzdáním.
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: { key?: unknown; answers?: unknown; sec?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ chyba: 'Neplatný požadavek.' }, { status: 400 }); }
  const t = typeof body.key === 'string' ? TESTS_FULL[body.key] : undefined;
  if (!t) return NextResponse.json({ chyba: 'Test neexistuje.' }, { status: 404 });
  const access = await canTakeTest(t.key);
  if (!access.ok) return NextResponse.json({ chyba: 'Tenhle test je v balíčku.' }, { status: 403 });

  // Odpovědi jsou jen krátké texty podle id úloh; cokoli jiného se zahodí.
  const a: Answers = {}, sec: Record<string, number> = {};
  const raw = (body.answers && typeof body.answers === 'object' ? body.answers : {}) as Record<string, unknown>;
  for (const [k, v] of Object.entries(raw)) if (typeof v === 'string' && k.length <= 20) a[k] = v.slice(0, 200);
  const rawSec = (body.sec && typeof body.sec === 'object' ? body.sec : {}) as Record<string, unknown>;
  for (const [k, v] of Object.entries(rawSec)) if (typeof v === 'number' && isFinite(v)) sec[k] = Math.max(0, Math.min(t.min * 60, Math.floor(v)));

  const graded = gradeAll(t.tasks, a);
  const rows = t.tasks.map((q, k) => { const g = graded[k]; return { id: q.id, topic: q.topic, les: q.les, max: q.pts, got: g.got, shown: g.shown, correct: g.correct, sec: sec[q.id] ?? 0, ans: g.ans }; });
  return NextResponse.json({ rows, got: rows.reduce((s, r) => s + r.got, 0), max: rows.reduce((s, r) => s + r.max, 0) }, { headers: { 'Cache-Control': 'private, no-store' } });
}
