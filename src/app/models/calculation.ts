export interface Calculation {
  inputExpression: string;
  normalizedExpression: string;
  result?: number | string | null;
  error?: string | null;
  timestamp: string;
}

export function createCalculation(input: string, normalized: string, result: number | string | null = null, error: string | null = null): Calculation {
  return {
    inputExpression: input,
    normalizedExpression: normalized,
    result,
    error,
    timestamp: new Date().toISOString()
  };
}
