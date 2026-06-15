import { describe, it, expect } from 'vitest';
import { evaluateExpression } from '../../../lib/calc/evaluator';

describe('Calculator smoke', () => {
  it('adds and multiplies', () => {
    expect(evaluateExpression('2+2').result).toBe(4);
    expect(evaluateExpression('5*3').result).toBe(15);
  });
});
