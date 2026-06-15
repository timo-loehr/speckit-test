# research.md

Decision: Angular Material + Tailwind CSS

Rationale:
- Angular Material provides accessible, well-maintained UI primitives with built-in keyboard and a11y support.
- Tailwind CSS is already present in devDependencies and enables quick, modern styling (rounded buttons, spacing) without heavy custom CSS.
- Combination allows using Material components for structure and accessibility while applying a modern rounded visual theme via Tailwind or CSS variables.

Keyboard & Accessibility Patterns:
- Capture `keydown` at the `CalculatorComponent` level for digits, operators, `Enter` (equals), `Backspace` (delete), `Escape` (clear).
- Use an `aria-live="polite"` region for the display so screen readers announce results; provide descriptive `aria-label` on each button.
- Ensure logical tab order and visible focus styles. Buttons should be reachable via Tab and activatable with Space/Enter.

Rounded Buttons & Theming:
- Use a CSS variable `--calc-button-radius` and apply to button classes (e.g., `.calc-button { border-radius: var(--calc-button-radius); }`).
- Material buttons can be themed via `mat-button` + custom class or using a `mat-flat-button` variant with overridden border-radius.

Testing Strategy:
- Unit tests (Vitest) for calculation logic (parser/evaluator) covering edge cases (division by zero, large decimals, invalid input).
- Integration/E2E (Playwright recommended) to validate the `/calculator` route, keyboard flows, and accessibility announcements.

Alternatives Considered:
- PrimeNG / Ng-Zorro: richer pre-built themes but larger bundle and different design language; still viable if preferring their look.
- Tailwind-only (no component lib): maximizes design control but requires implementing a11y behaviors manually.

Recommendation: Implement MVP with Angular Material + Tailwind. Keep components standalone and lazy-load the route to limit bundle impact.
