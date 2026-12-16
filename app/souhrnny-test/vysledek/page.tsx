'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CombinedResult } from '@/components/CombinedTest';

function Inner() { const at = Number(useSearchParams().get('at')) || undefined; return <CombinedResult at={at} />; }
export default function Page() { return <Suspense fallback={<p className="muted">Načítám…</p>}><Inner /></Suspense>; }
