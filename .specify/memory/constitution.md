<!--
Sync Impact Report

Version change: unknown -> 1.0.0
Modified principles: ADD: I. Angular & Accessibility, II. Test-First (TDD), III. Standalone Components, IV. Strict Typing & CI, V. Simplicity & Small Bundles
Added sections: Technische Anforderungen, Entwicklungsworkflow
Removed sections: none
Templates requiring updates: .specify/templates/plan-template.md ✅ updated (conforms), .specify/templates/spec-template.md ⚠ pending review, .specify/templates/tasks-template.md ⚠ pending review
Follow-up TODOs: RATIFICATION_DATE confirmed as adoption date; no bracket tokens remain.
-->

# speckit-test Constitution

## Core Principles

### I. Angular & Accessibility (NON-NEGOTIABLE)
Die Anwendung MUSS Angular-Konventionen und aktuelle Best-Practices verwenden. Accessibility (a11y) MUSS von Anfang an berücksichtigt werden: semantische Elemente,
keyboard-navigierbare Komponenten und ARIA-Attribute, wo erforderlich. Barrierefreiheit ist Teil der Definition von Fertig (Definition of Done).

### II. Test-First (TDD) (NON-NEGOTIABLE)
Alle neuen Funktionen und Fehlerbehebungen MÜSSEN von Tests begleitet werden. Tests werden zuerst geschrieben (Unit → Integration → E2E), müssen fehlschlagen,
implementiert werden und dann stabil grün sein. Tests sind Quellwahrheit für Verhalten und dienen als lebende Spezifikation.

### III. Standalone Components
Komponenten sollen so weit wie möglich als wiederverwendbare, eigenständige Einheiten entworfen werden (Standalone Components). Komponenten MÜSSEN klar definierte Inputs/Outputs
haben, minimalen internen Zustand und keine versteckten Abhängigkeiten auf globale Services.

### IV. Strikte Typisierung & CI-Gates
TypeScript-Strictness wird aktiviert (strict mode). Der Buildprozess MUSS Typfehler und Linter-Warnungen als Blocker behandeln. CI-Pipelines MÜSSEN alle Tests,
Linting und einen Produktions-Build ausführen bevor ein Merge erlaubt ist.

### V. Simplicity, Performance & Bundle Size
Designentscheidungen priorisieren Einfachheit und Wartbarkeit. Performance- und Bundle‑Größen‑Budgets werden definiert und überwacht; Breaking-Changes sind dokumentiert
und versionsverwaltet. YAGNI-Prinzip wird beachtet: keine Features ohne klaren Nutzen.

## Technische Anforderungen

- **Framework & Version**: Angular (projekt verwendet aktuell Version 22.x, siehe package.json). Bei Upgrade-Plänen MUSS ein Migrationsplan in der Spec vorgelegt werden.
- **Rendering**: SSR/Prerendering ist erlaubt wenn benötigt (projekt enthält SSR-Entrypoints), Änderungen daran erfordern Performance- und SEO‑Tests.
- **Testing**: Unit-Tests mit Vitest/Jasmine (aktuell Vitest devDependency vorhanden), Integration/E2E-Tests für kritische Flows. Tests müssen deterministisch laufen.
- **Linters & Formatierung**: Prettier + ESLint (oder konfiguriertes Äquivalent). Pre-commit Hooks für Formatierung und statische Prüfungen empfohlen.
- **Accessibility**: Automatisierte a11y-Checks in CI (z. B. axe-core) wo möglich.

## Entwicklungsworkflow

- **Branching**: Feature-Branches pro Ticket. Branch-Namen: `feature/`, `fix/`, `chore/`, `hotfix/`.
- **Pull Requests**: PRs MÜSSEN beschreiben: Ziel, Test-Anweisungen, Umfang der Änderungen. PRs benötigen mindestens 1 approver und müssen alle CI-Gates grün haben.
- **CI & Gates**: CI MUSS ausführen: install, lint, typecheck, unit tests, build. Nur grüne Pipelines erlauben Merge.
- **Code Review**: Reviews prüfen Architektur, Tests, a11y, Performance-Änderungen und Erfüllung der Konventionsregeln in dieser Constitution.
- **Releases & Versioning**: Semantic Versioning für öffentliche Pakete/Exports; interne apps folgen einem klaren Release-Plan dokumentiert im Release-Notes-Ordner.

## Governance

1. Diese Constitution ist die oberste Leitlinie für Architektur, Entwicklung und Qualitätsanforderungen im Projekt `speckit-test`.
2. Änderungsprozedur: Vorschläge für Amendments sollen als PR zur `.specify/memory/constitution.md` eingereicht werden mit:
	- Begründung des Änderungsbedarfs
	- Migration/Kompatibilitätsplan
	- Test- und Validierungsstrategie
3. Abstimmung & Annahme: Ein Amendment MUSS von mindestens einem Maintainer und einem Reviewer genehmigt werden; bei Governance-relevanten Änderungen ist zusätzlich
	eine einstimmige Zustimmung (Maintainer-Team) erforderlich.
4. Versionierung: Änderungen an der Constitution folgen SemVer-like Regeln:
	- MAJOR: Entfernen oder Umdefinition von Prinzipien (Breaking governance)
	- MINOR: Hinzufügen neuer Prinzipien oder substanzielle Erweiterungen
	- PATCH: Tippfehler, Klarstellungen, nicht‑semantische Änderungen
5. Compliance: PRs mit potentiellen Constitution-Verstößen MÜSSEN ein `Constitution Check`-Kommentar enthalten, der erklärt, wie Abweichungen begründet und genehmigt sind.

**Version**: 1.0.0 | **Ratified**: 2026-06-15 | **Last Amended**: 2026-06-15
