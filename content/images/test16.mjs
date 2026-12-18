// Ilustrační obrázky k úlohám 16 v testech nanečisto, kde je prototyp neměl (n2, n3).
// Načítá je scripts/extract-prototype.mjs: doplní se jen tam, kde úloha obrázek nemá. Ukazují jen to, co je v zadání.
const INK = '#1B1440', GRAY = '#B7BDCB';
const fig = (svg, cap) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${svg}<span class="small muted">${cap}</span></div>`;
const row = (items) => `<div style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:center">${items.join('')}</div>`;

// n2: obdélníky ze čtverečků, n-tý obrazec má n řad po (n + 1) čtverečcích. Ukázané jsou 1.–3. obrazec, jako v zadání.
function rect(n, c = 20) {
  const w = (n + 1) * c, h = n * c;
  let cells = '';
  for (let r = 0; r < n; r++) for (let s = 0; s <= n; s++) cells += `<rect x="${s * c}" y="${r * c}" width="${c}" height="${c}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
  return `<svg width="${w + 4}" height="${h + 4}" viewBox="-2 -2 ${w + 4} ${h + 4}" role="img" aria-label="${n}. obrazec: ${n} × ${n + 1} čtverečků">${cells}</svg>`;
}
const n2 = row([1, 2, 3].map((n) => fig(rect(n), `${n}. obrazec (${n} × ${n + 1})`)).concat(`<span style="font-size:22px;font-weight:800;color:${INK};padding-bottom:28px">…</span>`));

// n3: kvíz o 8 kolech. Start 8 žetonů, otázka stojí 1 žeton, výhry za správné odpovědi.
function coin(x, y, t = '') {
  return `<g><circle cx="${x}" cy="${y}" r="11" fill="#FCD34D" stroke="#B45309" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="#B45309" stroke-width="1"/>${t ? `<text x="${x}" y="${y + 4}" font-size="10" font-weight="800" text-anchor="middle" fill="#7C2D12">${t}</text>` : ''}</g>`;
}
function quiz() {
  let s = `<svg width="360" height="214" viewBox="0 0 360 214" role="img" aria-label="Kvíz: 8 kol, start 8 žetonů, otázka za 1 žeton, lehká správně 2 žetony, těžká správně 3 žetony" font-family="Plus Jakarta Sans,system-ui,sans-serif">`;
  s += `<text x="0" y="16" font-size="13" font-weight="800" fill="${INK}">Start: 8 žetonů</text>`;
  for (let k = 0; k < 8; k++) s += coin(14 + k * 26, 36);
  s += `<text x="0" y="76" font-size="13" font-weight="800" fill="${INK}">8 kol: v každém koupíš 1 otázku, nebo kolo vynecháš</text>`;
  for (let k = 0; k < 8; k++) s += `<rect x="${k * 44 + 1}" y="86" width="38" height="30" rx="6" fill="#fff" stroke="${INK}" stroke-width="1.5"/><text x="${k * 44 + 20}" y="106" font-size="12" font-weight="700" text-anchor="middle" fill="${INK}">${k + 1}.</text>`;
  const L = (y, a, b, c) => `<g transform="translate(0 ${y})">${a}<text x="34" y="5" font-size="13" fill="${INK}">${b}</text><text x="358" y="5" font-size="13" font-weight="800" text-anchor="end" fill="${c[0]}">${c[1]}</text></g>`;
  s += `<line x1="0" y1="132" x2="360" y2="132" stroke="${GRAY}"/>`;
  s += L(150, coin(12, 0, '−1'), 'otázka (lehká i těžká)', [INK, '−1 žeton']);
  s += L(176, `<rect x="2" y="-10" width="20" height="20" rx="4" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/><text x="12" y="5" font-size="12" font-weight="800" text-anchor="middle" fill="#15803D">L</text>`, '4 lehké otázky, správně', ['#15803D', '+2 žetony']);
  s += L(202, `<rect x="2" y="-10" width="20" height="20" rx="4" fill="#EDE9FE" stroke="#6D4AFF" stroke-width="1.5"/><text x="12" y="5" font-size="12" font-weight="800" text-anchor="middle" fill="#5534DB">T</text>`, '4 těžké otázky, správně (špatně: 0)', ['#5534DB', '+3 žetony']);
  return s + '</svg>';
}
const n3 = `<div style="display:flex;justify-content:center">${quiz()}</div>`;

export const TEST16_IMG = { n2: n2, n3: n3 };
