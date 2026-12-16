import Link from 'next/link';

const BEN: [string, string, string][] = [
  ['📊', 'Vstupní test z matematiky', 's podrobným rozborem, časovou statistikou a plánem na míru'],
  ['📚', 'První lekci z každého modulu', 'výklad, úlohy jako u Cermatu a mini-test s vysvětlením chyb'],
  ['🎯', 'Cílovou školu', 'kolik bodů ti chybí do školy, kterou chceš'],
  ['👨‍👩‍👧', 'Účet pro rodiče', 'propojíte se a rodič vidí výsledky, chyby i čas'],
];

export function AuthShell({ tab, children, onTab }: { tab: 'reg' | 'log'; children: React.ReactNode; onTab?: (t: 'reg' | 'log') => void }) {
  return (
    <>
      <div className="authgrid">
        <section className="card authcard">
          <div className="pkseg" role="tablist" style={{ alignSelf: 'stretch', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            {onTab ? (<>
              <button type="button" role="tab" aria-selected={tab === 'reg'} className={tab === 'reg' ? 'on' : ''} onClick={() => onTab('reg')}>Vytvořit účet</button>
              <button type="button" role="tab" aria-selected={tab === 'log'} className={tab === 'log' ? 'on' : ''} onClick={() => onTab('log')}>Přihlásit se</button>
            </>) : (<>
              <Link href="/registrace" role="tab" className={tab === 'reg' ? 'on' : ''} style={{ textAlign: 'center' }}>Vytvořit účet</Link>
              <Link href="/prihlaseni" role="tab" className={tab === 'log' ? 'on' : ''} style={{ textAlign: 'center' }}>Přihlásit se</Link>
            </>)}
          </div>
          <h1 style={{ margin: 0, fontSize: 'clamp(26px,3.6vw,34px)' }}>{tab === 'reg' ? 'Začni zdarma' : 'Vítej zpátky'}</h1>
          {children}
        </section>
        <section className="authside">
          <p className="eyebrow" style={{ margin: 0, color: '#C9BEFF' }}>S účtem zdarma získáš</p>
          <h2 style={{ margin: 0, fontSize: 'clamp(24px,3vw,32px)', color: '#fff' }}>Zjisti, kde jsi, a začni hned</h2>
          <ul className="authben">
            {BEN.map(([i, b, t]) => <li key={b}><span>{i}</span><div><b>{b}</b><span>{t}</span></div></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
