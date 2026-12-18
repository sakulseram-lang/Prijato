'use client';
// Úvodní stránka pro rodiče (vykání). Obrázky v /img/app jsou skutečné obrazovky aplikace na telefonu.
import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { NAN, CZ_NAN } from '@/lib/nextTests';
import { PRICE, kc } from '@/lib/prices';
import { useDaysToJpz, dniText } from '@/components/Countdown';
import skoly from '@/content/generated/domu-skoly.json';
import './landing.css';

type Kraj = { key: string; name: string; rows: { typ: string; pozn: string; od: number; do: number; prumer: number; top: string; topBody: number; oboru: number }[] };
const KRAJE = skoly as Kraj[];
const START = '/test/vstup';
const START_TXT = 'Vyzkoušet vstupní test zdarma';
// Celé testy nanečisto s rozborem (bez vstupních): počítá se z obsahu, ať text sedí i po přidání dalších.
const NAN_MA = NAN.length, NAN_CZ = CZ_NAN.length, NAN_DESITKY = Math.floor((NAN_MA + NAN_CZ - 1) / 10) * 10;
const NAN_TXT = `přes ${NAN_DESITKY} testů nanečisto s\u00a0rozborem`;

/* Tlačítko na vstupní test: nejdřív se vybírá matika, nebo čeština (bez JS vede rovnou na matiku). */
const PickCtx = createContext<() => void>(() => {});
function StartLink({ className, tabIndex, children = START_TXT }: { className: string; tabIndex?: number; children?: React.ReactNode }) {
  const open = useContext(PickCtx);
  return <a className={className} href={START} tabIndex={tabIndex} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); open(); }}>{children}</a>;
}
function Pick({ dlg }: { dlg: React.RefObject<HTMLDialogElement | null> }) {
  const close = () => dlg.current?.close();
  return (
    <dialog ref={dlg} className="lp-pick" aria-labelledby="lp-pick-h" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="lp-pick-in">
        <div className="lp-pick-head"><h2 id="lp-pick-h">Z&nbsp;čeho začnete?</h2><button type="button" className="lp-pick-x" onClick={close} aria-label="Zavřít">Zavřít</button></div>
        <p>Vstupní test je zdarma z&nbsp;obou předmětů. Druhý můžete napsat kdykoli potom.</p>
        <div className="lp-pick-opts">
          <Link href="/test/vstup" onClick={close}><b>Matematika</b><span>16 úloh, 70 minut</span></Link>
          <Link href="/test/cjvstup" onClick={close}><b>Čeština</b><span>30 úloh, 60 minut</span></Link>
        </div>
      </div>
    </dialog>
  );
}
const CENA = kc(PRICE.komplet); // matika i čeština, jednou do přijímaček
const KURZ = '17\u00a0000'; // komplexní kurz na přijímačky jinde

/** Zapne animace jen tam, kde je chce prohlížeč i člověk (bez JS a s omezeným pohybem je vše vidět hned). */
function useMotionOk() {
  const [ok, setOk] = useState(false);
  useEffect(() => { setOk(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  return ok;
}
/** true, jakmile se prvek poprvé objeví na obrazovce. */
function useSeen<T extends Element>(margin = '0px 0px -20% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen] as const;
}

/* ---------- 1. Úvod: opravený test červenou propiskou ---------- */
const Strike = ({ flat }: { flat?: boolean }) => (
  <svg className="lp-strike" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path d={flat ? 'M1 25 C 30 23, 68 22, 99 19' : 'M4 33 C 30 24, 66 14, 97 5'} /></svg>
);
/** Červené podtržení propiskou pod slovem v nadpisu. */
function Underline() {
  return (
    <svg className="lp-under-l" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 15 C 60 7, 130 6, 200 10 S 280 15, 296 9" />
      <path d="M30 20 C 100 14, 180 13, 270 17" />
    </svg>
  );
}

function Paper() {
  return (
    <div className="lp-paper" role="img" aria-label="Ukázka opraveného testu: tři chytáky, u každého špatná odpověď přeškrtnutá červeně a vedle ní správná.">
      <div className="lp-paper-head">
        <span className="lp-serif lp-paper-title">Tři chytáky,<br />tři ztracené body</span>
        <span className="lp-hand lp-stamp">0 b.</span>
      </div>
      {[
        { q: <>Vypočítejte: &nbsp;−3² =</>, bad: '9', ok: '−9', why: 'nejdřív mocnina, pak minus' },
        { q: <>Bunda zdražila o&nbsp;20 %, pak o&nbsp;20 % zlevnila. Stojí stejně jako předtím?</>, bad: 'ano', ok: 'ne', why: 'je o 4 % levnější' },
        { q: <>Doplňte: &nbsp;Ledoborce plul_ k&nbsp;pólu.</>, bad: 'pluli', ok: 'pluly', why: 'ledoborec je neživotný' },
      ].map((r, i) => (
        <div className="lp-item" key={i} style={{ '--i': i } as React.CSSProperties}>
          <span className="lp-serif lp-item-n">{i + 1}</span>
          <span className="lp-serif lp-item-q">{r.q}</span>
          <span />
          <span className="lp-item-a">
            <span className="lp-hand lp-bad">{r.bad}<Strike /></span>
            <span className="lp-hand lp-fix">{r.ok}</span>
            <span className="lp-hand lp-why">{r.why}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* ---------- 2. Rozbor testu po úlohách ---------- */
// [získané, ztracené] body v úlohách 1–16 ukázkového testu z matiky (dohromady 27 + 23 = 50).
const ROZBOR: [number, number][] = [[0, 1], [3, 1], [3, 1], [3, 1], [3, 0], [1, 3], [3, 0], [0, 2], [2, 0], [0, 3], [1, 3], [0, 2], [2, 0], [1, 1], [3, 3], [2, 2]];
const HOT = [6, 10, 11, 15];
const HOT_TXT: Record<number, string> = { 6: 'slovní úloha', 10: 'konstrukce', 11: 'čtení z grafu', 15: 'procenta' };
function Rozbor({ motion }: { motion: boolean }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div className="lp-rozbor">
      <div ref={ref} className={`lp-cols${motion ? ' lp-anim' : ''}${seen ? ' is-in' : ''}`} role="img" aria-label="Sloupce pro úlohy 1 až 16. Tmavá část jsou získané body, červená ztracené. Nejvíc chybí v úlohách 6, 10, 11 a 15.">
        {ROZBOR.map(([g, l], i) => (
          <div key={i} className={`lp-col${HOT.includes(i + 1) ? ' hot' : ''}`} style={{ '--i': i } as React.CSSProperties}>
            <div className="lp-bar">
              {l > 0 && <i className="lost" style={{ height: `calc(${l} * var(--pt))` }} />}
              {g > 0 && <i className="got" style={{ height: `calc(${g} * var(--pt))` }} />}
            </div>
            <span>{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="lp-hot">
        {HOT.map((n) => <div key={n}><span>Úloha {n}</span><b>{HOT_TXT[n]}</b><em>3 body ztracené</em></div>)}
      </div>
      <p className="lp-note">Ukázkový rozbor testu z matiky. Tmavá = získané body, červená = ztracené.</p>
    </div>
  );
}

/* ---------- 3. Prohlídka aplikace (skutečné obrazovky) ---------- */
const STOPS = [
  { id: 'lekce', tab: 'Lekce', img: '/img/app/lekce.jpg', alt: 'Lekce 1.1 Zlomky na telefonu: obrázek pizzy rozdělené na osminy a výklad čitatele a jmenovatele.',
    h: 'Lekce, které vysvětlí i to, co ve škole nestihli', p: 'Výklad v obrázcích a krok za krokem. Ke každému kroku je vyřešený příklad jako z přijímaček a upozornění na chytáky. Jedna lekce zabere asi 10 minut.',
    free: 'První lekce z každého modulu je zdarma.', href: '/prehled', cta: 'Vybrat lekci zdarma' },
  { id: 'chyba', tab: 'Chyby', img: '/img/app/chyba.jpg', alt: 'Mini-test na telefonu: špatná odpověď a pod ní vysvětlení ve třech krocích, jak zlomky sečíst správně.',
    h: 'Ke každé chybě vysvětlení krok za krokem', p: 'Na konci lekce je mini-test. Když dítě odpoví špatně, hned vidí, kde se spletlo a jak to spočítat správně. Čísla se pokaždé vygenerují nová, takže se výsledky nedají naučit nazpaměť.',
    free: 'Mini-testy k lekcím zdarma jsou zdarma taky.', href: '/mini/1.1', cta: 'Zkusit mini-test' },
  { id: 'test', tab: 'Vstupní test', img: '/img/app/test.jpg', alt: 'Test nanečisto z matiky na telefonu: běžící časomíra, první úloha a přehled všech úloh testu.',
    h: 'Vstupní test jako u přijímaček', p: `Z matiky 16 úloh na 70 minut, z češtiny 30 úloh na 60 minut. Stejné bodování jako u Cermatu a časomíra jako u ostrého testu. Hned po odevzdání uvidíte body a rozbor každé úlohy. Pak na něj navazuje ${NAN_TXT}: ${NAN_MA} z matiky a ${NAN_CZ} z češtiny.`,
    free: 'Oba vstupní testy jsou zdarma, stačí e-mail.', href: START, cta: START_TXT },
  { id: 'denni', tab: 'Procvičování', img: '/img/app/denni.jpg', alt: 'Denní procvičování na telefonu: příklad z algebraických výrazů a dnešní dávka osmi příkladů s úrovní obtížnosti.',
    h: 'Každý den 8 příkladů z matiky a 8 z češtiny', p: 'Co dítěti nejde, se vrací častěji. Obtížnost roste od lehkých příkladů po těžké, jaké bývají u přijímaček. Celé to zabere kolem 15 minut denně.',
    free: 'Zdarma vyzkoušíte 8 příkladů z matiky a 8 z češtiny.', href: '/procvicovani', cta: 'Vybrat předmět a vyzkoušet' },
  { id: 'pokrok', tab: 'Statistiky', img: '/img/app/pokrok.jpg', alt: 'Můj pokrok na telefonu: počet testů, poslední a nejlepší výsledek, zlepšení o 14,7 bodu a graf bodového vývoje.',
    h: 'Statistiky, ze kterých poznáte, jestli to stačí', p: 'Body z každého testu, témata, ve kterých se zlepšuje, úlohy, kde ztrácí čas, a kolik bodů chybí na vybranou školu. Totéž vidíte ve svém účtu rodiče.',
    free: 'Ukázku si prohlédnete i bez účtu.', href: '/pokrok', cta: 'Prohlédnout ukázku statistik' },
];
const Phone = ({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) => (
  <div className="lp-phone"><img src={src} alt={alt} width={780} height={1560} loading={eager ? 'eager' : 'lazy'} decoding="async" /></div>
);

function Tour() {
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Aktivní záložka zůstane vidět i v úzkém pásu záložek (posouvá se jen pás, ne stránka).
    const t = tabs.current, btn = t?.children[active] as HTMLElement | undefined;
    if (t && btn && t.scrollWidth > t.clientWidth) t.scrollTo({ left: btn.offsetLeft - t.offsetLeft - 20, behavior: 'smooth' });
  }, [active]);
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>('.lp-stop')];
    // Na počítači se obrazovky střídají při posunu dolů, na telefonu při posunu do strany.
    const mq = window.matchMedia('(min-width: 900px)');
    let io: IntersectionObserver | null = null;
    const setup = () => {
      io?.disconnect();
      io = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
      }, mq.matches ? { rootMargin: '-48% 0px -48% 0px' } : { root: el, threshold: 0.6 });
      items.forEach((i) => io!.observe(i));
    };
    setup();
    mq.addEventListener('change', setup);
    return () => { io?.disconnect(); mq.removeEventListener('change', setup); };
  }, []);
  const go = (i: number) => {
    const el = rail.current?.querySelectorAll<HTMLElement>('.lp-stop')[i];
    if (!el || !rail.current) return;
    const smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (window.matchMedia('(min-width: 900px)').matches) el.scrollIntoView({ behavior: smooth, block: 'center' });
    else rail.current.scrollTo({ left: el.offsetLeft - rail.current.offsetLeft, behavior: smooth });
  };
  return (
    <div className="lp-tour">
      <div className="lp-tabs" ref={tabs} role="tablist" aria-label="Části aplikace">
        {STOPS.map((s, i) => <button key={s.id} type="button" role="tab" aria-selected={active === i} className={active === i ? 'on' : undefined} onClick={() => go(i)}>{s.tab}</button>)}
      </div>
      <div className="lp-tour-grid">
        <div className="lp-stops" ref={rail}>
          {STOPS.map((s, i) => (
            <article key={s.id} className={`lp-stop${active === i ? ' on' : ''}`} id={`ukazka-${s.id}`}>
              <div className="lp-stop-phone"><Phone src={s.img} alt={s.alt} eager={i === 0} /></div>
              <div className="lp-stop-tx">
                <span className="lp-stop-n">{i + 1}/{STOPS.length}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
                <p className="lp-free"><Check />{s.free}</p>
                {s.href === START ? <StartLink className="lp-link" /> : <Link className="lp-link" href={s.href}>{s.cta}</Link>}
              </div>
            </article>
          ))}
        </div>
        <div className="lp-sticky" aria-hidden="true">
          <div className="lp-phone lp-phone-stack">
            {STOPS.map((s, i) => <img key={s.id} src={s.img} alt="" width={780} height={1560} loading="lazy" decoding="async" className={active === i ? 'on' : i < active ? 'past' : undefined} />)}
          </div>
        </div>
      </div>
      <div className="lp-dots" aria-hidden="true">{STOPS.map((s, i) => <i key={s.id} className={active === i ? 'on' : undefined} />)}</div>
    </div>
  );
}
const Check = () => (
  <svg width="20" height="20" viewBox="0 0 26 22" aria-hidden="true"><path d="M3 12l7 7L23 3" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* ---------- 4. Body na školy podle kraje ---------- */
function Skoly() {
  const [k, setK] = useState(0);
  const kraj = KRAJE[k];
  return (
    <div className="lp-skoly">
      <label className="lp-select"><span>Kraj</span>
        <select value={k} onChange={(e) => setK(+e.target.value)}>{KRAJE.map((x, i) => <option key={x.key} value={i}>{x.name}</option>)}</select>
      </label>
      <div className="lp-scale" aria-hidden="true"><span>0</span><span>50</span><span>100 bodů</span></div>
      <ul className="lp-srows">
        {kraj.rows.map((r) => (
          <li key={r.typ}>
            <div className="lp-srow-h"><b>{r.typ}</b><span className="lp-srow-n">{r.prumer}</span></div>
            <div className="lp-track" role="img" aria-label={`${r.typ}: průměr přijatých ${r.prumer} bodů, podle školy od ${r.od} do ${r.do}.`}>
              <i className="rng" style={{ left: `${r.od}%`, width: `${r.do - r.od}%` }} />
              <i className="avg" style={{ left: `${r.prumer}%` }} />
            </div>
            <span className="lp-srow-top">Nejvíc: {r.top}, {r.topBody} bodů</span>
          </li>
        ))}
      </ul>
      <p className="lp-note">Tečka = průměr přijatých, pruh = rozpětí od méně po hodně žádané školy. Body z matiky a češtiny dohromady. Zdroj: Cermat, 1. kolo 2026, denní studium po 9. třídě. Školy mívají i vlastní kritéria.</p>
    </div>
  );
}

/* ---------- Cena: kurz přeškrtnutý propiskou ---------- */
function Deal() {
  const [ref, seen] = useSeen<HTMLDivElement>('0px 0px -25% 0px');
  const motion = useMotionOk();
  return (
    <div ref={ref} className={`lp-deal${motion ? ' lp-anim' : ''}${seen ? ' is-in' : ''}`}>
      <div className="lp-deal-row">
        <span>Komplexní kurz na přijímačky</span>
        <span className="lp-deal-old" aria-label={`až ${KURZ} Kč, přeškrtnuto`}>až {KURZ} Kč<Strike flat /></span>
      </div>
      <div className="lp-deal-row lp-deal-us">
        <span>Přijato: matika i&nbsp;čeština do přijímaček</span>
        <span className="lp-hand lp-deal-new">{CENA} Kč</span>
      </div>
      <ul>
        <li><Check />Nikam nedojíždíte, dítě se učí doma, kdy se mu to hodí</li>
        <li><Check />Nic nedoplácíte, ani za další testy nanečisto</li>
        <li><Check />Platíte jednou, žádné předplatné</li>
      </ul>
      <p className="lp-deal-one">{PRICE.ma === PRICE.cz ? <>Jen matika nebo jen čeština: {kc(PRICE.ma)}&nbsp;Kč.</> : <>Jen matika: {kc(PRICE.ma)}&nbsp;Kč, jen čeština: {kc(PRICE.cz)}&nbsp;Kč.</>}</p>
    </div>
  );
}

/* ---------- 5. Účet rodiče ---------- */
const DNY: [string, boolean][] = [['Po', true], ['Út', true], ['St', false], ['Čt', true], ['Pá', true], ['So', false], ['Ne', true]];
function Rodic() {
  return (
    <div className="lp-parent" role="group" aria-label="Ukázka účtu rodiče">
      <div className="lp-week">
        {DNY.map(([d, ok]) => <div key={d}><span>{d}</span>{ok ? <svg role="img" aria-label="učil se" width="26" height="22" viewBox="0 0 26 22"><path d="M3 12l7 7L23 3" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> : <i role="img" aria-label="neučil se" />}</div>)}
      </div>
      <dl>
        <div><dt>Tento týden se učil</dt><dd>5 dní ze 7</dd></div>
        <div><dt>Nejvíc bodů ztrácí</dt><dd className="bad">krácení zlomků</dd></div>
        <div><dt>Nejvíc času mu bere</dt><dd>úloha 16, o 4 minuty déle</dd></div>
        <div><dt>Na gymnázium chybí</dt><dd className="bad">6 bodů</dd></div>
      </dl>
      <span className="lp-note">Ukázka účtu rodiče</span>
    </div>
  );
}

/* ---------- 6. Časté otázky ---------- */
const FAQ: [string, string][] = [
  ['Co přesně je zdarma?', 'Vstupní test z matiky i z češtiny s celým rozborem, první lekce z každého modulu i s mini-testem, 8 příkladů denního procvičování z každého předmětu a ukázka statistik. Stačí e-mail, platební kartu nechceme.'],
  ['Kolik času příprava denně zabere?', 'Kolem 15 minut. Jedna lekce trvá zhruba 10 minut, k tomu denní procvičování. Test nanečisto si dítě napíše, kdy se to hodí.'],
  ['Co když dítě něčemu nerozumí?', 'U každé chyby uvidí vysvětlení krok za krokem. Když to nestačí, projde si lekci znovu nebo si zopakuje kartičky k ní.'],
  ['Na jakou školu má moje dítě?', 'Dítě si zadá až 3 školy, kam se hlásí. Ke všem školám v Česku máme body z přijímaček 2026. Po každém testu nanečisto uvidíte, na kterou by teď dosáhlo a kolik bodů mu do které chybí.'],
  ['Máme začít teď, nebo až po pololetí?', 'Teď. Čím dřív se ukáže, co nejde, tím víckrát se to do dubna stihne zopakovat.'],
  ['Co když nám Přijato nesedne?', 'Vrátíme vám peníze. Stačí napsat do lhůty uvedené v ceníku a pošleme celou částku zpět.'],
  ['Je to od Cermatu?', 'Ne, Přijato s Cermatem (CZVV) nijak spojené není. Úlohy jsou vlastní, jen mají stejnou stavbu, body a čas jako skutečný test.'],
];

/* ---------- Stránka ---------- */
export function Landing() {
  const days = useDaysToJpz();
  const motion = useMotionOk();
  const hero = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLElement>(null);
  const [bar, setBar] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const openPick = () => dlg.current?.showModal();
  useEffect(() => {
    // Na telefonu se po odscrollování z úvodu objeví dole tlačítko na vstupní test. U závěrečné výzvy zmizí.
    const vis = { hero: true, end: false };
    const io = new IntersectionObserver((es) => {
      for (const e of es) vis[e.target === hero.current ? 'hero' : 'end'] = e.isIntersecting;
      setBar(!vis.hero && !vis.end);
    });
    if (hero.current) io.observe(hero.current);
    if (end.current) io.observe(end.current);
    return () => io.disconnect();
  }, []);

  return (
    <PickCtx.Provider value={openPick}>
    <div className="lp">
      {/* Písmo pro „papír s testem“: patkové jako tištěný test, ručně psané jako červená propiska. */}
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=STIX+Two+Text:wght@400;700&display=swap" />

      <section className="lp-hero">
        <div className="lp-hero-tx">
          <p className="lp-chip"><i aria-hidden="true" />{days ? <>Přijímačky za <b>{days}&nbsp;{dniText(days)}</b></> : <>Jednotné přijímačky <b>12.&nbsp;4.&nbsp;2027</b></>}</p>
          <h1>Cermat vaše dítě <span className="lp-under">nezaskočí.<Underline /></span></h1>
          <p className="lp-lead">Online příprava na přijímačky z&nbsp;matiky a&nbsp;češtiny. Vstupní test ukáže, kde vaše dítě ztrácí body. Denní procvičování pak vrací hlavně to, co mu nejde.</p>
          <div className="lp-cta-box" ref={hero}>
            <StartLink className="lp-btn lp-btn-glow" />
            <span className="lp-sell">Zdarma, stačí e-mail. Platební kartu nechceme.</span>
            <Link className="lp-link lp-link-w" href="/prehled">Nebo si nejdřív projděte lekci zdarma</Link>
          </div>
        </div>
        <div className="lp-hero-vis"><div className="lp-float"><Paper /></div></div>
        <ul className="lp-proof">
          <li><b>{CENA}&nbsp;Kč</b><span>celá příprava, kurz jinde <s>až {KURZ}&nbsp;Kč</s></span></li>
          <li><b>{NAN_DESITKY}+</b><span>testů nanečisto s&nbsp;rozborem</span></li>
          <li><b>15&nbsp;min</b><span>denně stačí</span></li>
        </ul>
      </section>

      <section className="lp-sec">
        <div className="lp-in">
          <div className="lp-head">
            <h2>27 bodů z&nbsp;50. A&nbsp;víte, kde zůstalo zbylých 23?</h2>
            <p>Hned po vstupním testu uvidíte rozbor po úlohách: kde dítě body získalo, kde je ztratilo a&nbsp;kolik času mu která úloha vzala. V&nbsp;tomhle ukázkovém testu leží polovina ztracených bodů ve čtyřech úlohách. Právě ty pak denní procvičování vrací nejčastěji.</p>
          </div>
          <Rozbor motion={motion} />
        </div>
      </section>

      <section className="lp-sec lp-sec-tour" id="zdarma">
        <div className="lp-in">
          <div className="lp-head">
            <h2>Podívejte se dovnitř</h2>
            <p>Skutečné obrazovky z&nbsp;aplikace, tak jak je vidí vaše dítě v&nbsp;telefonu. Všechno, co tu je označené jako zdarma, si můžete vyzkoušet hned.</p>
          </div>
          <Tour />
        </div>
      </section>

      <section className="lp-sec lp-sec-lav">
        <div className="lp-in lp-split">
          <div className="lp-head">
            <h2>Kolik bodů stačilo loni na přijetí</h2>
            <p>Průměr přijatých podle typu školy. Vyberte svůj kraj. Až si dítě zadá konkrétní školu, uvidíte po každém testu nanečisto, kolik bodů k&nbsp;ní ještě chybí.</p>
            <Link className="lp-btn2" href="/cil">Najít naši školu</Link>
          </div>
          <Skoly />
        </div>
      </section>

      <section className="lp-sec">
        <div className="lp-in lp-split">
          <div className="lp-head">
            <h2>Zkoušet ho nemusíte. Stačí se podívat.</h2>
            <p>Jako rodič máte vlastní účet propojený s&nbsp;dítětem jedním kódem. Vidíte, jestli se učilo, co mu nejde, kde ztrácí čas a&nbsp;kolik bodů chybí. Jen úlohy za něj nevyřešíte.</p>
            <Link className="lp-link" href="/rodic">Jak funguje účet rodiče</Link>
          </div>
          <Rodic />
        </div>
      </section>

      <section className="lp-sec lp-sec-ink">
        <div className="lp-in lp-split">
          <div className="lp-head">
            <h2>Začalo to poznámkami pro bráchu</h2>
            <p>Studuju medicínu a&nbsp;čtyři roky doučuju na přijímačky. Bráchovi jsem na tabletu nakreslil celou matiku po svém. Z&nbsp;těch poznámek vzniklo Přijato.</p>
            <p>Prošel jsem k&nbsp;nim přes 50 testů Cermatu z&nbsp;let 2017–2026, úlohu po úloze. Chtěl jsem, aby se k&nbsp;dobré přípravě dostal každý, ne jen ten, kdo má poblíž dobrého doučovatele.</p>
            <p className="lp-sign">zakladatel Přijata</p>
          </div>
          <dl className="lp-facts">
            <div><dt>4 roky</dt><dd>doučování na přijímačky</dd></div>
            <div><dt>50+</dt><dd>testů Cermatu rozebraných úlohu po úloze</dd></div>
            <div><dt>94 bodů</dt><dd>z&nbsp;vlastních přijímaček</dd></div>
          </dl>
        </div>
      </section>

      <section className="lp-sec" id="cena">
        <div className="lp-in lp-split lp-top">
          <div className="lp-head">
            <h2>Kurz na přijímačky stojí až {KURZ} Kč. Přijato {CENA} Kč.</h2>
            <p>Za jednu platbu dostanete všechno: lekce z&nbsp;matiky i&nbsp;češtiny, {NAN_TXT}, denní procvičování a&nbsp;účet pro rodiče. Přístup máte až do přijímaček.</p>
            <Deal />
            <div className="lp-row"><span className="lp-sell"><StartLink className="lp-btn" /></span><Link className="lp-link" href="/cenik#balicky">Porovnat balíčky</Link></div>
          </div>
          <div className="lp-yt">
            <h3>Proč platit, když jsou videa na YouTube zdarma?</h3>
            <p>Pusťte si je taky. Video ale neví, že vaše dítě ztrácí body zrovna v&nbsp;procentech, a&nbsp;za týden se ho na ně nezeptá.</p>
            <p><b>Přijato to ví a&nbsp;zeptá se.</b></p>
            <p>A&nbsp;když vám Přijato nesedne, vrátíme peníze.</p>
          </div>
        </div>
      </section>

      <section className="lp-sec lp-sec-flush">
        <div className="lp-in lp-split lp-top">
          <h2>Na co se rodiče ptají</h2>
          <div className="lp-faq">{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className="lp-end" ref={end}>
        <div className="lp-in">
          <div><h2>{days ? <>Do přijímaček zbývá {days}&nbsp;{dniText(days)}.</> : 'Začněte vstupním testem.'}</h2><p>Vstupní test z&nbsp;matiky zabere 70 minut, z&nbsp;češtiny 60. A&nbsp;nic nestojí.</p></div>
          <StartLink className="lp-btn lp-btn-w" />
        </div>
      </section>

      <div className={`lp-dock${bar ? ' on' : ''}`} aria-hidden={!bar}>
        <StartLink className="lp-btn" tabIndex={bar ? 0 : -1} />
      </div>
      <Pick dlg={dlg} />
    </div>
    </PickCtx.Provider>
  );
}
