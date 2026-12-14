import Link from 'next/link';
import market from '@/content/data/marketing.json';
import { Tick, H, PkgCard, type Pkg } from '@/components/ui';
import { Countdown, BandDays } from '@/components/Countdown';

const M = market as unknown as { PAINS: string[][]; TRAPS: string[][]; FAQ: string[][]; FACTS: string[][]; PKGS: Pkg[]; STEPS4: string[][] };

export default function Home() {
  return (
    <div className="home">
      <section className="h-top">
        <span className="badge"><Tick size={18} />Přijímačky na střední 2027 · matika a čeština</span>
        <h1>Cermat tě <span>nezaskočí.</span></h1>
        <p className="lead muted">Všechno na přijímačky z matiky i češtiny na jednom místě: <b style={{ color: 'var(--ink)' }}>přehledná teorie</b> krok za krokem, <b style={{ color: 'var(--ink)' }}>testy nanečisto</b> podle stavby Cermatu a denní procvičování, které hlídá, co dítěti nejde.</p>
        <Countdown />
        <div className="ctas" style={{ justifyContent: 'center' }}>
          <Link className="btn pri big" href="/prehled">Začít zdarma →</Link>
          <a className="btn big" href="#rodice">Pro rodiče</a>
        </div>
        <p className="note">Bez platební karty · první lekce z každého modulu taky zdarma · garance vrácení peněz</p>
        <div className="facts f5">{M.FACTS.map(([n, t], i) => <div key={i} className="card fact"><b>{n}</b><span>{t}</span></div>)}</div>
      </section>

      <section className="h-sec">
        <h2>Znáte to?</h2>
        <div className="pains">{M.PAINS.map(([ic, p, h, sol], i) => (
          <div key={i} className="card pain"><div className="p"><span className="pic" aria-hidden="true">{ic}</span><span>{p}</span></div>
            <div className="s"><Tick size={24} /><span><b className="sh">{h}</b><H as="span" html={sol} /></span></div></div>
        ))}</div>
        <p className="pcta">Nevíte, kde začít? <Link href="/prehled">Podívejte se na první lekci →</Link></p>
      </section>

      <section className="h-sec">
        <h2>Tady ostatní ztrácejí body</h2>
        <p className="sub">Chytáky, které se u přijímaček opakují. U nás je dítě pozná dřív, než ho nachytají.</p>
        <div className="traps">{M.TRAPS.map(([ex, t], i) => <div key={i} className="card trapc"><H className="ex" html={ex} /><p className="muted" style={{ margin: 0 }}>{t}</p></div>)}</div>
      </section>

      <section className="h-sec" id="rodice">
        <h2>Jak to funguje</h2>
        <div className="steps4">{M.STEPS4.map(([c, h, t], i) => (
          <div key={i} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="mnum" style={{ background: c }}>{i + 1}</span><b style={{ fontSize: 18 }}>{h}</b><span className="muted">{t}</span></div>
        ))}</div>
      </section>

      <section className="h-sec" id="cenik">
        <h2>Kolik to stojí</h2>
        <p className="sub">Čtyři balíčky, jednorázově do přijímaček. Začněte zdarma, a když nebudete spokojení, vrátíme peníze.</p>
        <div className="pkgs">{M.PKGS.map((p) => <PkgCard key={p.id} p={p} compact href={p.id === 'free' ? '/prehled' : '/cenik'} />)}</div>
        <Link className="btn big" style={{ alignSelf: 'center' }} href="/cenik">Porovnat balíčky →</Link>
      </section>

      <section className="h-sec">
        <h2>Časté otázky</h2>
        <div className="faq">{M.FAQ.map(([q, a], k) => <details key={k} open={k === 0}><summary>{q}</summary><H as="p" html={a} /></details>)}</div>
      </section>

      <section className="band">
        <h2>Ať v květnu čteš: <span>přijato.</span></h2>
        <p><BandDays />Začni dnes první lekcí. Hned uvidíš, jak se učíš krok za krokem.</p>
        <Link className="btn pri big" href="/prehled">Začít zdarma →</Link>
        <p className="note">Bez platební karty · garance vrácení peněz</p>
      </section>
    </div>
  );
}
