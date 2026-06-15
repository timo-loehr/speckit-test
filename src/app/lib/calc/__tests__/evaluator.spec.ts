import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../evaluator';

describe('evaluateExpression', () => {
  it('evaluates basic addition', () => {
    const r = evaluateExpression('2+2');
    expect(r.error).toBeNull();
    expect(r.result).toBe(4);
  });

  it('handles division', () => {
    const r = evaluateExpression('6/3');
    expect(r.error).toBeNull();
    expect(r.result).toBe(2);
  });

  it('reports invalid characters', () => {
    const r = evaluateExpression('2+foo');
    expect(r.error).toBeDefined();
  });

  it('handles division by zero as math error', () => {
    const r = evaluateExpression('1/0');
    expect(r.error).toBeDefined();
  });
});
