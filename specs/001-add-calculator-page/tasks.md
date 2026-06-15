---
description: "Generated task list for 001-add-calculator-page"
---

# Tasks: Add Calculator Page

**Input**: Design documents from `/specs/001-add-calculator-page/` (plan.md, spec.md, research.md, data-model.md)

## Phase 1: Setup (Shared Infrastructure)

 - [X] T001 Create page folder and placeholder component files at src/app/pages/calculator/calculator.component.ts, src/app/pages/calculator/calculator.component.html, src/app/pages/calculator/calculator.component.css
 - [X] T002 Add route placeholder for `/calculator` in src/app/app.routes.ts (register route to the new component)
 - [X] T003 [P] Add CSS variable `--calc-button-radius` and base calculator styles in src/app/pages/calculator/calculator.component.css
 - [X] T004 [P] Add project note for Angular Material + Tailwind integration in specs/001-add-calculator-page/research.md (confirm dependencies and integration steps)

---

## Phase 2: Foundational (Blocking Prerequisites)

 - [X] T005 [P] Create model entity `Calculation` in src/app/models/calculation.ts (fields: inputExpression, normalizedExpression, result, error, timestamp)
 - [X] T006 [P] Implement evaluator utility at src/app/lib/calc/evaluator.ts (parse & evaluate normalized expressions safely)
 - [X] T007 [P] Add unit test harness for evaluator at src/app/lib/calc/__tests__/evaluator.spec.ts (Vitest)
 - [X] T008 Add lazy-loaded route entry for `/calculator` in src/app/app.routes.ts (use `loadComponent` or module routing as project conventions require)
 - [X] T009 [P] Add basic keyboard event wiring helper at src/app/lib/calc/keyboard.ts (key->action mapping)

---

## Phase 3: User Story 1 - Quick Calculation (Priority: P1) 🎯 MVP

**Goal**: Provide a working `/calculator` page that performs addition, subtraction, multiplication, and division with correct results and graceful error for division by zero.

**Independent Test**: Open `/calculator`, perform `2 + 2 =` and `5 * 3 =`, verify results; perform `5 / 0 =` and verify friendly error message.

 - [X] T010 [US1] Create standalone `CalculatorComponent` implementation in src/app/pages/calculator/calculator.component.ts (display, button bindings, evaluate action)
 - [X] T011 [US1] Create component template at src/app/pages/calculator/calculator.component.html (display area, buttons for digits/operators, equals, clear, backspace)
 - [X] T012 [US1] Create component styles at src/app/pages/calculator/calculator.component.css (use `--calc-button-radius` and responsive grid)
 - [X] T013 [P] [US1] Implement unit tests for calculation logic in src/app/pages/calculator/__tests__/calculator.spec.ts (cover addition, subtraction, multiplication, division, division-by-zero)
 - [X] T014 [US1] Wire component to `src/app/lib/calc/evaluator.ts` to compute results and populate `Calculation` model
 - [X] T015 [US1] Add a friendly error display for evaluation errors in src/app/pages/calculator/calculator.component.html (aria-live region)
 - [ ] T016 [US1] Add an E2E acceptance test for P1 in tests/e2e/calculator.spec.ts (open route, perform `2+2=`, assert `4`)

---

## Phase 4: User Story 2 - Accessibility & Keyboard (Priority: P2)

**Goal**: Ensure keyboard-only operation and screen reader friendliness (ARIA labels, aria-live announcements).

**Independent Test**: Keyboard-only flow and screen reader announces button labels and results.

 - [X] T017 [US2] Implement keyboard handlers in src/app/pages/calculator/calculator.component.ts (digits, operators, Enter=equals, Backspace, Escape=clear)
 - [X] T018 [US2] Add ARIA attributes and `aria-live="polite"` region in src/app/pages/calculator/calculator.component.html for result announcements
 - [X] T019 [P] [US2] Add accessibility tests in src/app/pages/calculator/__tests__/accessibility.spec.ts (keyboard flows + aria-live assertions)

---

## Phase 5: User Story 3 - Mobile & Responsive (Priority: P3)

**Goal**: Make the calculator usable on small viewports with tappable buttons and readable display.

**Independent Test**: Verify layout and tappable targets on narrow viewports.

 - [X] T020 [US3] Implement responsive layout rules in src/app/pages/calculator/calculator.component.css (grid adjustments, larger targets on small screens)
 - [X] T021 [US3] Add visual focus states and large-tap targets in src/app/pages/calculator/calculator.component.css
 - [X] T022 [US3] Add a manual viewport validation step in specs/001-add-calculator-page/quickstart.md (include steps to test mobile view)

---

## Phase N: Polish & Cross-Cutting Concerns

 - [X] T023 [P] Update specs/001-add-calculator-page/quickstart.md with exact run+test commands and example scenarios
 - [X] T024 [P] Add docs for the Calculation data model in src/app/models/README.md (describe fields and validation rules)
 - [ ] T025 Run unit tests locally and update CI config if needed: `npm test` (report failures) — verification task (no file change)

---

## Dependencies & Execution Order

- Setup (Phase 1) tasks T001–T004 can start immediately.
- Foundational (Phase 2) tasks T005–T009 must complete before User Stories.
- User Stories (T010–T022) depend on Foundational phase completion and can be executed in priority order or in parallel where marked `[P]`.

## Notes

- All tasks include explicit file paths to enable targeted pull requests and incremental implementation.
- Tests are Vitest-style unit tests under `__tests__` where specified; adapt to project test runner if different.
- E2E test location `tests/e2e/` is suggested; adapt to existing e2e framework if present.
