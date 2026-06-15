# quickstart.md

Prerequisites
- Node.js and npm (use project's `packageManager`), Angular CLI available via devDependencies.

Run locally
```bash
npm install
npm start
# Open http://localhost:4200/calculator
```

Run tests
```bash
npm test
# For E2E (if configured): use Playwright/Cypress commands (install and run separately)
```

Validation scenarios
- Open `/calculator` and perform `2 + 2 =` → expect `4`.
- Test keyboard flow: type `5*3` and press `Enter` → expect `15`.
- Test division by zero: `5/0` + `Enter` → expect friendly error message.

Additional commands

Install dependencies:

```bash
npm install
```

Run unit tests (Vitest):

```bash
npx vitest run
```
