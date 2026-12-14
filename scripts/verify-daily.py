#!/usr/bin/env python3
"""Nezávislá kontrola denních zadání. Vstup: JSON z `npm run verify:daily` (id, q, n, d, chk).
Výraz `chk` se spočítá v Pythonu přesně (Fraction) a porovná s odpovědí z TypeScriptu. Výstup: docs/report-denni.md + content/data/daily-counts.json."""
import ast, json, sys, collections
from fractions import Fraction
from decimal import Decimal

def ev(node):
    if isinstance(node, ast.Expression): return ev(node.body)
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)): return Fraction(Decimal(str(node.value)))
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub): return -ev(node.operand)
    if isinstance(node, ast.BinOp):
        a, b = ev(node.left), ev(node.right)
        if isinstance(node.op, ast.Add): return a + b
        if isinstance(node.op, ast.Sub): return a - b
        if isinstance(node.op, ast.Mult): return a * b
        if isinstance(node.op, ast.Div): return a / b
        if isinstance(node.op, ast.FloorDiv): return Fraction(a // b)
    raise ValueError('nepovolený výraz')

def main(path):
    rows = json.load(open(path))
    bad, per = [], collections.defaultdict(lambda: {'n': 0, 'q': set(), 'ok': 0})
    for r in rows:
        p = per[r['id']]; p['n'] += 1; p['q'].add(r['q'])
        try: exp = ev(ast.parse(r['chk'], mode='eval'))
        except Exception as e: bad.append((r, f'výraz nejde spočítat: {e}')); continue
        if exp == Fraction(r['n'], r['d']): p['ok'] += 1
        else: bad.append((r, f'Python: {exp}, kód: {r["n"]}/{r["d"]}'))
    ids = sorted(per)
    counts = collections.defaultdict(lambda: {'L': 0, 'S': 0, 'T': 0})
    for i in ids: counts[i.split('-')[0]][i.split('-')[1]] += 1
    few = [(i, len(per[i]['q'])) for i in ids if len(per[i]['q']) < 30]
    out = ['# Report: denní procvičování (ověřovací běh)', '', f'Zadání celkem: **{len(rows)}** ({len(ids)} šablon × {rows and len(rows)//len(ids)} generování).',
           f'Shoda odpovědi s nezávislým výpočtem v Pythonu (`fractions`): **{len(rows) - len(bad)} z {len(rows)}**.', '',
           '## Počty šablon (lekce × úroveň)', '', '| Lekce | L | S | T | Celkem |', '|---|---|---|---|---|']
    for l, c in sorted(counts.items()): out.append(f"| {l} | {c['L']} | {c['S']} | {c['T']} | {sum(c.values())} |")
    out += ['', '## Zahozené šablony', '', 'Žádná.' if not bad else f'{len(bad)} chybných zadání (viz níže).', '',
            '## Pestrost (různá zadání z 200 pokusů)', '', 'Všechny šablony mají aspoň 30 různých zadání.' if not few else 'Málo pestré: ' + ', '.join(f'{i} ({n})' for i, n in few)]
    out += ['', '| Šablona | různých zadání |', '|---|---|'] + [f"| {i} | {len(per[i]['q'])} |" for i in ids]
    if bad:
        out += ['', '## Chyby', ''] + [f"- `{r['id']}` seed {r['seed']}: {r['q']} → {msg}" for r, msg in bad[:50]]
    open('docs/report-denni.md', 'w').write('\n'.join(out) + '\n')
    json.dump(counts, open('content/data/daily-counts.json', 'w'), indent=1, ensure_ascii=False)
    print(f'{len(rows) - len(bad)}/{len(rows)} shodných, chyb: {len(bad)}, málo pestrých: {len(few)}')
    sys.exit(1 if bad or few else 0)

main(sys.argv[1])
