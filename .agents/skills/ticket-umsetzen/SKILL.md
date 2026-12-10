---
name: ticket-umsetzen
description: Setzt jede neue Aufgabe von Mirco nach festem Ablauf um – Ticket in tickets/ anlegen, Branch feature/NN-… von develop, umsetzen mit Vitest-Tests, AAA prüfen, auf develop rebasen, Pull Request nach develop, danach Review mit pr-review. Verwenden bei jeder Änderungs- oder Feature-Anfrage („bau…“, „ändere…“, „füg … hinzu“).
---

# Ticket umsetzen

Gilt für jedes KI-Tool (Claude Code, Codex, Copilot, Cursor …) und für Menschen. Die Regeln stehen
in `AGENTS.md`; dieser Ablauf ist verbindlich.

## 1. Ticket anlegen

1. Nächste Nummer: höchste Nummer in `tickets/` + 1, zweistellig (`01`, `02`, … `10`).
2. Datei `tickets/NN-kurzer-titel.md` aus `tickets/_vorlage.md` anlegen. Titel: kurz, deutsch,
   Kleinbuchstaben mit Bindestrichen, beschreibt das Ziel (z. B. `03-kontakt-e-mail-eintragen`).
3. **Auftrag:** Mircos Wunsch in ein bis drei Sätzen. **Aufgaben:** konkrete, prüfbare Punkte
   als Checkliste. Nichts hineinschreiben, was Mirco nicht wollte.
4. Unklarheiten, die das Ziel ändern, vorher bei Mirco klären. Kleinigkeiten selbst entscheiden
   und im Ticket unter „Auftrag“ notieren („Annahme: …“).

## 2. Branch

```bash
git fetch origin
git checkout -b feature/NN-kurzer-titel origin/develop
```

Ticket-Datei als ersten Commit auf dem Branch committen (Status `in Arbeit`).

## 3. Umsetzen

- Aufgaben der Reihe nach erledigen, nach jeder erledigten Aufgabe den Haken im Ticket setzen.
- Regeln aus `AGENTS.md` beachten, vor allem: explizite Typen, Imports nur über Pfad-Aliase,
  Inhalte nur in `src/content/`, Farben nur aus den Tokens, nichts über Mirco erfinden.
- **Tests:** Jede neue Datei mit Logik in `src/app` bekommt eine `*.spec.ts` daneben (Vitest,
  `describe`/`it` auf Deutsch). Mocks mit `vi.fn`, `vi.spyOn`, `vi.stubGlobal`; nach dem Test
  `vi.restoreAllMocks()` bzw. `vi.unstubAllGlobals()`. Geänderte Logik → Test anpassen oder
  ergänzen. Tests prüfen Verhalten (was sieht/hört die Nutzerin), nicht Implementierung.
- Passende Fach-Skills nutzen: `projekt-hinzufuegen`, `profil-aktualisieren`.
- Commits klein, Nachricht auf Deutsch, z. B. „Kontakt-E-Mail auf der Startseite eintragen“.

## 4. Rebasen und prüfen

Es wird nur gerebased, nie gemergt (keine Merge-Commits):

```bash
git fetch origin
git rebase origin/develop          # Konflikte lösen, git rebase --continue
git push --force-with-lease        # nur auf den eigenen feature/-Branch
```

```bash
npm run format
npm run verify     # Format, Lint, Repo-Check, Tests, Build, CSP-Check
npm run a11y       # axe-core WCAG 2.2 AAA, Hell + Dunkel, Desktop + Handy (nach dem Build)
```

`npm run a11y` braucht einmalig `npx playwright install chromium`. Beides muss grün sein:
**0 Verstöße**, keine Ausnahmen. Bei sichtbaren Änderungen zusätzlich die Seite in Hell und
Dunkel ansehen (Screenshot), Tastaturbedienung und Fokus prüfen.

## 5. Pull Request

1. Ticket: alle Haken gesetzt, Status `im Review`, PR-Nummer eintragen.
2. Pushen: `git push -u origin feature/NN-kurzer-titel`.
3. PR **nach `develop`** öffnen. Titel: `NN – Titel`. Beschreibung:
   - Link auf das Ticket (`tickets/NN-….md`)
   - Was geändert wurde, in kurzen Punkten
   - Wie geprüft wurde (verify, a11y, ggf. Screenshots)
   - Offene Punkte / Fragen an Mirco
4. Mirco als Reviewer eintragen, wenn das Tool es kann.

## 6. Selbst reviewen

Direkt danach den Skill `pr-review` auf den eigenen PR anwenden. Gefundene Probleme auf
demselben Branch beheben, erneut prüfen, Ergebnis als Kommentar in den PR schreiben.

## Nie

- Direkt auf `develop` oder `main` pushen oder dort force-pushen.
- `develop` in den Feature-Branch mergen (immer rebasen).
- Einen PR selbst mergen. Mirco übernimmt per „Rebase and merge“; `develop` → `main` (live)
  macht Mirco selbst.
- Tests abschalten, überspringen (`it.skip`, `xit`) oder Prüfungen lockern, um grün zu werden.
