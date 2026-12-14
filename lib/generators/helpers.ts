// @ts-nocheck
// AUTOMATICKY VYGENEROVÁNO scripts/port-generators.mjs z docs/prototyp.html. Neupravuj ručně.
// Pomocné funkce generátorů úloh (zlomky, HTML výpisy, obrázky). Náhoda je seedovaná (rnd).
import { rnd } from './rng';

export const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const lcm = (a, b) => a / gcd(a, b) * b;
export const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
export const add = (x, y) => F(x.n * y.d + y.n * x.d, x.d * y.d);
export const sub = (x, y) => F(x.n * y.d - y.n * x.d, x.d * y.d);
export const mul = (x, y) => F(x.n * y.n, x.d * y.d);
export const div = (x, y) => F(x.n * y.d, x.d * y.n);
export const fr = (n, d) => d === 1 ? `<span>${n < 0 ? '−' + (-n) : n}</span>` : `<span class="fr"><span>${n < 0 ? '−' + (-n) : n}</span><span>${d}</span></span>`;
export const frF = (x) => fr(x.n, x.d);
export const mx = (w, f) => `<span class="mix"><span class="w">${w}</span>${f}</span>`;
export const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
export const pick = (arr) => arr[ri(0, arr.length - 1)];
export const randFr = () => { const d = ri(2, 9); return F(ri(1, d - 1), d); };
export const properFr = () => { let x; do { x = randFr(); } while (x.d === 1); return x; };

export const M = (x) => `<span class="math" style="display:inline-flex;font-size:22px;vertical-align:middle">${x}</span>`;
export const nf = (x) => (Math.round(x * 1000) / 1000).toLocaleString('cs-CZ');
export const bars = (labels, vals, col = '#8B73FF', unit = '') => { const mx2 = Math.max(...vals), W = 60, H = 160; return `<svg width="${labels.length * W + 40}" height="${H + 68}" viewBox="0 -18 ${labels.length * W + 40} ${H + 68}" style="overflow:visible" role="img" aria-label="Sloupcový graf" data-x="" style="max-width:100%;overflow:visible">${[0, 0.25, 0.5, 0.75, 1].map((f) => `<line x1="34" x2="${labels.length * W + 40}" y1="${10 + H - f * H}" y2="${10 + H - f * H}" stroke="var(--line)"/><text x="28" y="${14 + H - f * H}" text-anchor="end" font-size="12" fill="var(--faint)">${Math.round(f * mx2)}</text>`).join('')}${vals.map((v, i) => `<rect x="${44 + i * W}" y="${10 + H - v / mx2 * H}" width="${W - 20}" height="${v / mx2 * H}" rx="6" fill="${col}"/><text x="${44 + i * W + (W - 20) / 2}" y="${H + 30}" text-anchor="middle" font-size="13" fill="var(--ink)">${labels[i]}</text><text x="${44 + i * W + (W - 20) / 2}" y="${4 + H - v / mx2 * H}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${v}${unit}</text>`).join('')}</svg>`; };
export const xs = (st) => `<ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:12px;text-align:left">${st.map(([w, c]) => `<li style="line-height:1.5"><span>${w}</span>${c ? `<div class="math" style="font-size:19px;margin-top:4px;display:block">${c}</div>` : ''}</li>`).join('')}</ol>`;
export const neg = (v) => (v < 0 ? '−' + nf(-v) : nf(v));
export const sm = (t) => `<div class="math" style="font-size:20px">${t}</div>`;
export const hl = (t) => `<mark style="background:var(--blueT);color:var(--blueD);padding:1px 8px;border-radius:8px;box-shadow:inset 0 0 0 2px var(--blue)">${t}</mark>`;
export const dnum = (k, p) => { const s = String(Math.abs(k)).padStart(p + 1, '0'); let r = p ? s.slice(0, -p) + ',' + s.slice(-p) : s; if (p) r = r.replace(/0+$/, '').replace(/,$/, ''); return (k < 0 ? '−' : '') + r; };
export const PD = (t) => { let s = ''; t.forEach(([c, v]) => { if (!c) return; const a = Math.abs(c), co = a === 1 && v ? '' : String(a); s += s ? (c < 0 ? ' − ' : ' + ') + co + v : (c < 0 ? '−' : '') + co + v; }); return s || '0'; };
export const PE = (t) => t.filter(([c]) => c).map(([c, v]) => `(${c})*${v ? v : '1'}`).join('+') || '0';
export const tm = (c, v = '') => (c < 0 ? ' − ' : ' + ') + (Math.abs(c) === 1 && v ? '' : Math.abs(c)) + v; /* člen se znaménkem */
export const tm1 = (c, v = '') => (c < 0 ? '−' : '') + (Math.abs(c) === 1 && v ? '' : Math.abs(c)) + v; /* první člen */
export const ng = (v) => (v < 0 ? '(−' + Math.abs(v) + ')' : String(v)); /* záporné číslo do závorky */
export const frSol = (a, b, op) => { const L = lcm(a.d, b.d), ka = L / a.d, kb = L / b.d, n = op === '+' ? a.n * ka + b.n * kb : a.n * ka - b.n * kb, r = F(n, L);
  const st = [[`Společný jmenovatel je nejmenší společný násobek ${a.d} a ${b.d}:`, `n(${a.d}; ${b.d}) = ${L}`], ['Rozšiř oba zlomky na jmenovatel ' + L + ':', `${frF(a)} ${op === '+' ? '+' : '−'} ${frF(b)} = ${fr(a.n * ka, L)} ${op === '+' ? '+' : '−'} ${fr(b.n * kb, L)}`], ['Čitatele ' + (op === '+' ? 'sečti' : 'odečti') + ', jmenovatel opiš:', `${fr(n, L)}`]];
  if (r.d !== L) st.push(['Zkrať na základní tvar:', `${fr(n, L)} = ${frF(r)}`]); return st; };
export const nicePair = () => { let a, b; do { a = properFr(); b = properFr(); } while (a.d === b.d || lcm(a.d, b.d) > 36); return [a, b]; };
export const GS = 'stroke="#6D4AFF" stroke-width="2.5" stroke-linejoin="round"', GF = 'fill="rgba(109,74,255,.13)"', GH = 'stroke="#D97706" stroke-width="2.2" stroke-dasharray="6 5"', GT = 'fill="currentColor" font-size="16" font-weight="700" font-family="inherit"';
export const gsvg = (w, h, inner, lab) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto;overflow:visible" role="img" aria-label="${lab}">${inner}</svg>`;
export const gt = (x, y, t, a = 'middle', c = '') => `<text x="${x}" y="${y}" text-anchor="${a}" ${GT}${c ? ` style="fill:${c}"` : ''}>${t}</text>`;
export const figL = (A, B, x, y) => gsvg(400, 225, `<g transform="translate(40 0)">` + `<path d="M20 200 L300 200 L300 ${20 + 180 * y / B} L${300 - 280 * x / A} ${20 + 180 * y / B} L${300 - 280 * x / A} 20 L20 20 Z" ${GF} ${GS}/><path d="M${300 - 280 * x / A} 20 L300 20 L300 ${20 + 180 * y / B}" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="6 5"/>${gt(160, 218, A + ' cm')}${gt(14, 112, B + ' cm', 'end')}${gt(300 - 140 * x / A, 14, x + ' cm')}${gt(306, 20 + 90 * y / B, y + ' cm', 'start')}</g>`, 'Obdélník s odříznutým rohem');
export const cs = (c, t) => `<span style="color:${c};font-weight:800">${t}</span>`;
export const sirkyFig = (n, max = 5) => { let r = '', W = 44; for (let i = 0; i < n; i++) { const x = 6 + i * W; r += `<line x1="${x}" y1="6" x2="${x + W}" y2="6"/><line x1="${x}" y1="${6 + W}" x2="${x + W}" y2="${6 + W}"/>`; if (i === 0) r += `<line x1="${x}" y1="6" x2="${x}" y2="${6 + W}"/>`; r += `<line x1="${x + W}" y1="6" x2="${x + W}" y2="${6 + W}"/>`; } return `<svg width="${12 + n * W}" height="${12 + W}" viewBox="0 0 ${12 + n * W} ${12 + W}" role="img" aria-label="${n} čtverce ze sirek"><g stroke="#D97706" stroke-width="5" stroke-linecap="round">${r}</g></svg>`; };
export const crossFig = (n) => { const c = 12, sz = 2 * n + 1, W = sz * c + 4; let r = ''; const sq = (i, j) => { r += `<rect x="${2 + i * c}" y="${2 + j * c}" width="${c - 2}" height="${c - 2}" rx="2" fill="#DB2777"/>`; }; sq(n, n); for (let k = 1; k <= n; k++) { sq(n - k, n); sq(n + k, n); sq(n, n - k); sq(n, n + k); } return `<svg width="${W}" height="${W}" viewBox="0 0 ${W} ${W}" role="img" aria-label="${n}. obrazec">${r}</svg>`; };
export const crossRow = () => `<div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:28px">${[1, 2, 3].map((n) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${crossFig(n)}<span class="small muted">${n}. obrazec</span></div>`).join('')}</div>`;
export const colsFig = (hs, lab) => { const c = 12, h = Math.max(...hs), W = hs.length * c + 2, H = h * c + 2; let r = ''; hs.forEach((k, i) => { for (let j = 0; j < k; j++) r += `<rect x="${2 + i * c}" y="${2 + (h - 1 - j) * c}" width="${c - 2}" height="${c - 2}" rx="2" fill="#DB2777"/>`; }); return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">${r}</svg>`; };
export const figRow = (f) => `<div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:28px">${[1, 2, 3].map((n) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${f(n)}<span class="small muted">${n}. obrazec</span></div>`).join('')}</div>`;
export const rule = (d, c) => (c === 0 ? `${d}n` : c < 0 ? `${d}n − ${-c}` : `${d}n + ${c}`);
export const sklon = (n, a, b, c) => (n === 1 ? a : n >= 2 && n <= 4 ? b : c);

export const pie = (sl) => { let a0 = -Math.PI / 2; const R = 80, C = 90; const P = (a) => `${(C + R * Math.cos(a)).toFixed(2)} ${(C + R * Math.sin(a)).toFixed(2)}`; const paths = sl.map(([, v, c]) => { const a1 = a0 + v / 100 * 2 * Math.PI, d = `M${C} ${C} L${P(a0)} A${R} ${R} 0 ${v > 50 ? 1 : 0} 1 ${P(a1)}Z`; a0 = a1; return `<path d="${d}" fill="${c}" stroke="var(--soft)" stroke-width="2"/>`; }).join(''); return `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:20px 28px"><svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Kruhový graf">${paths}</svg><ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;font-weight:600">${sl.map(([l, v, c]) => `<li style="display:flex;align-items:center;gap:10px"><i style="width:16px;height:16px;border-radius:5px;background:${c};flex:none"></i>${l} ${v} %</li>`).join('')}</ul></div>`; };
export const bodu = (n) => `${n} ${n === 1 ? 'bod' : n < 5 ? 'body' : 'bodů'}`;
