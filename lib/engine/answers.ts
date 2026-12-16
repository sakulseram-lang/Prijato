// Kontrola odpovědí. Port z prototypu (parseNum, chkA, exprEq), ale bez eval/Function.

export type AnswerSpec = {
  /** číselná odpověď */
  a?: number;
  /** očekává se zlomek v základním tvaru */
  frac?: boolean;
  /** algebraický výraz (ověřuje se dosazením) */
  ex?: string;
  /** výraz musí být rozložen na součin (obsahuje závorku) */
  fac?: boolean;
};

const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

export function parseNum(input: string): number | null {
  const s = String(input).replace(/[\s ]/g, '').replace(/[−–]/g, '-');
  const m = s.match(/^-?\d+(?:[.,]\d+)?(?:\/\d+)?/);
  if (!m) return null;
  const t = m[0];
  if (t.includes('/')) {
    const [a, b] = t.split('/');
    return +b ? parseFloat(a.replace(',', '.')) / +b : null;
  }
  return parseFloat(t.replace(',', '.'));
}

const same = (a: number | null, b: number) => a != null && Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));

// ---- výrazy: bezpečný rekurzivní parser (+ − · : ^ závorky, násobení zápisem vedle sebe) ----
type Vars = Record<string, number>;
const VAR_NAMES = 'xyabnr';

export function evalExpr(str: string, vars: Vars): number {
  const s = String(str)
    .toLowerCase()
    .replace(/\s/g, '')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/,/g, '.')
    .replace(/[−–]/g, '-')
    .replace(/[·×]/g, '*')
    .replace(/:/g, '/');
  if (!s || !new RegExp(`^[0-9${VAR_NAMES}+\\-*/^().]*$`).test(s)) return NaN;
  let i = 0;
  const peek = () => s[i];
  const fail = (): never => {
    throw new Error('syntax');
  };

  // expr := term (('+'|'-') term)*
  function expr(): number {
    let v = term();
    while (peek() === '+' || peek() === '-') v = s[i++] === '+' ? v + term() : v - term();
    return v;
  }
  // term := unary ((('*'|'/') unary) | implicitní součin)*
  function term(): number {
    let v = unary();
    for (;;) {
      const c = peek();
      if (c === '*') { i++; v *= unary(); }
      else if (c === '/') { i++; v /= unary(); }
      else if (c !== undefined && (c === '(' || VAR_NAMES.includes(c) || /\d|\./.test(c))) v *= power();
      else return v;
    }
  }
  function unary(): number {
    if (peek() === '-') { i++; return -unary(); }
    if (peek() === '+') { i++; return unary(); }
    return power();
  }
  // power := atom ('^' unary)?   (^ je pravě asociativní)
  function power(): number {
    const base = atom();
    if (peek() === '^') { i++; return Math.pow(base, unary()); }
    return base;
  }
  function atom(): number {
    const c = peek();
    if (c === '(') {
      i++;
      const v = expr();
      if (peek() !== ')') fail();
      i++;
      return v;
    }
    if (c !== undefined && VAR_NAMES.includes(c)) { i++; return vars[c]; }
    const m = s.slice(i).match(/^\d*\.?\d+|^\d+\.?/);
    if (!m) return fail();
    i += m[0].length;
    return parseFloat(m[0]);
  }

  try {
    const v = expr();
    if (i !== s.length) return NaN;
    return v;
  } catch {
    return NaN;
  }
}

const SAMPLES = [
  { x: 1.7, y: -0.6, a: 2.3, b: -1.1 },
  { x: -2.4, y: 3.1, a: -0.7, b: 1.9 },
  { x: 0.35, y: 1.25, a: 3.2, b: 0.4 },
];

/** Žák často píše „na druhou“ jako x2 (3x2 = 3x²). Přepíše písmeno či zavřenou závorku s dvojkou na mocninu. */
export const squareNotation = (s: string): string => String(s).toLowerCase().replace(/([xyabnr)])\s*2(?![\d.,])/g, '$1^2');

function exprEqRaw(given: string, correct: string): boolean {
  for (const v of SAMPLES) {
    const vars: Vars = { ...v, n: v.x * 0.7 + 0.31, r: v.y * 1.3 - 0.17 };
    const g = evalExpr(given, vars);
    const c = evalExpr(correct, vars);
    if (!isFinite(g) || Math.abs(g - c) > 1e-6 * Math.max(1, Math.abs(c))) return false;
  }
  return true;
}

/** Výrazy se porovnávají dosazením. Zápis x2 se uznává jako x na druhou (a zápis ² a ^2 také). */
export function exprEq(given: string, correct: string): boolean {
  return exprEqRaw(given, correct) || exprEqRaw(squareNotation(given), correct);
}

export function checkAnswer(t: AnswerSpec, value: string | null | undefined): boolean {
  const v = String(value ?? '').trim();
  if (t.ex != null) return exprEq(v, t.ex) && (!t.fac || /\(/.test(v));
  if (t.frac) {
    const m = v.replace(/\s/g, '').replace(/[−–]/g, '-').match(/^-?(\d+)\/(\d+)$/);
    if (m && gcd(+m[1], +m[2]) !== 1) return false;
  }
  return t.a != null && same(parseNum(v), t.a);
}

/** Formát čísla pro zobrazení správné odpovědi. Na rozdíl od `nf` v prototypu (zaokrouhlení na 3 místa,
 *  z 0,0036 dělalo 0,004) nezaokrouhluje, jen odstraní chyby plovoucí čárky. */
export function formatNum(x: number): string {
  const r = Math.round(x * 1e9) / 1e9;
  return r.toLocaleString('cs-CZ', { maximumFractionDigits: 9 });
}
