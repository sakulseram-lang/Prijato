import { describe, it, expect } from 'vitest';
import { checkAnswer, parseNum, exprEq, evalExpr } from '../lib/engine/answers';

describe('parseNum', () => {
  it('čárka, mínus, zlomek, mezery', () => {
    expect(parseNum('1,49')).toBeCloseTo(1.49);
    expect(parseNum('−2,5')).toBeCloseTo(-2.5);
    expect(parseNum('3/4')).toBeCloseTo(0.75);
    expect(parseNum('1 000')).toBe(1000);
    expect(parseNum('abc')).toBeNull();
    expect(parseNum('1/0')).toBeNull();
  });
});

describe('checkAnswer', () => {
  it('číslo', () => {
    expect(checkAnswer({ a: 1.49 }, '1,49')).toBe(true);
    expect(checkAnswer({ a: 1.49 }, '1,5')).toBe(false);
    expect(checkAnswer({ a: 1.49 }, '')).toBe(false);
  });
  it('zlomek jen v základním tvaru', () => {
    expect(checkAnswer({ a: 0.75, frac: true }, '3/4')).toBe(true);
    expect(checkAnswer({ a: 0.75, frac: true }, '6/8')).toBe(false);
  });
  it('výraz dosazením', () => {
    expect(checkAnswer({ ex: '3x² − 2x + 1' }, '1 - 2x + 3x^2')).toBe(true);
    expect(checkAnswer({ ex: '3x² − 2x + 1' }, '3x² − 2x')).toBe(false);
    expect(checkAnswer({ ex: '(x+1)(x-1)', fac: true }, 'x²−1')).toBe(false);
    expect(checkAnswer({ ex: '(x+1)(x-1)', fac: true }, '(x-1)(x+1)')).toBe(true);
  });
});

describe('evalExpr', () => {
  const v = { x: 2, y: 3, a: 0, b: 0, n: 0, r: 0 };
  it('priorita a mocniny', () => {
    expect(evalExpr('2+3*4', v)).toBe(14);
    expect(evalExpr('2x^2', v)).toBe(8);
    expect(evalExpr('-x^2', v)).toBe(-4);
    expect(evalExpr('(x+1)(y-1)', v)).toBe(6);
    expect(evalExpr('6:x', v)).toBe(3);
  });
  it('odmítne cizí znaky a kód', () => {
    expect(evalExpr('process.exit()', v)).toBeNaN();
    expect(evalExpr('constructor', v)).toBeNaN();
    expect(evalExpr('x+', v)).toBeNaN();
    expect(exprEq('alert(1)', 'x')).toBe(false);
  });
});

import { formatNum } from '../lib/engine/answers';
describe('formatNum', () => {
  it('nezaokrouhluje na 3 místa', () => {
    expect(formatNum(0.0036)).toBe('0,0036');
    expect(formatNum(1.49)).toBe('1,49');
    expect(formatNum(0.1 + 0.2)).toBe('0,3');
  });
});

describe('zápis „na druhou“ jako x2', () => {
  it('3x2 = 3x², x2 + 2x + 1 = x² + 2x + 1', () => {
    expect(exprEq('3x2', '3x²')).toBe(true);
    expect(exprEq('x2+2x+1', 'x^2+2x+1')).toBe(true);
    expect(exprEq('(x+1)2', '(x+1)^2')).toBe(true);
    expect(exprEq('3X2 - 2x', '3x² - 2x')).toBe(true);
    expect(checkAnswer({ ex: '3x²' }, '3x2')).toBe(true);
  });
  it('jiné výrazy dál neprojdou', () => {
    expect(exprEq('3x3', '3x²')).toBe(false);
    expect(exprEq('3x', '3x²')).toBe(false);
    expect(exprEq('x2y', 'x²y')).toBe(true);
    expect(exprEq('x2', '2x')).toBe(true); // původní čtení (x·2) se nemění
  });
});
