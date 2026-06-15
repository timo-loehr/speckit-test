# data-model.md

Entity: Calculation
- `inputExpression` (string): Raw user input expression, e.g. "2+2" or "5 * -3.2". Required.
- `normalizedExpression` (string): Sanitized/normalized form used for evaluation. Internal use.
- `result` (number | null): Numeric result when evaluation succeeds; null on error.
- `error` (string | null): Human-friendly error message when evaluation fails (e.g., "Division durch 0 nicht möglich").
- `timestamp` (string, ISO): When the calculation was executed (optional for MVP).

Validation Rules
- Acceptable tokens: digits 0-9, decimal point `.`, operators `+ - * /`, parentheses `()` and optional leading unary `-`.
- Max input length: 256 characters (configurable).
- Reject consecutive operators (except unary minus) during normalization; produce validation error.

State Transitions
- `raw input` -> `normalized` -> `evaluate` -> `result | error`
