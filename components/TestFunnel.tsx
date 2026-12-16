'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { authConfigured, supabaseBrowser } from '@/lib/supabase/client';
import { useProgress } from '@/lib/client/progress';
import { GoalForm } from '@/components/GoalForm';
import { EmailRegister } from '@/components/EmailRegister';
import { LoginForm } from '@/components/LoginForm';
import { TestRunner } from '@/components/TestRunner';
import type { TestDef } from '@/lib/engine/grade';

const NAMES = ['Tvůj cíl', 'Účet', 'Start testu'];
const Steps = ({ on }: { on: number }) => (
  <ol className="fsteps">{NAMES.map((t, i) => <li key={t} className={i + 1 < on ? 'done' : i + 1 === on ? 'on' : ''}><span>{i + 1 < on ? '✓' : i + 1}</span>{t}</li>)}</ol>
);
const Crumb = ({ name }: { name: string }) => <div className="crumb"><Link href="/testy">← Testy nanečisto</Link><span aria-hidden="true">/</span><span>{name}</span></div>;

// Trychtýř před vstupním testem z matiky a testy z češtiny: 1 cíl (nepovinný) → 2 účet → 3 „Připrav se na test“.
export function TestFunnel({ test }: { test: TestDef }) {
  const cz = test.key.startsWith('cj'), first = test.key === 'vstup' || test.key === 'cjvstup'; // vstupní testy jsou zdarma
  const name = test.key === 'vstup' ? 'Vstupní test z matiky' : test.full;
  const what = test.key === 'vstup' ? 'vstupní test z matematiky' : test.key === 'cjvstup' ? 'vstupní test z češtiny' : cz ? 'test z češtiny' : 'test';
  const p = useProgress();
  const pRef = useRef(p); pRef.current = p;
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0); // 0 = zjišťujeme, jestli jsi přihlášený
  const [logged, setLogged] = useState(false);
  const [tab, setTab] = useState<'reg' | 'log'>('reg');

  useEffect(() => {
    const hasGoal = pRef.current.goal.schools.length > 0 || !!pRef.current.goal.points;
    if (!authConfigured()) { setLogged(true); setStep(hasGoal ? 3 : 1); return; } // bez Supabase účet nepožadujeme
    const sb = supabaseBrowser();
    sb.auth.getUser().then(async ({ data }) => {
      const ok = !!data.user; setLogged(ok);
      let has = hasGoal;
      if (ok && !has) { // pokrok ze serveru se může načítat ještě po nás, zeptáme se přímo, ať nevracíme na už vyplněný cíl
        const { data: row } = await sb.from('progress').select('data').eq('user_id', data.user!.id).maybeSingle();
        const g = (row?.data as { goal?: { schools?: string[]; points?: number | null } } | null)?.goal;
        has = !!g && ((g.schools?.length ?? 0) > 0 || !!g.points);
      }
      setStep(!has ? 1 : ok ? 3 : 2);
    });
  }, []);

  const afterGoal = () => setStep(logged ? 3 : 2);
  const afterAuth = () => { setLogged(true); setStep(3); };

  if (step === 0) return <><Crumb name={name} /><p className="muted" role="status">Chvilku…</p></>;
  if (step === 3) return <TestRunner test={test} top={<Steps on={3} />} />;
  if (step === 1) return <><Crumb name={name} /><Steps on={1} /><GoalForm funnel={{ onNext: afterGoal }} /></>;

  return (
    <>
      <Crumb name={name} /><Steps on={2} />
      <div className="authwhy">
        <span style={{ fontSize: 24 }}>🔐</span>
        <div>
          <b>Než spustíš {what}</b>
          <span>{first ? `${cz ? 'Vstupní test z češtiny' : 'Vstupní test z matematiky'} je zdarma. Stačí zadat e-mail (bez hesla a bez karty), ať ti uložíme výsledky a sestavíme plán na míru. Zabere to 10 vteřin.` : 'Zadej e-mail (bez hesla), ať ti uložíme výsledky a sestavíme plán na míru. Zabere to 10 vteřin.'}</span>
        </div>
      </div>
      {first && <div className="authwhy" style={{ background: 'var(--okT)' }}>
        <span style={{ fontSize: 24 }}>🎁</span>
        <div>
          <b>Navíc se ti hned odemkne 1. lekce zdarma z každého modulu</b>
          <span>Výklad, úlohy jako u Cermatu a mini-test s vysvětlením chyb. Bez platební karty.</span>
        </div>
      </div>}
      {tab === 'reg' ? <EmailRegister next={`/test/${test.key}`} onTab={setTab} onDone={afterAuth} /> : <LoginForm onTab={setTab} onDone={afterAuth} />}
      <div className="tbtns"><button type="button" className="linkbtn" onClick={() => setStep(1)}>← Zpět na výběr školy</button></div>
    </>
  );
}
