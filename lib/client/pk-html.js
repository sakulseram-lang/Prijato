// GENEROVÁNO scripts/gen-pk.mjs z docs/prototyp.html. Needituj ručně.
/* eslint-disable */
export function makePk(env) {
  const { dayNo, goalOf, goalTarget, areaOf, lessonName, SKILL_IDS, mss, esc, LV3, lesInfo, TESTS, PK } = env;
const PKC = { pur: '#6D4AFF', ok: '#16A34A', warn: '#D97706', bad: '#DC2626', grey: '#C9C6DA', ink: 'var(--ink)', mut: 'var(--muted)' };
const pcol = (p) => (p >= 80 ? PKC.ok : p >= 50 ? PKC.warn : PKC.bad);
const dfm2 = (t) => new Date(t).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'numeric' });
function pkDemo() {
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const T = TESTS.n1.T, now = Date.now(), A = [];
  [0.4, 0.44, 0.47, 0.46, 0.52, 0.55, 0.59, 0.57, 0.63, 0.66, 0.7, 0.72, 0.76].forEach((lvl, k) => { const rows = T.map((t) => { const area = ['1.5', '1.6'].includes(t.les) ? 'R' : t.les === '2.6' ? 'K' : /^4\.[1-5]$/.test(t.les) ? 'S' : '', boost = area === 'R' ? k * 0.035 - 0.15 : area === 'K' ? -0.08 : 0, p = Math.min(0.97, lvl + boost + (rnd() - 0.5) * 0.3), got = rnd() < p ? t.pts : rnd() < 0.3 && t.pts > 1 ? 1 : 0, ans = got > 0 || rnd() < 0.6 + k * 0.025 ? true : false;
      return { id: t.id, les: t.les, topic: t.topic, max: t.pts, got: ans ? got : 0, ans, sec: Math.round((t.tx || 80) * (1.14 - k * 0.022 + (rnd() - 0.5) * 0.5) * (area === 'K' ? 1.5 : area === 'S' ? 1.3 : 1)) }; });
    const secs = Math.min(4200, rows.reduce((s, r) => s + r.sec, 0)); A.push({ key: k ? 'n' + ((k - 1) % 3 + 1) : 'vstup', nm: k ? 'Test nanečisto ' + ((k - 1) % 3 + 1) : 'Vstupní test', at: now - (13 - k) * 8 * 864e5, rows, got: rows.reduce((s, r) => s + r.got, 0), max: 50, secs }); });
  const log = {}, today = dayNo(); for (let d = today - 111; d <= today; d++) if (rnd() < 0.72 || d > today - 9) { const n = 6 + Math.floor(rnd() * 10); log[d] = { n, ok: Math.round(n * (0.5 + (d - today + 111) / 111 * 0.35)) }; }
  const skills = {}; SKILL_IDS().forEach((id, i) => { const box = [1, 2, 3, 4, 5, 0, 2, 4, 1, 3, 5, 0, 4][i % 13]; if (box) skills[id] = { box, due: today + Math.floor(rnd() * [0, 2, 3, 5, 9, 16][box]), seen: 3 + box * 2, ok: 2 + box * 2 }; });
  return { A, log, skills };
}
const pkSkill = (D, id) => D.skills[id] || { box: 0, due: dayNo(), seen: 0, ok: 0 };
const TXof2 = (k, id, d) => { const t = ((TESTS[k] && TESTS[k].T) || []).find((y) => y.id === id); return (t && t.tx) || d || 84; };
/* --- grafy (SVG) --- */
function lineChart(pts, o) { // pts: [{x label, y, sub}]
  const W = 680, H = 250, L = 44, R = o.goal ? 74 : 16, T = 18, B = 40, n = pts.length, X = (i) => L + (n === 1 ? (W - L - R) / 2 : i * (W - L - R) / (n - 1)), Y = (v) => T + (1 - v / o.max) * (H - T - B);
  let s = `<div style="overflow-x:auto"><svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:520px;height:auto" role="img" aria-label="${o.label}">`;
  for (let v = 0; v <= o.max; v += o.step) s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="var(--muted)">${v}</text>`;
  if (o.goal) s += `<line x1="${L}" x2="${W - R}" y1="${Y(o.goal)}" y2="${Y(o.goal)}" stroke="${PKC.ok}" stroke-width="2" stroke-dasharray="6 5"/><text x="${W - R + 8}" y="${Y(o.goal) + 4}" text-anchor="start" font-size="12" font-weight="800" fill="${PKC.ok}">🎯 cíl ${o.goal}</text>`;
  if (n > 1) s += `<path d="M${pts.map((p, i) => `${X(i)} ${Y(p.y)}`).join(' L')}" fill="none" stroke="${PKC.pur}" stroke-width="3" stroke-linejoin="round"/><path d="M${X(0)} ${Y(0)} L${pts.map((p, i) => `${X(i)} ${Y(p.y)}`).join(' L')} L${X(n - 1)} ${Y(0)} Z" fill="${PKC.pur}" opacity=".08"/>`;
  pts.forEach((p, i) => { s += `<circle cx="${X(i)}" cy="${Y(p.y)}" r="5.5" fill="#fff" stroke="${PKC.pur}" stroke-width="3"/><text x="${X(i)}" y="${Y(p.y) - 11}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">${p.y}</text><text x="${X(i)}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="var(--muted)">${p.x}</text>${p.sub ? `<text x="${X(i)}" y="${H - B + 32}" text-anchor="middle" font-size="11" fill="var(--muted)">${p.sub}</text>` : ''}`; });
  return s + '</svg></div>';
}
function heatmap(A, N = 16) { // úlohy 1–16 × pokusy
  const ids = [...Array(N)].map((_, i) => String(i + 1)), cw = Math.max(26, Math.min(46, 520 / Math.max(1, A.length))), W = 70 + A.length * (cw + 4), H = 30 + N * 24;
  let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto" role="img" aria-label="Úspěšnost úloh v jednotlivých testech">`;
  A.forEach((a, j) => { s += `<text x="${70 + j * (cw + 4) + cw / 2}" y="16" text-anchor="middle" font-size="11" fill="var(--muted)">${dfm2(a.at)}</text>`; });
  ids.forEach((u, i) => { s += `<text x="58" y="${30 + i * 24 + 15}" text-anchor="end" font-size="12" fill="var(--ink)" font-weight="700">úloha ${u}</text>`;
    A.forEach((a, j) => { const rs = a.rows.filter((r) => r.id.split('.')[0] === u), mx = rs.reduce((q, r) => q + r.max, 0), g = rs.reduce((q, r) => q + r.got, 0), p = mx ? g / mx : null;
      s += `<rect x="${70 + j * (cw + 4)}" y="${30 + i * 24}" width="${cw}" height="20" rx="5" fill="${p == null ? 'var(--soft)' : p >= 0.99 ? PKC.ok : p > 0 ? '#F5B544' : '#F28B8B'}"><title>Úloha ${u}: ${g}/${mx} b</title></rect>`; }); });
  return s + '</svg>';
}
function barsH(items, o) { // [{n, v, max, col, lab}]
  return `<div class="pkbars">${items.map((x) => `<div class="pkbar"><span>${x.n}</span><div><i style="width:${Math.max(2, Math.min(100, x.v / (o.max || x.max) * 100))}%;background:${x.col}"></i>${x.mark != null ? `<b class="pkmark" style="left:${Math.min(100, x.mark / (o.max || x.max) * 100)}%"></b>` : ''}</div><em style="color:${x.col}">${x.lab}</em></div>`).join('')}</div>`;
}
/* --- karty --- */
let PKIN = 0;
const pkI = (t, ps) => { const id = 'pki' + (++PKIN); return `<button type="button" class="pki" popovertarget="${id}" aria-label="Co ukazuje: ${t}">i</button><div popover id="${id}" class="pkpop"><b class="pkpt">${t}</b>${ps.map((p) => `<p>${p}</p>`).join('')}<button type="button" class="btn pri" popovertarget="${id}" popovertargetaction="hide">Rozumím</button></div>`; };
const kpi = (v, l, c, inf) => { inf = inf || pkInfoFor(l); return `<div class="pkk"><b style="${c ? 'color:' + c : ''}">${v}</b><span>${l}</span>${inf ? pkI(inf[0], inf[1]) : ''}</div>`; };
/* ---------------- ⓘ vysvětlivky ke statistikám v Můj pokrok ---------------- */
const PKINFO = {
  'testy': ['Napsané testy', ['Kolik testů nanečisto z matiky jsi dokončil a odevzdal, včetně vstupního testu.', 'Rozepsané a neodevzdané testy se nepočítají.']],
  'poslední test': ['Poslední test', ['Body z posledního odevzdaného testu z matiky (maximum 50).', 'Barva ukazuje úspěšnost: zelená od 80 %, oranžová od 50 %, červená pod 50 %.']],
  'průměrný bodový zisk': ['Průměrný bodový zisk', ['Průměr bodů ze všech tvých testů z matiky.', 'Je stabilnější než jeden test, protože jeden špatný nebo šťastný den ho tolik nezmění.']],
  'zlepšení': ['Zlepšení', ['O kolik bodů jsi teď lepší než na začátku.', 'Když máš aspoň 6 testů, porovnáváme průměr posledních testů s průměrem prvních (vždy třetina testů). Je to přesnější než porovnat jen první a poslední test. Jinak porovnáváme poslední test s prvním.']],
  'nejlepší': ['Nejlepší výsledek', ['Nejvíc bodů, které jsi zatím v jednom testu z matiky získal.']],
  'cíl': ['Do cíle', ['Kolik bodů z matiky ti v posledním testu chybělo do cíle.', 'Cíl z matiky je polovina tvých cílových bodů ze 100. Předpokládáme, že z češtiny získáš podobně. Cíl si nastavíš v sekci Můj cíl.']],
  'průměrně z 70': ['Průměrný čas', ['Kolik minut z 70 ti v průměru trvá test.', 'Když jsi blízko 70, test ti nevychází na čas a některé úlohy nestíháš. Když je to výrazně míň, zbývá ti čas na kontrolu, tak ho využij.']],
  'nestihnut': ['Nestihnuté a nevyplněné úlohy', ['Kolik podúloh (např. 2.1, 2.2…) v průměru na jeden test necháš prázdných.', 'Za špatnou odpověď se u přijímaček body neodečítají. U výběru A–E a ANO/NE proto vždycky něco zaškrtni. Prázdná odpověď je vždycky 0 bodů.']],
  'navíc oproti doporučení': ['Čas navíc', ['Každá úloha má doporučený čas podle obtížnosti (např. úloha 16.3 asi 3 minuty, jednoduchý výpočet asi minutu). Dohromady dají asi 66 minut.', 'Tohle číslo je součet času, o který jsi doporučení u jednotlivých úloh překročil, v průměru na jeden test. Čím menší, tím líp.']],
  'v řadě': ['Dny v řadě', ['Kolik dní za sebou jsi procvičoval, včetně dneška. Když vynecháš den, série začne znovu od nuly.', 'Pravidelnost je důležitější než dlouhé učení jednou za čas.']],
  'nejdelší série': ['Nejdelší série', ['Tvůj rekord: nejvíc dní za sebou, kdy jsi procvičoval.']],
  'procvičených příkladů': ['Procvičené příklady', ['Kolik příkladů jsi celkem vyřešil v denním procvičování, mini-testech a testech nanečisto.']],
  'správně': ['Úspěšnost', ['Kolik procent všech procvičených příkladů jsi měl správně.']],
  'na řadě dnes': ['Lekce na řadě', ['Kolik lekcí ti algoritmus dnes vrací k zopakování. Dostaneš je v dnešní dávce denního procvičování.']]
};
const PKHINFO = {
  'Bodový vývoj': ['Každý bod je jeden test z matiky, pod ním je datum a o jaký test šlo (vstupní, TN 1 = test nanečisto 1…).', 'Zelená přerušovaná čára je tvůj cíl z matiky. Když se body drží nad ní, jsi na dobré cestě.', 'Nečekej, že bude čára stoupat pořád. Testy mají různou obtížnost. Důležitý je celkový trend.'],
  'Kde se zlepšuješ': ['Úspěšnost v jednotlivých oblastech (zlomky, rovnice, geometrie…) v procentech.', 'Šedá tečka je průměr z tvých prvních testů, barevná tečka průměr z posledních. Zelená spojnice znamená zlepšení, červená zhoršení. Vpravo je změna v procentních bodech.', 'Nahoře jsou oblasti, kde ses zlepšil nejvíc. Dole ty, na které se zaměřit.'],
  'Kde body padají opakovaně': ['Řádky jsou úlohy 1–16 testu, sloupce jednotlivé testy podle data.', 'Zelená = úloha za plný počet bodů, žlutá = jen část bodů, červená = 0 bodů, šedá = úloha v testu nebyla.', 'Řádek, který je červený nebo žlutý skoro pořád, je typ úlohy, na který se máš zaměřit.'],
  'Jak stíháš čas': ['Vlevo je čas každého testu. Černá čára je limit 70 minut. Červený pruh znamená, že ti čas došel.', 'Vpravo jsou oblasti, kde ti čas utíká nejvíc. Pruh je tvůj průměrný čas na jeden test, černá čára doporučený čas. Červená = trvá ti to výrazně déle, než by mělo.'],
  'Matika + čeština dohromady': ['U přijímaček se sčítají body z matiky a z češtiny (50 + 50 = 100).', 'Testy píšeš každý zvlášť, tak tady sčítáme tvoje výsledky: průměr, nejlepší výsledky a průměr posledních 3 testů z každého předmětu.'],
  'Souhrnné testy': ['Testy, kde napíšeš matiku i češtinu v jednom sezení, stejně jako v den přijímaček.'],
  'Kalendář procvičování': ['Každý čtvereček je jeden den, sloupec je jeden týden (pondělí nahoře). Nad sloupci jsou měsíce.', 'Čím tmavší fialová, tím víc příkladů jsi ten den vyřešil. Šedá = ten den jsi nic neprocvičoval.', 'Najeď myší (nebo klepni) na čtvereček a uvidíš přesné datum a počet příkladů.'],
  'Kolik procvičuješ': ['Kolik příkladů jsi vyřešil v denním procvičování v každém z posledních 8 týdnů. Pod sloupcem je datum, kdy týden začal, nad ním počet příkladů.', 'Zelená část sloupce jsou příklady správně, červená chybně. Když zelené přibývá, zlepšuješ se.', 'Nejlepší je, když jsou sloupce každý týden zhruba stejně vysoké. Pravidelných 15 minut denně udělá víc než jeden dlouhý víkend.'],
  'Jak dlouho si to pamatuješ': ['Každé téma je na nějakém „intervalu“, tedy za kolik dní se ti vrátí.', 'Když ho zvládneš, interval se prodlouží (1 → 2 → 4 → 7 → 14 dní). Když se spleteš, vrátí se na 1 den.', 'Čím víc témat máš na 7 a 14 dnech, tím víc toho opravdu umíš. „Nové“ jsou témata, která jsi ještě neprocvičoval.'],
  'Úspěšnost po týdnech': ['Kolik procent příkladů jsi měl v jednotlivých týdnech správně. Je v něm posledních 8 týdnů.', 'Každý bod je jeden týden, pod ním je datum, kdy začal. Týdny bez procvičování se vynechají.'],
  'Co už umíš': ['Všechny lekce z matiky, každá zvlášť a přesně podle názvu lekce. Rozdělené podle toho, jak ti jdou.', 'Umíš = téma se vrací za 7 nebo 14 dní. Učíš se = za 2 až 4 dny. Nejde ti = poslední pokus byl špatně a vrací se hned. Nezačato = ještě jsi ho neprocvičoval.']
};
const pkH = (t) => (PKHINFO[t] ? pkI(t, PKHINFO[t]) : '');
const pkInfoFor = (l) => { const L = String(l); const k = Object.keys(PKINFO).find((key) => (key === 'testy' ? /test(y|ů)? napsan|napsan(ý|é|ých) test/.test(L) : key === 'zlepšení' ? /oproti prvním|od prvního testu/.test(L) : key === 'cíl' ? /cíl/.test(L) : L.includes(key))); return k ? PKINFO[k] : null; };

const seg = (cur, opts, attr) => `<div class="pkseg" role="tablist">${opts.map(([k, l]) => `<button type="button" role="tab" aria-selected="${cur === k}" class="${cur === k ? 'on' : ''}" data-${attr}="${k}">${l}</button>`).join('')}</div>`;
function pkTest(D, C) {
  const A = D.A; if (!A.length) return pkEmpty(C.empty1, C.empty2, C.href, 'Na testy →');
  const pc = (a) => Math.round(a.got / a.max * 100), first = A[0], last = A[A.length - 1], best = A.reduce((x, a) => (a.got > x.got ? a : x)), gT = goalTarget(), gm = gT ? Math.ceil(gT / 2) : null;
  const timed = A.filter((a) => a.rows.some((r) => r.sec > 0)), avgMin = timed.length ? Math.round(timed.reduce((s, a) => s + a.secs, 0) / timed.length / 60) : null;
  const emptyAvg = A.reduce((s, a) => s + a.rows.filter((r) => r.ans === false).length, 0) / A.length;
  // oblasti: první třetina vs poslední třetina
  const k3 = Math.max(1, Math.round(A.length / 3)), part = (L) => { const M = {}; L.forEach((a) => a.rows.forEach((r) => { const n = areaOf(r.les); M[n] = M[n] || { g: 0, m: 0 }; M[n].g += r.got; M[n].m += r.max; })); return M; };
  const P0 = part(A.slice(0, k3)), P1 = part(A.slice(-k3)), areas = Object.keys(P1).map((n) => ({ n, a: P0[n] ? Math.round(P0[n].g / P0[n].m * 100) : null, b: Math.round(P1[n].g / P1[n].m * 100) })).sort((x, y) => (y.b - (y.a ?? y.b)) - (x.b - (x.a ?? x.b)));
  const dumb = `<div class="pkdumb">${areas.map((x) => { const d = x.a == null ? null : x.b - x.a; return `<div class="pkdr"><span>${x.n}</span><div class="pkdt">${x.a != null ? `<i class="pkd0" style="left:${x.a}%"></i><i class="pkdl" style="left:${Math.min(x.a, x.b)}%;width:${Math.abs(x.b - x.a)}%;background:${d >= 0 ? PKC.ok : PKC.bad}"></i>` : ''}<i class="pkd1" style="left:${x.b}%;background:${pcol(x.b)}"></i></div><em style="color:${d == null ? 'var(--muted)' : d > 0 ? PKC.ok : d < 0 ? PKC.bad : 'var(--muted)'}">${d == null ? x.b + ' %' : (d > 0 ? '+' : '') + d + ' %'}</em></div>`; }).join('')}</div>`;
  // čas: přetahování po oblastech
  const OV = {}; timed.forEach((a) => a.rows.forEach((r) => { const n = areaOf(r.les); OV[n] = OV[n] || { s: 0, t: 0 }; OV[n].s += r.sec || 0; OV[n].t += TXof2(a.key, r.id, C.tx); }));
  const ovs = Object.entries(OV).map(([n, v]) => ({ n, s: v.s / timed.length, t: v.t / timed.length })).sort((x, y) => (y.s - y.t) - (x.s - x.t)).slice(0, 6);
  const k3i = Math.min(3, Math.floor(A.length / 2)), avgOf = (L) => L.reduce((s, a) => s + a.got, 0) / L.length, r1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
  const imp = k3i ? Math.round((avgOf(A.slice(-k3i)) - avgOf(A.slice(0, k3i))) * 10) / 10 : 0, impL = k3i >= 2 ? `průměr posledních ${k3i} testů oproti prvním ${k3i}` : 'od prvního testu', avgAll = avgOf(A);
  return `<div class="pkkpis">${kpi(A.length, A.length === 1 ? 'napsaný test' : A.length < 5 ? 'napsané testy' : 'napsaných testů')}${kpi(last.got + '/50', 'poslední test', pcol(pc(last)))}${kpi(r1(avgAll) + '/50', 'průměrný bodový zisk', pcol(Math.round(avgAll / 50 * 100)))}${kpi((imp >= 0 ? '+' : '') + r1(imp) + ' b', impL, imp >= 0 ? PKC.ok : PKC.bad)}${kpi(best.got + '/50', 'nejlepší')}${gm ? kpi(last.got >= gm ? '✓' : (gm - last.got) + ' b', last.got >= gm ? 'na cíl máš' : 'chybí do cíle', last.got >= gm ? PKC.ok : PKC.warn) : ''}</div>
  <section class="card pkc"><div class="anhead"><h2>Bodový vývoj${pkH('Bodový vývoj')}</h2><span class="small muted">Body z ${C.subj} v každém testu${gm ? ', zelená čára je tvůj cíl' : ''}.</span></div>${lineChart(A.map((a) => ({ x: dfm2(a.at), y: a.got, sub: a.key === 'vstup' ? 'vstupní' : a.nm.replace('Test nanečisto ', 'TN ') })), { max: 50, step: 10, goal: gm, label: 'Body z ${C.subj} v jednotlivých testech' })}</section>
  <div class="pk2">
    <section class="card pkc"><div class="anhead"><h2>Kde se zlepšuješ${pkH('Kde se zlepšuješ')}</h2><span class="small muted">${A.length > 1 ? 'Šedá tečka = tvoje první testy, barevná = poslední.' : 'Úspěšnost po oblastech. Po dalším testu uvidíš posun.'}</span></div>${dumb}</section>
    <section class="card pkc"><div class="anhead"><h2>Kde body padají opakovaně${pkH('Kde body padají opakovaně')}</h2><span class="small muted">Úlohy 1–${C.nTasks} v každém testu: zelená = plný počet, žlutá = část, červená = nic.</span></div><div style="overflow-x:auto">${heatmap(A, C.nTasks)}</div></section>
  </div>
  <section class="card pkc"><div class="anhead"><h2>Jak stíháš čas${pkH('Jak stíháš čas')}</h2><span class="small muted">${timed.length ? 'Z testů, kde se měřil čas po úlohách.' : 'Čas po úlohách se měří u nových testů.'}</span></div>
    <div class="pkkpis" style="margin:0">${avgMin != null ? kpi(avgMin + ' min', 'průměrně z ' + C.min) : ''}${kpi(String(Math.round(emptyAvg * 10) / 10).replace('.', ','), 'průměrně nestihnutých / nevyplněných podúloh', emptyAvg >= 2 ? PKC.bad : emptyAvg >= 1 ? PKC.warn : PKC.ok)}${timed.length ? kpi(mss(timed.reduce((s, a) => s + a.rows.reduce((q, r) => q + Math.max(0, (r.sec || 0) - TXof2(a.key, r.id, C.tx)), 0), 0) / timed.length), 'průměrně navíc oproti doporučení') : ''}</div>
    ${timed.length ? `<div class="pk2" style="margin:0"><div><b class="small">Čas v každém testu (čára = ${C.min} min)</b>${barsH(timed.map((a) => ({ n: dfm2(a.at), v: a.secs / 60, max: C.min + 5, mark: C.min, col: a.secs >= C.min * 60 - 5 ? PKC.bad : PKC.pur, lab: Math.round(a.secs / 60) + ' min' })), { max: C.min + 5 })}</div>
      <div><b class="small">Kde ti čas utíká (tvůj čas vs. doporučený, čára)</b>${barsH(ovs.map((x) => ({ n: x.n, v: x.s, max: Math.max(...ovs.map((y) => Math.max(y.s, y.t))) * 1.05, mark: x.t, col: x.s > 1.3 * x.t ? PKC.bad : PKC.ok, lab: mss(x.s) })), {})}</div></div>` : ''}</section>`;
}
function pkEmpty(h, p, href, btn) { return `<section class="card pkc pkempty"><span style="font-size:40px">📈</span><b style="font-size:20px">${h}</b><p class="muted" style="margin:0;max-width:520px">${p}</p>${href ? `<a class="btn pri" href="${href}">${btn}</a>` : ''}<button type="button" class="linkbtn" data-pkdemo="1">Ukázat, jak to bude vypadat (ukázková data)</button></section>`; }
function pkCJ() { return `<section class="card pkc pkempty"><span style="font-size:40px">📖</span><b style="font-size:20px">Testy z češtiny připravujeme</b><p class="muted" style="margin:0;max-width:560px">Až přibudou, uvidíš tu stejné grafy jako u matiky: bodový vývoj, zlepšení v pravopisu, skladbě, porozumění textu a literatuře, a jak stíháš 60 minut.</p></section>`; }
function pkCJDaily() { return `<section class="card pkc pkempty"><span style="font-size:40px">📖</span><b style="font-size:20px">Denní procvičování z češtiny připravujeme</b><p class="muted" style="margin:0;max-width:560px">Až přibude, uvidíš tu stejné statistiky jako u matiky: kalendář, kolik procvičuješ, úspěšnost po týdnech, jak dlouho si pamatuješ pravopis, skladbu a literaturu a co už umíš.</p></section>`; }
function pkBoth(D) {
  const A = D.A, C = D.C || [], J = D.J || [], gT = goalTarget();
  const avg = (L) => (L.length ? L.reduce((s, a) => s + a.got, 0) / L.length : null), best = (L) => (L.length ? Math.max(...L.map((a) => a.got)) : null), r1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
  const cell = (v) => (v == null ? '<span class="muted">–</span>' : r1(v) + '/50'), sum = (m, c) => (m != null && c != null ? `<b>${r1(m + c)}/100</b>` : m != null ? `<b>${r1(m)} + ?</b>` : '<span class="muted">–</span>');
  const rows = [['Průměrný bodový zisk', 'ze všech testů', avg(A), avg(C)], ['Nejlepší výsledek', 'nejlepší z matiky + nejlepší z češtiny', best(A), best(C)], ['Posledních 3 testů', 'průměr, ukazuje, kde jsi teď', avg(A.slice(-3)), avg(C.slice(-3))]];
  return `<section class="card pkc"><div class="anhead"><h2>Matika + čeština dohromady${pkH('Matika + čeština dohromady')}</h2><span class="small muted">Testy píšeš zvlášť, tak tu body z obou předmětů sčítáme. U přijímaček se počítá součet ze 100.</span></div>
    ${A.length || C.length ? `<div class="scroll"><table><thead><tr><th></th><th>🔢 Matematika</th><th>📖 Čeština</th><th>➕ Dohromady</th></tr></thead><tbody>${rows.map(([n, s, m, c]) => `<tr><td><b>${n}</b><br><span class="small muted">${s}</span></td><td>${cell(m)}</td><td>${cell(c)}</td><td>${sum(m, c)}${gT && m != null && c != null ? `<br><span class="small" style="color:${m + c >= gT ? PKC.ok : PKC.warn}">${m + c >= gT ? 'na cíl ✓' : 'chybí ' + r1(gT - m - c) + ' b do cíle'}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted" style="margin:0">Zatím žádný test.</p>'}
    ${C.length ? '' : '<p class="small muted" style="margin:0">Zatím jsi nenapsal žádný test z češtiny. Do té doby je v součtu jen matika (otazník místo češtiny).</p>'}</section>
    <section class="card pkc"><div class="anhead"><h2>Souhrnné testy${pkH('Souhrnné testy')}</h2><span class="small muted">Matika i čeština v jednom sezení, jako v den přijímaček.</span></div>
    ${J.length ? lineChart(J.map((a) => ({ x: dfm2(a.at), y: a.got })), { max: 100, step: 20, goal: gT, label: 'Body ze souhrnných testů' }) : '<p class="muted" style="margin:0">Souhrnný test je matematika a čeština za sebou. Až ho napíšeš, uvidíš tady graf celkových bodů ze 100.</p>'}</section>
    ${gT ? goalBox(A.length ? A[A.length - 1].got : 0, 50) : '<a class="card gstrip" href="#cil"><span style="font-size:26px">🎯</span><div style="flex:1"><b>Nastav si cílovou školu</b><span class="small muted">Tady pak uvidíš, kolik bodů ti do ní chybí.</span></div><span class="btn">Nastavit →</span></a>'}`;
}
function pkDaily(D) {
  const today = dayNo(), log = D.log, days = Object.keys(log).map(Number), tot = days.reduce((s, d) => s + log[d].n, 0), okc = days.reduce((s, d) => s + log[d].ok, 0);
  let cur = 0; for (let d = today; log[d] || (d === today && log[d - 1]); d--) { if (log[d]) cur++; else if (d !== today) break; }
  let best = 0, run = 0; for (let d = Math.min(...days, today); d <= today; d++) { run = log[d] ? run + 1 : 0; best = Math.max(best, run); }
  const ids = SKILL_IDS(), sk = ids.map((id) => pkSkill(D, id)), dueToday = sk.filter((s) => s.seen && s.due <= today).length;
  // kalendář 16 týdnů (HTML mřížka)
  const wk = 16, mxn = Math.max(1, ...days.map((d) => log[d].n)), d0 = today - ((new Date().getDay() + 6) % 7) - (wk - 1) * 7, MES = ['led', 'úno', 'bře', 'dub', 'kvě', 'čvn', 'čvc', 'srp', 'zář', 'říj', 'lis', 'pro'];
  let active = 0, sumN = 0; for (let d = d0; d <= today; d++) if (log[d]) { active++; sumN += log[d].n; }
  const lvl = (v) => (!v ? 0 : v <= mxn * 0.25 ? 1 : v <= mxn * 0.5 ? 2 : v <= mxn * 0.75 ? 3 : 4);
  let monthRow = '', lastM = -1; for (let w = 0; w < wk; w++) { const m = new Date((d0 + w * 7) * 864e5).getMonth(); monthRow += `<span>${m !== lastM ? MES[m] : ''}</span>`; lastM = m; }
  let cells = ''; for (let i = 0; i < 7; i++) { cells += `<span class="pkcd">${['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'][i]}</span>`; for (let w = 0; w < wk; w++) { const d = d0 + w * 7 + i, v = log[d] ? log[d].n : 0;
    cells += d > today ? '<i class="pkcx"></i>' : `<i class="pkc${lvl(v)}${d === today ? ' pkct' : ''}" title="${new Date(d * 864e5).toLocaleDateString('cs-CZ', { weekday: 'short', day: 'numeric', month: 'numeric' })}: ${v ? v + (v === 1 ? ' příklad' : v < 5 ? ' příklady' : ' příkladů') : 'nic'}"></i>`; } }
  const cal = `<div class="pkcalsum"><span><b>${active}</b> ${active === 1 ? 'den' : active < 5 && active > 0 ? 'dny' : 'dní'} s procvičováním z ${Math.min(wk * 7, today - d0 + 1)}</span><span><b>${active ? Math.round(sumN / active) : 0}</b> příkladů průměrně za den</span></div>
    <div style="overflow-x:auto"><div class="pkcal" style="--wk:${wk}"><span></span>${monthRow}${cells}</div></div>
    <div class="pkclegend"><span>méně</span>${[0, 1, 2, 3, 4].map((k) => `<i class="pkc${k}"></i>`).join('')}<span>více</span><span style="margin-left:12px"><i class="pkc2 pkct" style="display:inline-block;vertical-align:middle"></i> dnes</span></div>`;
  // předpověď 14 dní
  const wv = [...Array(8)].map((_, i) => { const a = today - (7 - i) * 7 - 6; let n = 0, o = 0; for (let d = a; d <= a + 6; d++) if (log[d]) { n += log[d].n; o += log[d].ok; } return { a, n, o }; }), wmx = Math.max(1, ...wv.map((w) => w.n));
  const fcHtml = `<div class="pkfc pkwkc">${wv.map((w) => `<div title="Týden od ${dfm2(w.a * 864e5)}: ${w.n} příkladů, z toho ${w.o} správně"><em>${w.n || ''}</em><b class="pkwk" style="height:${w.n / wmx * 100}%">${w.n - w.o ? `<i style="flex:${w.n - w.o};background:${PKC.bad}"></i>` : ''}${w.o ? `<i style="flex:${w.o};background:${PKC.ok}"></i>` : ''}</b><span>${dfm2(w.a * 864e5)}</span></div>`).join('')}</div><div class="pkleg"><span><i style="background:${PKC.ok}"></i>správně</span><span><i style="background:${PKC.bad}"></i>chybně</span></div>`;
  // intervaly (krabičky)
  const BX = [['nové', 0], ['1 den', 1], ['2 dny', 2], ['4 dny', 3], ['7 dní', 4], ['14 dní', 5]], bc = BX.map(([, b]) => sk.filter((s) => (b === 0 ? !s.seen : s.seen && s.box === b)).length), bmx = Math.max(1, ...bc);
  const bxHtml = barsH(BX.map(([n, b], i) => ({ n, v: bc[i], max: bmx, col: b === 0 ? PKC.grey : b === 1 ? PKC.bad : b <= 3 ? PKC.warn : PKC.ok, lab: bc[i] + ' ' + (bc[i] === 1 ? 'lekce' : bc[i] < 5 && bc[i] > 0 ? 'lekce' : 'lekcí') })), { max: bmx });
  const bxCol = (b) => (b === 0 ? PKC.grey : b === 1 ? PKC.bad : b <= 3 ? PKC.warn : PKC.ok);
  const bxList = `<div class="pkbxl">${BX.map(([n, b]) => { const L = ids.filter((id, j) => (b === 0 ? !sk[j].seen : sk[j].seen && sk[j].box === b)); return L.length ? `<div class="pkbxg"><b style="color:${bxCol(b)}">${b === 0 ? 'Nová, zatím neprocvičená' : 'Vrací se za ' + n}</b><div>${L.map((id) => `<a class="pkbxt" href="${lesInfo(id).href || '#prehled'}"><i style="background:${bxCol(b)}"></i>${lessonName(id)}</a>`).join('')}</div></div>` : ''; }).join('')}</div>`;
  // úspěšnost po týdnech
  const weeks = [...Array(8)].map((_, i) => { const a = today - (7 - i) * 7 - 6, b = today - (7 - i) * 7; let n = 0, o = 0; for (let d = a; d <= b; d++) if (log[d]) { n += log[d].n; o += log[d].ok; } return { x: dfm2(a * 864e5), y: n ? Math.round(o / n * 100) : null }; }).filter((w) => w.y != null);
  const lv = [0, 0, 0, 0]; ids.forEach((id) => { const s = pkSkill(D, id); lv[!s.seen ? 0 : s.box <= 1 ? 1 : s.box <= 3 ? 2 : 3]++; });
  if (!tot && !PK.demo) return pkEmpty('Zatím jsi neprocvičoval.', 'Každý den 15 minut. Tady pak uvidíš kalendář, kolik toho máš za sebou, jak ti to jde po týdnech a co už umíš.', '#denni', 'Začít dnešní dávku →');
  return `<div class="pkkpis">${kpi('🔥 ' + cur, cur === 1 ? 'den v řadě' : cur > 1 && cur < 5 ? 'dny v řadě' : 'dní v řadě')}${kpi(best, 'nejdelší série')}${kpi(tot, 'procvičených příkladů')}${kpi(tot ? Math.round(okc / tot * 100) + ' %' : '–', 'správně', tot ? pcol(Math.round(okc / tot * 100)) : '')}${kpi(dueToday, (dueToday === 1 ? 'lekce' : dueToday > 1 && dueToday < 5 ? 'lekce' : 'lekcí') + ' na řadě dnes', dueToday ? PKC.warn : PKC.ok)}</div>
  <section class="card pkc"><div class="anhead"><h2>Kalendář procvičování${pkH('Kalendář procvičování')}</h2><span class="small muted">Posledních 16 týdnů. Čím tmavší, tím víc příkladů.</span></div><div style="overflow-x:auto">${cal}</div></section>
  <div class="pk2">
    <section class="card pkc"><div class="anhead"><h2>Kolik procvičuješ${pkH('Kolik procvičuješ')}</h2><span class="small muted">Příklady za každý z posledních 8 týdnů, správně a chybně.</span></div>${fcHtml}</section>
    <section class="card pkc"><div class="anhead"><h2>Jak dlouho si to pamatuješ${pkH('Jak dlouho si to pamatuješ')}</h2><span class="small muted">Za kolik dní se téma vrátí. Čím delší interval, tím líp ho umíš.</span></div>${bxHtml}${bxList}</section>
  </div>
  <div class="pk2">
    <section class="card pkc"><div class="anhead"><h2>Úspěšnost po týdnech${pkH('Úspěšnost po týdnech')}</h2><span class="small muted">Kolik příkladů máš správně.</span></div>${weeks.length ? lineChart(weeks, { max: 100, step: 25, label: 'Úspěšnost po týdnech v procentech' }) : '<p class="muted" style="margin:0">Po prvním týdnu tu bude graf.</p>'}</section>
    <section class="card pkc"><div class="anhead"><h2>Co už umíš${pkH('Co už umíš')}</h2><span class="small muted">Každá lekce zvlášť, podle testů, mini-testů a procvičování.</span></div>
      <div class="smbar" style="height:16px">${[3, 2, 1, 0].map((b) => (lv[b] ? `<i style="flex:${lv[b]};background:${LV3[b].c}"></i>` : '')).join('')}</div>
      <div class="pkleg">${[3, 2, 1, 0].map((b) => `<span><i style="background:${LV3[b].c}"></i><b>${lv[b]}</b> ${LV3[b].n.toLowerCase()}</span>`).join('')}</div>
      <ul class="smlist" style="padding:0;max-height:300px;overflow:auto">${ids.map((id) => { const s = pkSkill(D, id), l = !s.seen ? 0 : s.box <= 1 ? 1 : s.box <= 3 ? 2 : 3, d = s.due - today; return `<li><a href="${lesInfo(id).href || '#prehled'}"><i style="background:${LV3[l].c}"></i><span class="smname">${lessonName(id)}</span><span class="smtag" style="background:${LV3[l].bg};color:${LV3[l].c}">${LV3[l].n}</span><span class="small muted smnext">${s.seen ? (d <= 0 ? 'na řadě dnes' : 'znovu za ' + d + ' ' + (d === 1 ? 'den' : d < 5 ? 'dny' : 'dní')) : ''}</span></a></li>`; }).join('')}</ul></section>
  </div>`;
}
const bodu100 = (n) => `${n} ${n === 1 ? 'bod' : n < 5 && n > 0 ? 'body' : 'bodů'}`;
function goalBox(mathGot, mathMax = 50, compact = false) {
  const g = goalOf(), T = goalTarget(); if (!T) return '';
  const est = Math.round(mathGot / mathMax * 100), tm = Math.ceil(T / 2), diff = mathGot - tm;
  const rows = g.schools.map((s, i) => Object.assign({ pr: i + 1 }, s)).filter((s) => s.name && +s.body).map((s) => { const need = Math.ceil(+s.body / 2), ok = mathGot >= need;
    return `<div class="grow"><span class="gdot" style="background:${ok ? '#16A34A' : '#DC2626'}"></span><b style="flex:1 1 180px"><span class="small muted" style="font-weight:700">${s.pr}. priorita · </span>${esc(s.name)}</b><span class="small muted">v roce 2026 stačilo ${s.body} b${s.db ? ', průměr přijatých ' + s.db.avg + ' b' : ''} → z matiky ~${need}</span><span class="gtag" style="background:${ok ? '#E7F7EC' : '#FDECEC'};color:${ok ? '#15803D' : '#DC2626'}">${ok ? 'podle 2026 přijat ✓' : 'zatím chybí ' + bodu100(need - mathGot)}</span></div>`; }).join('');
  return `<section class="card ancard gbox"><div class="anhead"><h2>🎯 Jak jsi na tom vůči cíli</h2>${compact ? '' : '<a class="small" href="#cil">upravit cíl</a>'}</div>
    <div class="gbar"><div class="gfill" style="width:${Math.min(100, mathGot / mathMax * 100)}%;background:${diff >= 0 ? '#16A34A' : '#D97706'}"></div><div class="gmark" style="left:${Math.min(100, tm / mathMax * 100)}%"><span>cíl ${tm}</span></div></div>
    <p style="margin:0;font-size:17px">Z matiky máš <b>${mathGot} z ${mathMax}</b>. Na tvůj cíl ${T} bodů ze 100 potřebuješ z matiky zhruba <b>${tm}</b>. ${diff >= 0 ? '<b style="color:var(--ok)">To teď máš. ✓</b>' : `<b style="color:var(--warn)">Chybí ti ${bodu100(-diff)}.</b>`}</p>
    ${rows ? `<div style="display:flex;flex-direction:column;gap:8px">${rows}</div>` : ''}
    <p class="small muted" style="margin:0">Odhad: zatím počítáme jen matiku a bereme, že z češtiny máš podobně (polovinu cíle). Hranice jsou z přijímaček 2026 (Cermat, 1. kolo). Rok od roku se mění a některé školy počítají i vysvědčení, takže si nech rezervu.</p></section>`;
}
PKINFO['průměrně z 60'] = [PKINFO['průměrně z 70'][0], PKINFO['průměrně z 70'][1].map((t) => t.replace(/70/g, '60'))];
const PKM = { subj: 'matiky', empty1: 'Zatím nemáš napsaný žádný test z matiky.', empty2: 'Napiš vstupní test zdarma a tady uvidíš, jak se zlepšuješ, kde ztrácíš body a jak stíháš čas.', href: '#testy', nTasks: 16, min: 70, tx: 84 };
const PKCZ = { subj: 'češtiny', empty1: 'Zatím nemáš napsaný žádný test z češtiny.', empty2: 'Napiš test nanečisto z češtiny a tady uvidíš, jak se zlepšuješ, kde ztrácíš body a jak stíháš čas.', href: '#testy', nTasks: 30, min: 60, tx: 120 };
const pkMath = (D) => pkTest(D, PKM), pkCzTests = (D) => pkTest(D, PKCZ);
function pkSouhrn(D) {
  const J = D.J || [], gT = goalTarget(), g = goalOf();
  if (!J.length) return pkEmpty('Zatím nemáš napsaný žádný souhrnný test.', 'Souhrnný test je matematika a čeština za sebou, jako v den přijímaček. Tady uvidíš celkové body ze 100 a jak na tom jsi vůči školám, na které chceš.', '/souhrnny-test', 'Spustit souhrnný test →');
  const r1 = (v) => String(Math.round(v * 10) / 10).replace('.', ','), last = J[J.length - 1], best = J.reduce((x, a) => (a.got > x.got ? a : x)), avg = J.reduce((s, a) => s + a.got, 0) / J.length;
  const k3 = Math.min(3, Math.floor(J.length / 2)), avgOf = (L) => L.reduce((s, a) => s + a.got, 0) / L.length, imp = k3 ? Math.round((avgOf(J.slice(-k3)) - avgOf(J.slice(0, k3))) * 10) / 10 : 0;
  const pc = (v) => Math.round(v / 100 * 100);
  const kp = `<div class="pkkpis">${kpi(J.length, J.length === 1 ? 'souhrnný test' : J.length < 5 ? 'souhrnné testy' : 'souhrnných testů')}${kpi(r1(last.got) + '/100', 'poslední test', pcol(pc(last.got)))}${kpi(r1(avg) + '/100', 'průměr', pcol(pc(avg)))}${kpi(best.got + '/100', 'nejlepší')}${J.length > 1 ? kpi((imp >= 0 ? '+' : '') + r1(imp) + ' b', k3 >= 2 ? `průměr posledních ${k3} testů oproti prvním ${k3}` : 'od prvního testu', imp >= 0 ? PKC.ok : PKC.bad) : ''}${gT ? kpi(last.got >= gT ? '✓' : r1(gT - last.got) + ' b', last.got >= gT ? 'na cíl máš' : 'chybí do cíle', last.got >= gT ? PKC.ok : PKC.warn) : ''}</div>`;
  const chart = `<section class="card pkc"><div class="anhead"><h2>Body ze souhrnných testů</h2><span class="small muted">Matematika + čeština dohromady, ze 100 bodů${gT ? '. Zelená čára je tvůj cíl' : ''}.</span></div>${lineChart(J.map((a, i) => ({ x: dfm2(a.at), y: a.got, sub: 'test ' + (i + 1) })), { max: 100, step: 20, goal: gT, label: 'Body ze souhrnných testů' })}</section>`;
  const parts = `<div class="pk2"><section class="card pkc"><div class="anhead"><h2>🔢 Matematika v souhrnných testech</h2><span class="small muted">Body z 50.</span></div>${barsH(J.map((a, i) => ({ n: dfm2(a.at), v: a.m, max: 50, col: pcol(a.m * 2), lab: r1(a.m) + '/50' })), { max: 50 })}</section>
    <section class="card pkc"><div class="anhead"><h2>📖 Čeština v souhrnných testech</h2><span class="small muted">Body z 50.</span></div>${barsH(J.map((a, i) => ({ n: dfm2(a.at), v: a.c, max: 50, col: pcol(a.c * 2), lab: r1(a.c) + '/50' })), { max: 50 })}</section></div>`;
  const sch = g.schools.map((s, i) => Object.assign({ pr: i + 1 }, s)).filter((s) => s.name && +s.body);
  const l3 = avgOf(J.slice(-3));
  const schools = sch.length ? `<section class="card pkc"><div class="anhead"><h2>🎯 Školy, na které chceš</h2><a class="small" href="#cil">upravit cíl</a></div>
    <p class="small muted" style="margin:0">Porovnáváme body ze souhrnných testů (ze 100) s hranicí, která stačila v roce 2026 (Cermat, 1. kolo). Rok od roku se mění a některé školy počítají i vysvědčení, takže si nech rezervu.</p>
    <div style="display:flex;flex-direction:column;gap:12px">${sch.map((s) => { const need = +s.body, d = last.got - need, okn = J.filter((a) => a.got >= need).length, okc = d >= 0 ? PKC.ok : d >= -5 ? PKC.warn : PKC.bad;
      return `<div class="grow" style="flex-wrap:wrap"><span class="gdot" style="background:${okc}"></span><b style="flex:1 1 220px"><span class="small muted" style="font-weight:700">${s.pr}. priorita · </span>${esc(s.name)}</b><span class="small muted">v roce 2026 stačilo ${need} b${s.db ? ', průměr přijatých ' + s.db.avg + ' b' : ''}</span><span class="gtag" style="color:${okc}">${d >= 0 ? 'poslední test +' + r1(d) + ' b' : 'chybí ' + r1(-d) + ' b'}</span>
      <div class="gbar" style="flex:1 1 100%"><div class="gfill" style="width:${Math.min(100, last.got)}%;background:${okc}"></div><div class="gmark" style="left:${Math.min(100, need)}%"><span>${need}</span></div></div>
      <span class="small muted" style="flex:1 1 100%">Hranici ${okn === 0 ? 'zatím nepřekonal žádný test' : okn === J.length ? J.length === 1 ? 'překonal tvůj test' : 'překonaly všechny tvoje testy' : okn + ' z ' + J.length + ' testů'}${J.length > 1 ? '. Průměr posledních ' + Math.min(3, J.length) + ' testů: ' + r1(l3) + ' b' : ''}.</span></div>`; }).join('')}</div></section>`
    : '<a class="card gstrip" href="#cil"><span style="font-size:26px">🎯</span><div style="flex:1"><b>Nastav si školy, na které chceš</b><span class="small muted">Tady pak uvidíš, jak jsi na tom u každé z nich.</span></div><span class="btn">Nastavit →</span></a>';
  return kp + chart + schools + parts;
}

  return { pkMath, pkCzTests, pkSouhrn, pkBoth, pkDaily, pkCJ, pkCJDaily, pkEmpty, pkDemo };
}
