'use client';
import { useState } from 'react';
import { supabaseBrowser } from '@/lib/supabase/client';

/** Přihlášený zájemce: jedním kliknutím si zapne e-mail o spuštění prodeje (profiles.news_opt_in, vypnout jde v účtu). */
export function WaitButton({ done }: { done: boolean }) {
  const [st, setSt] = useState<'idle' | 'busy' | 'done' | 'err'>(done ? 'done' : 'idle');
  const join = async () => {
    setSt('busy');
    const sb = supabaseBrowser();
    const { data: { user } } = await sb.auth.getUser();
    const { error } = user ? await sb.from('profiles').update({ news_opt_in: true }).eq('id', user.id) : { error: true };
    setSt(error ? 'err' : 'done');
  };
  if (st === 'done') return <p className="fb ok" role="status" style={{ margin: 0 }}><b className="t">Hotovo, dáme vám vědět.</b>Napíšeme na e-mail, kterým jste přihlášení.</p>;
  return <>
    <button type="button" className="btn pri big" style={{ justifyContent: 'center' }} disabled={st === 'busy'} onClick={join}>{st === 'busy' ? 'Chvilku…' : 'Dejte mi vědět'}</button>
    {st === 'err' && <p className="fb bad" role="alert" style={{ margin: 0 }}>Nepovedlo se to uložit. Zkuste to za chvíli znovu.</p>}
  </>;
}
