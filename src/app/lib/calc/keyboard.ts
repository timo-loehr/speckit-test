export type CalcKey = '0'|'1'|'2'|'3'|'4'|'5'|'6'|'7'|'8'|'9'|'.'|'+'|'-'|'*'|'/'|'Enter'|'='|'Backspace'|'Escape';

export function mapKeyToAction(key: string): CalcKey | null {
  if (key === 'Enter' || key === '=') return 'Enter';
  if (key === 'Backspace') return 'Backspace';
  if (key === 'Escape') return 'Escape';
  if (/^[0-9]$/.test(key)) return key as CalcKey;
  // Accept both dot and comma on keyboard as decimal
  if (key === '.' || key === ',') return '.';
  if (key === '+' || key === '-' || key === '*' || key === '/') return key as CalcKey;
  return null;
}
