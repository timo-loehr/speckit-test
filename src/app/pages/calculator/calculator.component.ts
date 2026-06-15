import { Component, signal, HostListener } from '@angular/core';
import { evaluateExpression } from '../../lib/calc/evaluator';
import { createCalculation, Calculation } from '../../models/calculation';
import { mapKeyToAction } from '../../lib/calc/keyboard';

@Component({
  selector: 'app-calculator',
  standalone: true,
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.css']
})
export class CalculatorComponent {
  protected readonly display = signal('');

  protected append(value: string) {
    const cur = this.display();
    // Allow user to press comma as decimal separator in UI; internally use dot
    if (value === ',') value = '.';
    // replace leading zero
    if (cur === '0' && value !== '.' && /[0-9]/.test(value)) {
      this.display.set(value);
      return;
    }
    this.display.set(cur + value);
  }

  protected clear() {
    this.display.set('');
  }

  protected backspace() {
    const cur = this.display();
    this.display.set(cur.slice(0, -1));
  }

  protected evaluate() {
    const expr = this.display().trim();
    if (!expr) return;
    const res = evaluateExpression(expr);
    if (res.error) {
      this.display.set('Error');
      this.lastCalc = createCalculation(expr, res.normalized, null, res.error);
    } else {
      this.display.set(String(res.result));
      this.lastCalc = createCalculation(expr, res.normalized, Number(res.result), null);
    }
  }

  protected displayFormatted(): string {
    const cur = this.display();
    if (!cur) return '0';
    if (cur === 'Error') return 'Error';
    // show decimal comma for UI
    return String(cur).replace(/\./g, ',');
  }

  protected percent() {
    const expr = this.display().trim();
    if (!expr) return;
    const res = evaluateExpression(expr);
    if (res.error || res.result === null) {
      this.display.set('Error');
      return;
    }
    const value = Number(res.result) / 100;
    this.display.set(String(value));
  }

  protected toggleSign() {
    const cur = this.display();
    if (!cur) return;
    // find last number in expression
    const match = cur.match(/(\d+(?:\.\d+)?)$/);
    if (!match) return;
    const num = match[0];
    const idx = match.index || 0;
    const before = cur.slice(0, idx);
    const toggled = String(-Number(num));
    this.display.set(before + toggled);
  }

  protected lastCalc: Calculation | null = null;

  @HostListener('window:keydown', ['$event'])
  protected onKeyDown(ev: KeyboardEvent) {
    const action = mapKeyToAction(ev.key);
    if (!action) {
      // accept comma as decimal input from keyboard
      if (ev.key === ',') {
        ev.preventDefault();
        return this.append(',');
      }
      return;
    }
    ev.preventDefault();
    if (action === 'Enter') return this.evaluate();
    if (action === 'Backspace') return this.backspace();
    if (action === 'Escape') return this.clear();
    this.append(action as string);
  }
}
