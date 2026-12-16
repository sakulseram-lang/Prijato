import { NextResponse } from 'next/server';
import { TESTS_FULL } from '@/lib/tests-server';
import { canTakeTest } from '@/lib/access';
import { rubricFor } from '@/lib/engine/rubric';

// Zadání a postupy úloh pro rozbor po odevzdání. Jen pro toho, kdo má na test nárok (vstupní test je zdarma).
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get('key') ?? '';
  const t = TESTS_FULL[key];
  if (!t) return NextResponse.json({ chyba: 'Test neexistuje.' }, { status: 404 });
  const access = await canTakeTest(key);
  if (!access.ok) return NextResponse.json({ chyba: 'Tenhle test je v balíčku.' }, { status: 403 });
  const tasks = t.tasks.map((x) => ({ id: x.id, q: x.q, m: x.m, img: x.img, exp: x.exp, rubric: x.type === 'self' ? rubricFor(x) : undefined }));
  return NextResponse.json({ tasks }, { headers: { 'Cache-Control': 'private, no-store' } });
}
