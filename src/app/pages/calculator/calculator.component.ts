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
    this.display.set(cur === '0' ? value : cur + value);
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

  protected lastCalc: Calculation | null = null;

  @HostListener('window:keydown', ['$event'])
  protected onKeyDown(ev: KeyboardEvent) {
    const action = mapKeyToAction(ev.key);
    if (!action) return;
    ev.preventDefault();
    if (action === 'Enter') return this.evaluate();
    if (action === 'Backspace') return this.backspace();
    if (action === 'Escape') return this.clear();
    this.append(action as string);
  }
}
