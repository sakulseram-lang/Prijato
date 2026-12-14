#!/usr/bin/env python3
"""Nezávislá kontrola denních zadání. Vstup: JSON z `npm run verify:daily`.
Výraz `chk` se spočítá v Pythonu přesně (Fraction) a porovná s odpovědí z TypeScriptu:
číslo/zlomek: shoda hodnot; výraz: shoda v 6 bodech; ANO/NE: pravdivost výrazu; výběr: hodnota výrazu = správná možnost.
Výstup: docs/report-denni.md + content/data/daily-counts.json."""
import ast, json, math, re, sys, collections
from fractions import Fraction
from decimal import Decimal

def exact_sqrt(x):
    x = Fraction(x)
    if x < 0: raise ValueError('sqrt záporného')
    a, b = math.isqrt(x.numerator), math.isqrt(x.denominator)
    if a * a != x.numerator or b * b != x.denominator: raise ValueError(f'sqrt({x}) není racionální')
    return Fraction(a, b)

FUNCS = {'sqrt': exact_sqrt, 'abs': abs, 'min': min, 'max': max, 'gcd': lambda a, b: Fraction(math.gcd(int(a), int(b))),
         'lcm': lambda a, b: Fraction(math.lcm(int(a), int(b))), 'floor': lambda a: Fraction(math.floor(a)), 'ceil': lambda a: Fraction(math.ceil(a))}

def ev(node, env):
    if isinstance(node, ast.Expression): return ev(node.body, env)
    if isinstance(node, ast.Constant):
        if isinstance(node.value, bool): return node.value
        if isinstance(node.value, (int, float)): return Fraction(Decimal(str(node.value)))
    if isinstance(node, ast.Name) and node.id in env: return env[node.id]
    if isinstance(node, ast.UnaryOp):
        v = ev(node.operand, env)
        if isinstance(node.op, ast.USub): return -v
        if isinstance(node.op, ast.Not): return not v
    if isinstance(node, ast.BinOp):
        a, b = ev(node.left, env), ev(node.right, env)
        op = node.op
        if isinstance(op, ast.Add): return a + b
        if isinstance(op, ast.Sub): return a - b
        if isinstance(op, ast.Mult): return a * b
        if isinstance(op, ast.Div): return a / b
        if isinstance(op, ast.FloorDiv): return Fraction(a // b)
        if isinstance(op, ast.Mod): return a % b
        if isinstance(op, ast.Pow):
            if b.denominator != 1: raise ValueError('neceločíselná mocnina')
            return a ** int(b)
    if isinstance(node, ast.Compare):
        l = ev(node.left, env)
        for op, rn in zip(node.ops, node.comparators):
            r = ev(rn, env)
            ok = {ast.Eq: l == r, ast.NotEq: l != r, ast.Lt: l < r, ast.Gt: l > r, ast.LtE: l <= r, ast.GtE: l >= r}[type(op)]
            if not ok: return False
            l = r
        return True
    if isinstance(node, ast.BoolOp):
        vals = [ev(v, env) for v in node.values]
        return all(vals) if isinstance(node.op, ast.And) else any(vals)
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in FUNCS:
        return FUNCS[node.func.id](*[ev(a, env) for a in node.args])
    raise ValueError('nepovolený výraz: ' + ast.dump(node)[:60])

def calc(s, env=None): return ev(ast.parse(s, mode='eval'), env or {})

def py_ex(s):  # zápis odpovědi („6x^2-5x+1“) → Python
    s = s.replace('^', '**')
    return re.sub(r'(?<=[0-9a-z)])(?=[a-z(])', '*', s)

POINTS = [(Fraction(3, 2), Fraction(-2)), (Fraction(2), Fraction(3)), (Fraction(-5, 3), Fraction(7, 4)), (Fraction(1, 3), Fraction(5)), (Fraction(-4), Fraction(-1, 2)), (Fraction(7), Fraction(2, 5))]

def parse_opt(s):
    t = s.replace(' ', '').replace(' ', '').replace('−', '-').replace(',', '.').replace('%', '')
    return Fraction(t.split('/')[0]) / Fraction(t.split('/')[1]) if '/' in t else Fraction(Decimal(t))

def check(r):
    t = r['typ']
    if t in ('num', 'frac'):
        exp = calc(r['chk'])
        if t == 'num':
            d = Fraction(r['n'], r['d']).denominator
            while d % 2 == 0: d //= 2
            while d % 5 == 0: d //= 5
            if d != 1: return False, f"nekonečný desetinný rozvoj ({r['n']}/{r['d']}) – použij zlomek"
        return exp == Fraction(r['n'], r['d']), f"Python: {exp}, kód: {r['n']}/{r['d']}"
    if t == 'expr':
        for x, y in POINTS:
            env = {'x': x, 'y': y}
            if calc(py_ex(r['chk']), env) != calc(py_ex(r['ex']), env): return False, f"výraz se liší pro x={x}, y={y}: chk={calc(py_ex(r['chk']), env)}, odpověď={calc(py_ex(r['ex']), env)}"
        return True, ''
    if t == 'yn': v = bool(calc(r['chk'])); return v == bool(r['yn']), f"Python: {v}, kód: {r['yn']}"
    if t == 'mc':
        v = calc(r['chk']); opts = [parse_opt(o) for o in r['opts']]
        hits = [i for i, o in enumerate(opts) if o == v]
        return hits == [r['ok']], f"Python: {v}, možnosti: {r['opts']}, správná: {r['ok']}, shody: {hits}"
    return False, 'neznámý typ'

def main(path):
    rows = json.load(open(path))
    bad, per = [], collections.defaultdict(lambda: {'n': 0, 'q': set(), 'typ': ''})
    for r in rows:
        p = per[r['id']]; p['n'] += 1; p['q'].add(r['q']); p['typ'] = r['typ']
        try: ok, msg = check(r)
        except Exception as e: ok, msg = False, f'nejde spočítat: {e}'
        if not ok: bad.append((r, msg))
    ids = sorted(per, key=lambda i: [int(x) if x.isdigit() else x for x in re.split(r'[.-]', i)])
    counts = collections.defaultdict(lambda: {'L': 0, 'S': 0, 'T': 0})
    for i in ids: counts[i.split('-')[0]][i.split('-')[1]] += 1
    few = [(i, len(per[i]['q'])) for i in ids if len(per[i]['q']) < 30]
    kinds = collections.Counter(per[i]['typ'] for i in ids)
    out = ['# Report: denní procvičování (ověřovací běh)', '', f'Zadání celkem: **{len(rows)}** ({len(ids)} šablon × {len(rows) // max(1, len(ids))} generování).',
           f'Shoda odpovědi s nezávislým výpočtem v Pythonu: **{len(rows) - len(bad)} z {len(rows)}**.', '',
           'Druhy zadání: ' + ', '.join(f'{k} {v}' for k, v in sorted(kinds.items())) + '.', '',
           '## Počty šablon (lekce × úroveň)', '', '| Lekce | L | S | T | Celkem |', '|---|---|---|---|---|']
    for l, c in sorted(counts.items(), key=lambda kv: [int(x) for x in kv[0].split('.')]): out.append(f"| {l} | {c['L']} | {c['S']} | {c['T']} | {sum(c.values())} |")
    out.append(f"| **celkem** | {sum(c['L'] for c in counts.values())} | {sum(c['S'] for c in counts.values())} | {sum(c['T'] for c in counts.values())} | {len(ids)} |")
    out += ['', '## Zahozené šablony', '', 'Žádná.' if not bad else f'{len(bad)} chybných zadání (viz níže).', '',
            '## Pestrost (různá zadání z 200 pokusů)', '', 'Všechny šablony mají aspoň 30 různých zadání.' if not few else 'Málo pestré: ' + ', '.join(f'{i} ({n})' for i, n in few)]
    if bad: out += ['', '## Chyby', ''] + [f"- `{r['id']}` seed {r['seed']}: {r['q']} → {msg}" for r, msg in bad[:60]]
    open('docs/report-denni.md', 'w').write('\n'.join(out) + '\n')
    json.dump(counts, open('content/data/daily-counts.json', 'w'), indent=1, ensure_ascii=False)
    print(f'{len(rows) - len(bad)}/{len(rows)} shodných, chyb: {len(bad)}, málo pestrých: {len(few)}')
    cnt = collections.Counter(r['id'] for r, _ in bad)
    if cnt: print(' chybné šablony:', ', '.join(f'{k}×{v}' for k, v in sorted(cnt.items())))
    seen_ids = set()
    for r, msg in bad:
        if r['id'] in seen_ids or len(seen_ids) >= 15: continue
        seen_ids.add(r['id']); print(' ✗', r['id'], 'seed', r['seed'], '|', re.sub(r'<[^>]+>', '', r['q'])[:90], '|', msg[:160])
    for i, n in few[:15]: print(' ~ málo pestré', i, n)
    sys.exit(1 if bad or few else 0)

main(sys.argv[1])
