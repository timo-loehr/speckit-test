Calculation model

Fields:
- `inputExpression`: original user input
- `normalizedExpression`: sanitized expression used for evaluation
- `result`: numeric or string result, or null on error
- `error`: error message when evaluation failed
- `timestamp`: ISO timestamp when calculation was created

Used by the calculator component and persisted in-memory for demo.
