import { describe, it, expect } from 'vitest';
import { mapKeyToAction } from '../../../lib/calc/keyboard';
import { readFileSync } from 'fs';
import { resolve } from 'path';

describe('Accessibility checks', () => {
  it('keyboard helper maps keys correctly', () => {
    expect(mapKeyToAction('Enter')).toBe('Enter');
    expect(mapKeyToAction('=')).toBe('Enter');
    expect(mapKeyToAction('Backspace')).toBe('Backspace');
    expect(mapKeyToAction('Escape')).toBe('Escape');
    expect(mapKeyToAction('5')).toBe('5');
  });

  it('template contains aria-live region', () => {
    const p = resolve(__dirname, '../calculator.component.html');
    const html = readFileSync(p, 'utf8');
    expect(html.includes('aria-live="polite"')).toBeTruthy();
  });
});
