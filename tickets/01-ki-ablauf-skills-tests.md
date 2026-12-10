# 01 – KI-Ablauf mit Tickets, Skills und fehlende Tests

- **Status:** im Review
- **Branch:** `feature/01-ki-ablauf-skills-tests`
- **Pull Request:** #2

## Auftrag

Mirco: Es fehlen noch Tests mit Vitest. Skills für Umsetzung und PR-Review schreiben, die mit
Claude und anderen KI-Tools funktionieren. Fester Ablauf: Mirco schreibt etwas → Ticket-Datei
`NN-titel` → Branch `feature/NN-…` von `develop` → umsetzen → PR erstellen, reviewen und prüfen,
ob alles umgesetzt ist. Immer: AAA, Tests vorhanden und grün.

## Aufgaben

- [x] Branch `develop` (von `main`) anlegen; PRs gehen künftig nach `develop`
- [x] Ordner `tickets/` mit Vorlage und diesem Ticket
- [x] Tool-neutrale `AGENTS.md` mit allen Regeln und dem Ablauf; `CLAUDE.md` bindet sie ein
- [x] Skills liegen tool-neutral in `.agents/skills/`, `.claude/skills/` verweist per Symlink
- [x] Skill `ticket-umsetzen` (Ticket → Branch → Umsetzung → PR)
- [x] Skill `pr-review` (PR gegen Ticket, Regeln und AAA prüfen)
- [x] Jede Komponente, jeder Pipe und jeder Service hat eine eigene `*.spec.ts` mit Vitest
      (`vi.fn`, `vi.spyOn`, `vi.stubGlobal` wo sinnvoll)
- [x] Test, dass jede Quelldatei mit Logik eine Spec hat und `.claude/skills` zu `.agents/skills`
      passt (`npm run check:repo`)
- [x] `npm run a11y`: axe-core-Prüfung aller Seiten (Hell/Dunkel, Desktop/Handy) als Skript im
      Repo, läuft in CI und vor dem Deploy
- [x] Nachtrag Mirco: nur rebasen, keine Merge-Commits (AGENTS.md, Skills, Review-Check, CI-Prüfung)
- [x] CI prüft auch Pushes auf `develop` (war schon so, geprüft)

## Fertig, wenn

- [x] Alle Aufgaben umgesetzt
- [x] Neue oder geänderte Logik hat Vitest-Tests, `npm run verify` ist grün
- [x] `npm run a11y`: 0 Verstöße (keine sichtbare Änderung an der Seite)
- [x] Doku angepasst (AGENTS.md, CLAUDE.md, Skills)

## Review

Siehe Review-Kommentar im Pull Request.
