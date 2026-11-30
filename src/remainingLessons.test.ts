import cross from '../content/lessons/example-cross-loops.json';
import parallel from '../content/lessons/example-expression-parallel.json';
import worked from '../content/lessons/example-worked-design.json';
import { expect, it } from 'vitest';
import { equal, parse, solve } from './engine';
import { validateDiagram } from './model';
function lesson(name: string) {
  const data = ({ 'example-cross-loops': cross, 'example-expression-parallel': parallel, 'example-worked-design': worked } as Record<string, typeof cross>)[name];
  expect(data.version).toBe(1);
  const diagram = validateDiagram(data.diagram);
  expect(equal(solve(diagram).value, parse(`(${data.numerator})/(${data.denominator})`))).toBe(true);
  return diagram;
}
it('交差する2ループの元図と連立式・展開結果が一致する', () => {
  const d = lesson('example-cross-loops');
  const t = solve(d).value;
  expect(equal(t, parse('2/(s^2+5*s+5)'))).toBe(true);
  expect(equal(t, parse('(1/(s+1))*(1/(s+2))*2/(1+1/((s+1)*(s+2))+2/(s+2))'))).toBe(true);
  expect(equal(t, parse('2/((s+1)*(s+2)+1+2*(s+1))'))).toBe(true);
  // Overlapping loops cannot be replaced by the product of independent feedback denominators.
  expect(equal(t, parse('2/((s+1)*(s+2)) / ((1+1/((s+1)*(s+2)))*(1+2/(s+2)))'))).toBe(false);
});
it('部分分数の符号付き並列図と直列構成が元の伝達関数に等価', () => {
  const d = lesson('example-expression-parallel');
  expect(equal(solve(d).value, parse('2/(s^2+4*s+3)'))).toBe(true);
  expect(equal(parse('1/(s+1)-1/(s+3)'), parse('(2/(s+1))*(1/(s+3))'))).toBe(true);
});
it('授業形式の設計結果K=6が直流ゲイン条件と検算図を満たす', () => {
  const d = lesson('example-worked-design');
  expect(equal(solve(d).value, parse('6/(s+8)'))).toBe(true);
  expect(equal(parse('6/(2+6)'), parse('3/4'))).toBe(true);
  d.nodes.find(n => n.id === 'k')!.num = 'K';
  expect(equal(solve(d).value, parse('K/(s+2+K)'))).toBe(true);
});
