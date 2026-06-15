export type EvalResult = { result?: number | string | null; error?: string | null; normalized: string };

function sanitize(expr: string): string {
  // Normalize whitespace and remove accidental unicode spaces
  return expr.replace(/[\u2000-\u200B\uFEFF]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function evaluateExpression(input: string): EvalResult {
  const normalized = sanitize(input);

  if (!normalized) return { normalized, result: null, error: null };

  // Allow only digits, operators, parentheses, decimal point and spaces
  if (!/^[0-9+\-*/().\s]+$/.test(normalized)) {
    return { normalized, result: null, error: 'Invalid characters' };
  }

  try {
    // Evaluate in a safe, minimal sandbox using Function — still restrict input above
    // eslint-disable-next-line no-new-func
    const value = Function(`"use strict"; return (${normalized})`)();
    if (typeof value === 'number' && !Number.isFinite(value)) {
      return { normalized, result: null, error: 'Math error' };
    }
    return { normalized, result: value, error: null };
  } catch (e) {
    return { normalized, result: null, error: 'Parse error' };
  }
}
