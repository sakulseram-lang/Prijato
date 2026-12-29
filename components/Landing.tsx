'use client';
// Úvodní stránka pro rodiče (vykání). Obrázky v /img/app jsou skutečné obrazovky aplikace na telefonu.
// Všechny texty jdou přes nb(): jednopísmenné předložky a spojky dostanou pevnou mezeru, aby nezůstaly na konci řádku.
import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { NAN, CZ_NAN } from '@/lib/nextTests';
import { MATH_MODULES, CZECH_MODULES, LESSON_META, CZ_META, type Module } from '@/lib/content-meta';
import { PRICE, kc } from '@/lib/prices';
import { SITE, PRODEJ, nb } from '@/lib/site';
import { ShareTest } from '@/components/ShareTest';
import { QuickTest } from '@/components/QuickTest';
import { EmailForm } from '@/components/EmailGate';
import { useDaysToJpz, dniText } from '@/components/Countdown';
import skoly from '@/content/generated/domu-skoly.json';
import './landing.css';

type Row = { typ: string; pozn: string; od: number; do: number; prumer: number; top: string; topObor: string; topBody: number; oboru: number };
type Kraj = { key: string; name: string; rows: Row[] };
const KRAJE = skoly as Kraj[];
const START = '/test/vstup';
const START_TXT = 'Vyzkoušet vstupní test zdarma';
const QUICK = '#zkuste'; // 5 úloh bez e-mailu přímo na stránce: hlavní tlačítko
const QUICK_TXT = 'Zkusit 5 úloh hned';
// Celé testy nanečisto s rozborem (bez vstupních): počítá se z obsahu, ať text sedí i po přidání dalších.
const NAN_MA = NAN.length, NAN_CZ = CZ_NAN.length, NAN_DESITKY = Math.floor((NAN_MA + NAN_CZ - 1) / 10) * 10;
const CENA = kc(PRICE.komplet); // matika i čeština, jednou do přijímaček
const JEDEN = PRICE.ma === PRICE.cz ? `${kc(PRICE.ma)}\u00a0Kč` : `${kc(Math.min(PRICE.ma, PRICE.cz))}\u00a0Kč`;
const INICIALY = SITE.zakladatel.split(' ').map((x) => x[0]).join('');
const VRACENI = nb(`Když vám Přijato nesedne, do ${SITE.vraceniDni} dnů od zaplacení vrátíme celou částku.`);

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
        <div className="lp-pick-head"><h2 id="lp-pick-h">{nb('Z čeho začnete?')}</h2><button type="button" className="lp-pick-x" onClick={close} aria-label="Zavřít">Zavřít</button></div>
        <p>{nb('Vstupní test je zdarma z obou předmětů. Druhý můžete napsat kdykoli potom.')}</p>
        <div className="lp-pick-opts">
          <Link href="/test/vstup" onClick={close}><b>Matematika</b><span>16 úloh, 70 minut</span></Link>
          <Link href="/test/cjvstup" onClick={close}><b>Čeština</b><span>30 úloh, 60 minut</span></Link>
        </div>
        <div className="lp-pick-kid"><span>{nb('Jste rodič? Začněte krátkým testem o 5 úlohách.')}</span><ShareTest className="lp-pick-x" /></div>
      </div>
    </dialog>
  );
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
function useMotionOk() {
  const [ok, setOk] = useState(false);
  useEffect(() => { setOk(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  return ok;
}

const Check = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size * 22 / 26} viewBox="0 0 26 22" aria-hidden="true"><path d="M3 12l7 7L23 3" fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/* ---------- 1. Úvod: tři chytáky, oprava je vidět hned ---------- */
const Strike = () => (
  <svg className="lp-strike" aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M1 24 C 30 22, 68 21, 99 17" /></svg>
);
const TRAPS = [
  { q: <>Vypočítejte: &nbsp;−3² =</>, bad: '9', ok: '−9', why: 'Nejdřív mocnina, pak minus.' },
  { q: <>{nb('Bunda zdražila o 20 %, pak o 20 % zlevnila. Stojí stejně jako předtím?')}</>, bad: 'ano', ok: 'ne', why: nb('Je o 4 % levnější než na začátku.') },
  { q: <>{nb('Doplňte: Ledoborce plul_ k pólu.')}</>, bad: 'pluli', ok: 'pluly', why: nb('Ledoborec je neživotný, proto -y.') },
];
function Paper() {
  return (
    <div className="lp-paper">
      <div className="lp-paper-head">
        <h2 className="lp-serif lp-paper-title">Tři chytáky z&nbsp;přijímaček</h2>
        <span className="lp-paper-score" aria-label="0 ze 3 bodů">0 / 3 b.</span>
      </div>
      <ol className="lp-items">
        {TRAPS.map((r, i) => (
          <li className="lp-item" key={i}>
            <span className="lp-serif lp-item-n" aria-hidden="true">{i + 1}</span>
            <div className="lp-item-body">
              <p className="lp-serif lp-item-q">{r.q}</p>
              <p className="lp-item-a">
                <span className="lp-hand lp-bad"><span className="lp-sr">Špatně: </span>{r.bad}<Strike /></span>
                <b className="lp-fix"><span className="lp-sr">Správně: </span>{r.ok}</b>
              </p>
              <p className="lp-why">{r.why}</p>
            </div>
          </li>
        ))}
      </ol>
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
        {HOT.map((n) => <div key={n}><span>Úloha {n}</span><b>{nb(HOT_TXT[n])}</b><em>3 body ztracené</em></div>)}
      </div>
      <p className="lp-note">{nb('Ukázkový rozbor testu z matiky. Tmavá = získané body, červená = ztracené.')}</p>
    </div>
  );
}

/* ---------- 3. Prohlídka aplikace: karusel se sedmi obrazovkami, záložky a tečky ---------- */
const STOPS = [
  { id: 'lekce', tab: 'Lekce matika', img: '/img/app/lekce.jpg', alt: 'Lekce 1.1 Zlomky na telefonu: obrázek pizzy rozdělené na osminy a výklad čitatele a jmenovatele.',
    h: 'Lekce, které vysvětlí i to, co ve škole nestihli', p: 'Výklad v obrázcích a krok za krokem. Ke každému kroku je vyřešený příklad jako z přijímaček a upozornění na chytáky. Jedna lekce zabere asi 10 minut.',
    free: 'První lekci otevřete hned, bez e-mailu.', href: '/lekce/1.1', cta: 'Otevřít lekci Zlomky' },
  { id: 'lekce-cj', tab: 'Lekce čeština', img: '/img/app/lekce-cj.jpg', alt: 'Lekce 1.2 z češtiny na telefonu: krok Vyjmenovaná slova po b, l, m, p, s, v, z a seznam slov po b.',
    h: 'Čeština krok za krokem, i s tím, co se musí naučit', p: 'Pravidlo, pak seznam slov nebo příklady a upozornění na chytáky. Lekce jsou podle typů úloh z přijímaček a každá končí mini-testem.',
    free: 'První lekci otevřete hned, bez e-mailu.', href: '/cestina/lekce/1.1', cta: 'Otevřít lekci z češtiny' },
  { id: 'chyba', tab: 'Chyby', img: '/img/app/chyba.jpg', alt: 'Mini-test na telefonu: špatná odpověď a pod ní vysvětlení ve třech krocích, jak zlomky sečíst správně.',
    h: 'Ke každé chybě vysvětlení krok za krokem', p: 'Na konci lekce je mini-test. Když dítě odpoví špatně, hned vidí, kde se spletlo a jak to spočítat správně. Čísla se pokaždé vygenerují nová, takže se výsledky nedají naučit nazpaměť.',
    free: 'Mini-testy k lekcím zdarma jsou zdarma taky.', href: '/mini/1.1', cta: 'Zkusit mini-test' },
  { id: 'karticky', tab: 'Kartičky', img: '/img/app/karticky.jpg', alt: 'Kartičky na opakování z češtiny na telefonu: otočená kartička s odpovědí a tlačítka Nevěděl jsem a Věděl jsem.',
    h: 'Kartičky, na kterých se to zopakuje samo', p: 'Dítě si odpověď řekne, kartičku otočí a označí, jestli ji znalo. Co nešlo, se vrací častěji, takže stačí pár minut denně.',
    free: 'Kartičky k první lekci jsou zdarma.', href: '/cestina/karticky/1.1', cta: 'Zkusit kartičky' },
  { id: 'test', tab: 'Vstupní test', img: '/img/app/test.jpg', alt: 'Test nanečisto z matiky na telefonu: běžící časomíra, první úloha a přehled všech úloh testu.',
    h: 'Vstupní test jako u přijímaček', p: `Z matiky 16 úloh na 70 minut, z češtiny 30 úloh na 60 minut. Stejné bodování jako u Cermatu a časomíra jako u ostrého testu. Hned po odevzdání uvidíte body a rozbor každé úlohy. Pak na něj navazuje přes ${NAN_DESITKY} testů nanečisto s rozborem: ${NAN_MA} z matiky a ${NAN_CZ} z češtiny.`,
    free: 'Oba vstupní testy jsou zdarma, stačí e-mail.', href: START, cta: START_TXT },
  { id: 'denni', tab: 'Procvičování', img: '/img/app/denni.jpg', alt: 'Denní procvičování na telefonu: příklad z algebraických výrazů a dnešní dávka osmi příkladů s úrovní obtížnosti.',
    h: 'Každý den 8 příkladů z matiky a 8 z češtiny', p: 'Co dítěti nejde, se vrací častěji. Obtížnost roste od lehkých příkladů po těžké, jaké bývají u přijímaček. Celé to zabere kolem 15 minut denně.',
    free: 'Zdarma vyzkoušíte 8 příkladů z matiky a 8 z češtiny.', href: '/procvicovani', cta: 'Vybrat předmět a vyzkoušet' },
  { id: 'pokrok', tab: 'Statistiky', img: '/img/app/pokrok.jpg', alt: 'Můj pokrok na telefonu: počet testů, poslední a nejlepší výsledek, zlepšení o 14,7 bodu a graf bodového vývoje.',
    h: 'Statistiky, ze kterých poznáte, jestli to stačí', p: 'Body z každého testu, témata, ve kterých se zlepšuje, úlohy, kde ztrácí čas, a kolik bodů chybí na vybranou školu. Totéž vidíte ve svém účtu rodiče.',
    free: 'Ukázku si prohlédnete i bez účtu.', href: '/pokrok', cta: 'Prohlédnout ukázku statistik' },
];
/** Karusel: všech 7 obrazovek v jednom pásu. Posouvá se prstem, myší (tahem), kolečkem do strany, šipkami, tečkami i záložkami.
 *  Docvakává na střed (CSS scroll-snap). Nic se nepřepíná samo. Aktivní obrazovka se počítá z pozice pásu. */
function Tour() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const tabsEl = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const lock = useRef<number | null>(null); // cíl plynulého posunu: mezitím se záložky nepřepínají po jedné
  const lockT = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const drag = useRef({ on: false, moved: false, x: 0, left: 0, start: 0 });
  const last = STOPS.length - 1;
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slides = () => [...(track.current?.querySelectorAll<HTMLElement>('.lp-slide') ?? [])];
  const nearest = () => {
    const t = track.current; if (!t) return 0;
    const mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0, dist = Infinity;
    slides().forEach((s, i) => { const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  const go = (i: number) => {
    const t = track.current, s = slides()[Math.max(0, Math.min(last, i))];
    if (!t || !s) return;
    const n = Math.max(0, Math.min(last, i));
    setActive(n);
    lock.current = n; clearTimeout(lockT.current); lockT.current = setTimeout(() => { lock.current = null; }, 900);
    t.scrollTo({ left: s.offsetLeft - (t.clientWidth - s.offsetWidth) / 2, behavior: reduce() ? 'auto' : 'smooth' });
  };
  const goRef = useRef(go); goRef.current = go;
  useEffect(() => {
    const t = track.current; if (!t) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const n = nearest();
      if (lock.current != null) { if (n === lock.current) lock.current = null; else return; }
      setActive(n);
    }); };
    // Kolečko nebo touchpad do strany: jeden pohyb = jedna obrazovka (malý posun by se jinak docvakl zpátky).
    // Svislé kolečko se nechá stránce. Další pohyb se počítá, až předchozí ustane.
    let acc = 0, busy = false, quiet: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return;
      e.preventDefault();
      clearTimeout(quiet); quiet = setTimeout(() => { acc = 0; busy = false; }, 220);
      if (busy) return;
      acc += dx;
      if (Math.abs(acc) < 25) return;
      busy = true;
      goRef.current(nearest() + (acc > 0 ? 1 : -1));
    };
    t.addEventListener('scroll', onScroll, { passive: true });
    t.addEventListener('wheel', onWheel, { passive: false });
    return () => { t.removeEventListener('scroll', onScroll); t.removeEventListener('wheel', onWheel); cancelAnimationFrame(raf); clearTimeout(quiet); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    // Aktivní záložka se posune do viditelné části pásu záložek (posouvá se jen pás, ne stránka).
    const box = tabsEl.current, b = tabs.current[active];
    if (box && b && box.scrollWidth > box.clientWidth) box.scrollTo({ left: b.offsetLeft - (box.clientWidth - b.offsetWidth) / 2, behavior: reduce() ? 'auto' : 'smooth' });
  }, [active]);

  // Tah myší (na dotyku a touchpadu se posouvá nativně). Po tahu se klik na odkaz neprovede.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !track.current) return;
    drag.current = { on: true, moved: false, x: e.clientX, left: track.current.scrollLeft, start: active };
    const move = (ev: PointerEvent) => {
      const d = drag.current, t = track.current; if (!d.on || !t) return;
      const dx = ev.clientX - d.x;
      if (!d.moved && Math.abs(dx) > 6) { d.moved = true; t.classList.add('is-drag'); }
      if (d.moved) t.scrollLeft = d.left - dx;
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
      const d = drag.current, t = track.current; d.on = false;
      if (!d.moved || !t) return;
      const dx = ev.clientX - d.x, from = nearest();
      // Krátký švih stačí na další obrazovku; jinak se docvakne na nejbližší.
      const step = slides()[0]?.offsetWidth ?? 1;
      const target = Math.abs(dx) > step * 0.12 && from === d.start ? d.start + (dx < 0 ? 1 : -1) : from;
      go(target);
      setTimeout(() => { t.classList.remove('is-drag'); d.moved = false; }, reduce() ? 0 : 450);
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  };
  const onClickCapture = (e: React.MouseEvent) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); } };
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(active + d);
  };
  const onTabKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = Math.max(0, Math.min(last, active + d));
    go(n); tabs.current[n]?.focus();
  };
  return (
    <div className="lp-tour">
      <div className="lp-tabs" ref={tabsEl} role="tablist" aria-label="Části aplikace" onKeyDown={onTabKey}>
        {STOPS.map((x, i) => (
          <button key={x.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${x.id}`} aria-controls={`ukazka-${x.id}`} aria-selected={active === i} tabIndex={active === i ? 0 : -1} className={active === i ? 'on' : undefined} onClick={() => go(i)}>{x.tab}</button>
        ))}
      </div>
      <div className="lp-car">
        <div className="lp-rail" ref={track} tabIndex={0} role="region" aria-roledescription="karusel" aria-label="Obrazovky aplikace. Šipkami vlevo a vpravo přepnete obrazovku."
          onKeyDown={onKey} onPointerDown={onPointerDown} onClickCapture={onClickCapture} onDragStart={(e) => e.preventDefault()}>
          {STOPS.map((s, i) => (
            <article key={s.id} className={`lp-slide${active === i ? ' on' : ''}`} id={`ukazka-${s.id}`} role="tabpanel" aria-labelledby={`tab-${s.id}`} aria-roledescription="obrazovka" aria-label={`${i + 1} z ${STOPS.length}: ${s.tab}`}>
              <div className="lp-stop-phone"><div className="lp-phone"><img src={s.img} alt={s.alt} width={780} height={1560} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" draggable={false} /></div></div>
              <div className="lp-stop-tx">
                <h3>{nb(s.h)}</h3>
                <p>{nb(s.p)}</p>
                <p className="lp-free"><Check />{nb(s.free)}</p>
                {s.href === START ? <StartLink className="lp-link" tabIndex={active === i ? 0 : -1} /> : <Link className="lp-link" href={s.href} tabIndex={active === i ? 0 : -1}>{s.cta}</Link>}
              </div>
            </article>
          ))}
        </div>
        <button type="button" className="lp-arrow lp-prev" aria-label="Předchozí" disabled={active === 0} onClick={() => go(active - 1)}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M14 4l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="lp-arrow lp-next" aria-label="Další" disabled={active === last} onClick={() => go(active + 1)}>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M8 4l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <div className="lp-dots">
        {STOPS.map((s, i) => <button key={s.id} type="button" aria-label={`Obrazovka ${i + 1}: ${s.tab}`} aria-current={active === i ? 'true' : undefined} className={active === i ? 'on' : undefined} onClick={() => go(i)}><i /></button>)}
      </div>
    </div>
  );
}

/* ---------- 3b. Co všechno probereme: moduly podle aplikace (/prehled), čísla se počítají z obsahu ---------- */
const lessonsOf = (mods: Module[], meta: Record<string, { n?: number } | undefined>) => mods.reduce((a, m) => a + m.les.filter(([id]) => meta[id]?.n).length, 0);
const MA_LES = lessonsOf(MATH_MODULES, LESSON_META), CZ_LES = lessonsOf(CZECH_MODULES, CZ_META);
const modLabel = (n: number, one: string, few: string, many: string) => `${n}\u00a0${n === 1 ? one : n < 5 ? few : many}`;
const LEKCI = MA_LES + CZ_LES, TESTU = NAN_MA + NAN_CZ;
function Obsah() {
  const col = (title: string, mods: Module[], meta: Record<string, { n?: number } | undefined>) => (
    <div className="lp-cover-col">
      <h3>{nb(title)}</h3>
      <ul>
        {mods.map((m) => (
          <li key={m.num}>
            <span className="lp-cover-n" style={{ background: m.c }} aria-hidden="true">{m.num}</span>
            <b>{nb(m.name)}</b>
            {m.les.some(([id]) => meta[id]?.n && /\.1$/.test(id)) && <em>1. lekce zdarma</em>}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <details className="lp-more" id="co-probereme">
      <summary>{nb(`Co všechno probereme: ${LEKCI} lekcí a ${TESTU} testů nanečisto`)}</summary>
      <div className="lp-cover">
        {col(`Matematika – ${modLabel(MATH_MODULES.length, 'modul', 'moduly', 'modulů')}, ${modLabel(MA_LES, 'lekce', 'lekce', 'lekcí')}`, MATH_MODULES, LESSON_META)}
        {col(`Čeština – ${modLabel(CZECH_MODULES.length, 'modul', 'moduly', 'modulů')}, ${modLabel(CZ_LES, 'lekce', 'lekce', 'lekcí')}`, CZECH_MODULES, CZ_META)}
      </div>
      <Link className="lp-link" href="/prehled">Prohlédnout všechny lekce</Link>
    </details>
  );
}

/* ---------- 3c. Kousek skutečné lekce přímo na stránce ---------- */
export type Sample = { heading: string; html: string };
const Ukazka = ({ sample }: { sample: Sample }) => (
  <details className="lp-more">
    <summary>{nb('Přečíst si kousek lekce: Zlomky, krok 1')}</summary>
    <article className="card art lp-sample">
      <h3 dangerouslySetInnerHTML={{ __html: sample.heading }} />
      <div dangerouslySetInnerHTML={{ __html: sample.html }} />
    </article>
    <Link className="lp-link" href="/lekce/1.1">Otevřít celou lekci bez e-mailu</Link>
  </details>
);

/* ---------- 4. Body na školy podle kraje ---------- */
function Skoly() {
  const [k, setK] = useState(0);
  const kraj = KRAJE[k];
  const [all, setAll] = useState(false);
  const rows = all ? kraj.rows : kraj.rows.slice(0, 4);
  return (
    <div className="lp-skoly">
      <label className="lp-select"><span>Kraj</span>
        <select value={k} onChange={(e) => setK(+e.target.value)}>{KRAJE.map((x, i) => <option key={x.key} value={i}>{x.name}</option>)}</select>
      </label>
      <div className="lp-scale" aria-hidden="true"><span>0</span><span>50</span><span>100 bodů</span></div>
      <ul className="lp-srows">
        {rows.map((r) => {
          const kde = r.typ === 'Lyceum' && r.topObor ? `${r.top} (obor ${r.topObor.split(' – ')[0]})` : r.top;
          return (
            <li key={r.typ}>
              <div className="lp-srow-h"><b>{nb(r.typ)}</b><span className="lp-srow-n">{r.prumer}</span></div>
              <div className="lp-track" role="img" aria-label={`${r.typ}: průměr přijatých ${r.prumer} bodů, většina oborů od ${r.od} do ${r.do} bodů, nejvíc ${r.topBody} bodů.`}>
                <i className="rng" style={{ left: `${r.od}%`, width: `${r.do - r.od}%` }} />
                {r.topBody > r.do && <i className="max" style={{ left: `${r.do}%`, width: `${r.topBody - r.do}%` }} />}
                <i className="end" style={{ left: `${r.topBody}%` }} />
                <i className="avg" style={{ left: `${r.prumer}%` }} />
              </div>
              <span className="lp-srow-top">{nb(`Nejvíc: ${kde}, ${r.topBody} bodů`)}</span>
            </li>
          );
        })}
      </ul>
      {kraj.rows.length > 4 && <button type="button" className="lp-morebtn" aria-expanded={all} onClick={() => setAll((x) => !x)}>{all ? 'Zobrazit méně' : 'Zobrazit další typy škol'}</button>}
      <p className="lp-note">{nb('Tečka = průměr přijatých. Plný pruh = většina oborů, tenká čára = až k oboru s nejvyšším průměrem. Body z matiky a češtiny dohromady. Zdroj: Cermat, 1. kolo 2026, denní studium po 9. třídě. Školy mívají i vlastní kritéria.')}</p>
    </div>
  );
}

/* ---------- 5. Účet rodiče ---------- */
const DNY: [string, boolean][] = [['Po', true], ['Út', true], ['St', false], ['Čt', true], ['Pá', true], ['So', false], ['Ne', true]];
function Rodic() {
  return (
    <div className="lp-parent" role="group" aria-label="Ukázka účtu rodiče">
      <div className="lp-week">
        {DNY.map(([d, ok]) => <div key={d}><span>{d}</span>{ok ? <svg role="img" aria-label="učil se" width="26" height="22" viewBox="0 0 26 22"><path d="M3 12l7 7L23 3" fill="none" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg> : <i role="img" aria-label="neučil se" />}</div>)}
      </div>
      <dl>
        <div><dt>Tento týden se učil</dt><dd>5 dní ze 7</dd></div>
        <div><dt>Nejvíc bodů ztrácí</dt><dd className="bad">krácení zlomků</dd></div>
        <div><dt>Nejvíc času mu bere</dt><dd>{nb('úloha 16, o 4 minuty déle')}</dd></div>
        <div><dt>Na gymnázium chybí</dt><dd className="bad">6 bodů</dd></div>
      </dl>
      <span className="lp-note">Ukázka účtu rodiče</span>
    </div>
  );
}

/* ---------- 6. Cena ---------- */
const FREE = ['5 úloh a první lekce bez e-mailu', 'Vstupní test z matiky i češtiny s rozborem', 'První lekce z každého modulu', '8 příkladů denního procvičování z každého předmětu', 'Ukázka účtu rodiče'];
// Srovnání ceny: doučování = 15 hodin (jednou týdně od ledna do dubna) podle SITE.douceniKc, kurz = veřejný ceník velkého poskytovatele (10 až 21 termínů).
const [DOUC_OD, DOUC_DO] = SITE.douceniKc.split('–').map((x) => kc(+x * 15));
const SROVNANI: [string, string, string][] = [
  ['Kurz testů nanečisto', '8 300–15 900 Kč', '10 až 21 termínů, s učitelem, v daný den a čas'],
  ['Doučování jednou týdně', `${DOUC_OD}–${DOUC_DO} Kč`, '15 hodin s učitelem, jen vaše dítě'],
];
const FULL = [`Všech ${LEKCI} lekcí z matiky i češtiny`, `${TESTU} testů nanečisto s rozborem`, 'Denní procvičování bez omezení', 'Účet rodiče: dny učení, slabá místa, body do školy'];
function Cena() {
  return (
    <section className="lp-sec lp-sell" id="cena">
      <div className="lp-in">
        <div className="lp-head">
          <h2>{nb('Celá příprava za cenu dvou hodin doučování.')}</h2>
          <p>{nb('Platíte jednou a přístup máte až do přijímaček. Žádné předplatné, nic se samo neobnovuje.')}</p>
        </div>
        <div className="lp-plans">
          <div className="lp-plan">
            <h3>Zdarma</h3>
            <p className="lp-plan-price"><b>0&nbsp;Kč</b></p>
            <ul>{FREE.map((x) => <li key={x}><Check />{nb(x)}</li>)}</ul>
            <StartLink className="lp-btn2">Vyzkoušet vstupní test</StartLink>
          </div>
          <div className="lp-plan lp-plan-full">
            <div className="lp-plan-top"><h3>Matika + čeština</h3>{PRODEJ ? <Link href="/cenik">jen jeden předmět: {JEDEN}</Link> : <span>jen jeden předmět: {JEDEN}</span>}</div>
            <p className="lp-plan-price"><b>{CENA}&nbsp;Kč</b><span>jednorázově, do přijímaček</span></p>
            <ul>{FULL.map((x) => <li key={x}><Check />{nb(x)}</li>)}</ul>
            {PRODEJ ? <Link className="lp-btn" href="/koupit?plan=komplet">Koupit Komplet za {CENA}&nbsp;Kč</Link> : (
              <div className="lp-zajem" id="zajem">
                <h4>Prodej spustíme brzy</h4>
                <p>{nb('Nechte nám e-mail a dáme vám vědět. Teď nic neplatíte.')}</p>
                <EmailForm next="/koupit?plan=komplet" formal wait note="Vznikne vám účet zdarma, bez hesla. E-maily o novinkách jde kdykoli vypnout." />
              </div>
            )}
          </div>
        </div>
        <div className="lp-garance">
          <b>{nb(`${SITE.vraceniDni} dní na vrácení peněz`)}</b>
          <p>{nb(`${VRACENI} Stačí napsat na ${SITE.email}, důvod uvádět nemusíte.`)}</p>
        </div>
        <div className="lp-srov">
          <h3>{nb('Kolik stojí jiná příprava')}</h3>
          <dl>
            {SROVNANI.map(([a, b, c]) => <div key={a}><dt>{nb(a)}<span>{nb(c)}</span></dt><dd>{nb(b)}</dd></div>)}
            <div className="my"><dt>Přijato<span>{nb('kdykoli doma, bez živého učitele, vysvětlení u každé chyby')}</span></dt><dd>{CENA}&nbsp;Kč</dd></div>
          </dl>
          <p className="lp-note">{nb(`Orientační ceny, prosinec 2026. Kurz: veřejný ceník jednoho z velkých poskytovatelů. Doučování: počítáno ${SITE.douceniKc} Kč za hodinu.`)}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. Časté otázky ---------- */
const FAQ: [string, string][] = [
  ['Co přesně je zdarma?', 'Vstupní test z matiky i z češtiny s celým rozborem, první lekce z každého modulu i s mini-testem, 8 příkladů denního procvičování z každého předmětu a ukázka statistik. Krátký test o 5 úlohách a první lekci matiky i češtiny otevřete i bez e-mailu. Na zbytek stačí e-mail, platební kartu nechceme.'],
  ['Proč platit, když je YouTube zdarma?', 'Video neví, že vaše dítě ztrácí body zrovna v procentech, a za týden se ho na ně nezeptá. Přijato ano.'],
  ...(SITE.douceniKc ? [['Nahradí to doučování?', `Živého učitele ne. Hodina doučování ale stojí běžně ${SITE.douceniKc.replace('–', '\u2060–\u2060')} Kč, kdežto Přijato procvičuje s dítětem každý den to, co mu nejde.`] as [string, string]] : []),
  ...(PRODEJ ? [] : [['Kdy půjde Přijato koupit?', 'Brzy. Nechte nám u ceny e-mail a napíšeme vám, jakmile prodej spustíme. Všechno, co je zdarma, můžete používat už teď.'] as [string, string]]),
  ['Kolik času příprava denně zabere?', 'Kolem 15 minut. Jedna lekce trvá zhruba 10 minut, k tomu denní procvičování. Test nanečisto si dítě napíše, kdy se to hodí.'],
  ['Co když dítě něčemu nerozumí?', 'U každé chyby uvidí vysvětlení krok za krokem. Když to nestačí, projde si lekci znovu nebo si zopakuje kartičky k ní.'],
  ['Na jakou školu má moje dítě?', 'Dítě si zadá až 3 školy, kam se hlásí. Ke všem školám v Česku máme body z přijímaček 2026. Po každém testu nanečisto uvidíte, na kterou by teď dosáhlo a kolik bodů mu do které chybí.'],
  ['Máme začít teď, nebo až po pololetí?', 'Teď. Čím dřív se ukáže, co nejde, tím víckrát se to do dubna stihne zopakovat.'],
  ['Co když nám Přijato nesedne?', `Do ${SITE.vraceniDni} dnů od zaplacení vám vrátíme celou částku. Stačí napsat na ${SITE.email}.`],
  ['Je to od Cermatu?', 'Ne, Přijato s Cermatem (CZVV) nijak spojené není. Úlohy jsou vlastní, jen mají stejnou stavbu, body a čas jako skutečný test.'],
];

/* ---------- Stránka ---------- */
const KROKY: [string, string][] = [
  ['Dítě napíše vstupní test', 'Je zdarma, stejně dlouhý a stejně bodovaný jako u přijímaček. Hned vidíte, ve kterých úlohách ztrácí body.'],
  ['Každý den 15 minut procvičuje', 'Přijato vybírá hlavně to, co mu nejde. Ke každé chybě ukáže vysvětlení krok za krokem.'],
  ['Vy vidíte, jak se zlepšuje', 'Testy nanečisto ukážou body a ve svém účtu zjistíte, kolik jich ještě chybí na vybranou školu.'],
];
export function Landing({ sample }: { sample: Sample }) {
  const days = useDaysToJpz();
  const motion = useMotionOk();
  const root = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const openPick = () => dlg.current?.showModal();
  useEffect(() => {
    // Na telefonu drží dole tlačítko na cenu. Schová se v úvodu, u testu, u ceny a u závěrečné výzvy.
    const vis = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      for (const e of es) { if (e.isIntersecting) vis.add(e.target); else vis.delete(e.target); }
      setBar(!vis.size);
    });
    root.current?.querySelectorAll('.lp-hero-tx,#zkuste,#cena,.lp-end').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <PickCtx.Provider value={openPick}>
    <div className="lp" ref={root}>
      {/* Písmo pro kartu s chytáky: patkové jako tištěný test, ručně psané jako odpověď žáka. */}
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=STIX+Two+Text:wght@400;700&display=swap" />

      <section className="lp-hero">
        <div className="lp-hero-tx">
          <p className="lp-eyebrow"><span>Pro deváťáky</span> · <span>přijímačky na 4leté obory</span> · <span>12.&nbsp;4.&nbsp;2027</span></p>
          <h1>Cermat vaše dítě nezaskočí.</h1>
          <p className="lp-lead">{nb('Online příprava z matiky a češtiny. Test ukáže, kde dítě ztrácí body, a pak 15\u00a0minut denně procvičuje hlavně to, co mu nejde.')}</p>
          <ul className="lp-gets">
            <li><Check />{nb(`${LEKCI} lekcí s vysvětlením krok za krokem`)}</li>
            <li><Check />{nb(`${TESTU} testů nanečisto s rozborem úloh`)}</li>
            <li><Check />{nb('Účet rodiče: vidíte, jestli se učí a co mu nejde')}</li>
          </ul>
          <p className="lp-hero-price lp-sell"><b>{CENA}&nbsp;Kč</b><span>{nb(`jednou za všechno, až do přijímaček. Do ${SITE.vraceniDni} dnů můžete chtít peníze zpět.`)}</span></p>
          <div className="lp-cta-box">
            <div className="lp-row">
              <a className="lp-btn" href={QUICK}>{nb(QUICK_TXT)}</a>
              <a className="lp-link lp-sell" href="#cena">Co je v ceně</a>
            </div>
            <p className="lp-cta-note">{nb('Zdarma, asi 5 minut, bez e-mailu a bez registrace.')}</p>
          </div>
        </div>
        <div className="lp-hero-vis"><Paper /></div>
      </section>

      <section className="lp-sec lp-sec-lav" id="zkuste">
        <div className="lp-in lp-split lp-top">
          <div className="lp-head">
            <h2>{nb('Dali byste to? Zkuste 5 úloh.')}</h2>
            <p>{nb('Matika i čeština, jak je dostane vaše dítě. Po každé odpovědi hned uvidíte vysvětlení. Stejně se učí i v aplikaci.')}</p>
            <div className="lp-pick-kid"><span>{nb('Nebo ať to zkusí rovnou ono:')}</span><ShareTest className="lp-pick-x" /></div>
          </div>
          <QuickTest embed />
        </div>
      </section>

      <section className="lp-sec" id="jak-to-funguje">
        <div className="lp-in">
          <h2>Jak to funguje</h2>
          <ol className="lp-kroky">{KROKY.map(([h, t], i) => <li key={h}><i aria-hidden="true">{i + 1}</i><h3>{nb(h)}</h3><p>{nb(t)}</p></li>)}</ol>
          <div className="lp-head lp-roz-h">
            <h3>{nb('27 bodů z 50. A víte, kde zůstalo zbylých 23?')}</h3>
            <p>{nb('Takhle vypadá rozbor po vstupním testu. Tady leží polovina ztracených bodů ve čtyřech úlohách. Právě ty pak denní procvičování vrací nejčastěji.')}</p>
          </div>
          <Rozbor motion={motion} />
          <StartLink className="lp-link">{START_TXT}</StartLink>
        </div>
      </section>

      <section className="lp-sec lp-sec-tour" id="zdarma">
        <div className="lp-in">
          <div className="lp-head">
            <h2>{nb('Podívejte se do aplikace')}</h2>
            <p>{nb('Skutečné obrazovky z aplikace, tak jak je vidí vaše dítě v telefonu. Všechno, co tu je označené jako zdarma, si můžete vyzkoušet hned.')}</p>
          </div>
          <Tour />
          <div><Ukazka sample={sample} /><Obsah /></div>
        </div>
      </section>

      <section className="lp-sec" id="pro-rodice">
        <div className="lp-in lp-split">
          <div className="lp-head">
            <h2>{nb('Zkoušet ho nemusíte. Stačí se podívat.')}</h2>
            <p>{nb('Jako rodič máte vlastní účet propojený s dítětem jedním kódem. Vidíte, jestli se učilo, co mu nejde, kde ztrácí čas a kolik bodů chybí. Jen úlohy za něj nevyřešíte.')}</p>
            <Link className="lp-link" href="/rodic">Jak funguje účet rodiče</Link>
          </div>
          <Rodic />
        </div>
      </section>

      <section className="lp-sec lp-sec-ink">
        <div className="lp-in lp-split">
          <div className="lp-head">
            <h2>{nb('Začalo to poznámkami pro bráchu')}</h2>
            <p>{nb('Studuju medicínu a čtyři roky doučuju na přijímačky. Bráchovi jsem na tabletu nakreslil celou matiku po svém. Z těch poznámek vzniklo Přijato.')}</p>
            <p>{nb('Prošel jsem k nim přes 50 testů Cermatu z let 2017–2026, úlohu po úloze. Chtěl jsem, aby se k dobré přípravě dostal každý, ne jen ten, kdo má poblíž dobrého doučovatele.')}</p>
            <div className="lp-signrow">
              <span className="lp-sign-photo" aria-hidden="true">{SITE.zakladatelFoto ? <img src={SITE.zakladatelFoto} alt="" width={72} height={72} loading="lazy" /> : INICIALY}</span>
              <p className="lp-sign">{SITE.zakladatel}</p>
            </div>
          </div>
          <dl className="lp-facts">
            <div><dt>4 roky</dt><dd>doučování na přijímačky</dd></div>
            <div><dt>50+</dt><dd>{nb('testů Cermatu rozebraných úlohu po úloze')}</dd></div>
            <div><dt>94 bodů</dt><dd>{nb('z vlastních přijímaček')}</dd></div>
          </dl>
        </div>
      </section>

      <Cena />

      <section className="lp-sec lp-sec-lav" id="body-loni">
        <div className="lp-in lp-split">
          <div className="lp-head">
            <h2>{nb('Kolik bodů měli loni přijatí')}</h2>
            <p>{nb('Průměr přijatých podle typu školy. Vyberte svůj kraj. Až si dítě zadá konkrétní školu, uvidíte po každém testu nanečisto, kolik bodů k ní ještě chybí.')}</p>
            <Link className="lp-btn2" href="/cil">Najít naši školu</Link>
          </div>
          <Skoly />
        </div>
      </section>

      <section className="lp-sec lp-sec-flush">
        <div className="lp-in lp-split lp-top">
          <h2>{nb('Na co se rodiče ptají')}</h2>
          <div className="lp-faq">{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{nb(q)}</summary><p>{nb(a)}</p></details>)}</div>
        </div>
      </section>

      <section className="lp-end">
        <div className="lp-in">
          <div><h2>{days ? <>Do přijímaček zbývá {days}&nbsp;{dniText(days)}.</> : 'Začněte ještě dnes.'}</h2><p>{nb(`Celá příprava stojí ${CENA} Kč a do ${SITE.vraceniDni} dnů můžete chtít peníze zpět.`)}</p></div>
          <a className="lp-btn lp-btn-w lp-sell" href={PRODEJ ? '#cena' : '#zajem'}>{PRODEJ ? <>Koupit za {CENA}&nbsp;Kč</> : 'Dejte mi vědět o spuštění'}</a>
        </div>
      </section>

      <div className={`lp-dock lp-sell${bar ? ' on' : ''}`} aria-hidden={!bar}>
        <a className="lp-btn" href="#cena" tabIndex={bar ? 0 : -1}>Celá příprava za {CENA}&nbsp;Kč</a>
      </div>
      <Pick dlg={dlg} />
    </div>
    </PickCtx.Provider>
  );
}
