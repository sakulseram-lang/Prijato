// Spustí skript z prototypu v Node (vm) s minimálním DOM a vrátí jeho interní data.
import fs from 'node:fs';
import vm from 'node:vm';

export function loadPrototype(file = new URL('../docs/prototyp.html', import.meta.url)) {
  const html = fs.readFileSync(file, 'utf8');
  const start = html.indexOf('<script>') + 8;
  const end = html.indexOf('</script>', start);
  let code = html.slice(start, end);
  // poslední `render();\n}` v bloku: nahradíme exportem
  const tail = code.lastIndexOf('\nrender();\n}');
  if (tail < 0) throw new Error('Nenalezen konec bloku prototypu');
  const names = ['MODS','CMODS','L2','KARTY','TESTS','CT','PREREQ','SDB','KRJ','TRAPS','FAQ','FACTS','PKGS','PROWS','PFAQ','COMPARE','STEPS4','LEX','LSTEPS','MC','T2','T4','TG','T2MIN','PAINS','INTV','nf','chkA','parseNum','exprEq','genModul','vDomu','vCenik','vNavod','vInfo','vNavodCz','vInfoMat','vInfoCz','krjBox','KRJ_ORD','S','vTesty','vCestina','subjCard','testsCard','goalStrip','vAuth','vUcet','AUTH'];
  const exp = `\nglobalThis.__P = {${names.map((n) => `${n}: (typeof ${n} !== 'undefined' ? ${n} : undefined)`).join(',')}};\n}`;
  code = code.slice(0, tail) + exp;
  const el = () => new Proxy(function () {}, { get: (t, k) => (k === 'style' || k === 'dataset' || k === 'classList' ? el() : k === Symbol.toPrimitive ? () => '' : el()), apply: () => el(), set: () => true });
  const store = {};
  const css = [];
  const sandbox = {
    console, Math, Date, JSON, Object, Array, String, Number, RegExp, Set, Map, Promise, Symbol, Proxy, parseInt, parseFloat, isNaN, isFinite,
    setTimeout, clearTimeout, setInterval: () => 0, clearInterval: () => {},
    document: { head: { insertAdjacentHTML: (_, h) => { const m = String(h).match(/<style[^>]*>([\s\S]*?)<\/style>/); if (m) css.push(m[1]); } }, getElementById: () => el(), addEventListener() {}, querySelector: () => el(), querySelectorAll: () => [], body: el(), documentElement: el(), createElement: () => el() },
    localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } },
    location: { hash: '' }, history: { replaceState() {} }, navigator: { clipboard: {} }, matchMedia: () => ({ matches: false, addEventListener() {} }),
    scrollTo() {}, requestAnimationFrame: (f) => 0, addEventListener() {},
  };
  sandbox.window = sandbox; sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'prototyp.js' });
  sandbox.__P.INJECTED_CSS = css;
  return sandbox.__P;
}
