---
name: ticket-umsetzen
description: Setzt jede neue Aufgabe von Mirco nach festem Ablauf um – GitHub Issue als Ticket anlegen, Branch feature/<nr>-… von develop, umsetzen mit Vitest-Tests, AAA prüfen, auf develop rebasen, Pull Request nach develop mit „Closes #nr“, danach Review mit pr-review; nach dem Merge wird das Issue geschlossen. Verwenden bei jeder Änderungs- oder Feature-Anfrage („bau…“, „ändere…“, „füg … hinzu“).
---

# Ticket umsetzen

Gilt für jedes KI-Tool (Claude Code, Codex, Copilot, Cursor …) und für Menschen. Die Regeln stehen
in `AGENTS.md`; dieser Ablauf ist verbindlich. Tickets sind **GitHub Issues** im Repo
`Fossel/mircosteinau`.

## 1. Issue anlegen

1. Titel: kurz, deutsch, beschreibt das Ziel (z. B. „Kontakt-E-Mail eintragen“).
2. Text nach der Vorlage `.github/ISSUE_TEMPLATE/aufgabe.md`: **Auftrag** (Mircos Wunsch in ein
   bis drei Sätzen), **Aufgaben** (konkrete, prüfbare Punkte als Checkliste), **Fertig, wenn**.
   Nichts hineinschreiben, was Mirco nicht wollte.
3. Anlegen, je nach Werkzeug:

   ```bash
   gh issue create --title "Kontakt-E-Mail eintragen" --body-file issue.md
   # oder per API:
   gh api repos/Fossel/mircosteinau/issues -f title="…" -F body=@issue.md
   ```

   Ohne GitHub-Zugang: Mirco bitten, das Issue anzulegen, und den Text dafür liefern.

4. Die Issue-Nummer `N` ist die Ticketnummer. Issues und PRs teilen sich die Nummern; Lücken sind
   normal.
5. Unklarheiten, die das Ziel ändern, vorher bei Mirco klären. Kleinigkeiten selbst entscheiden
   und im Issue unter „Auftrag“ notieren („Annahme: …“).

## 2. Branch

```bash
git fetch origin
git checkout -b feature/N-kurzer-titel origin/develop
```

Name: `feature/` + Issue-Nummer + Titel in Kleinbuchstaben mit Bindestrichen,
z. B. `feature/7-kontakt-e-mail-eintragen`.

## 3. Umsetzen

- Aufgaben der Reihe nach erledigen; erledigte Punkte im Issue abhaken.
- Regeln aus `AGENTS.md` beachten, vor allem: explizite Typen, Imports nur über Pfad-Aliase,
  Inhalte nur in `src/content/`, Farben nur aus den Tokens, nichts über Mirco erfinden.
- **Tests:** Jede neue Datei mit Logik in `src/app` bekommt eine `*.spec.ts` daneben (Vitest,
  `describe`/`it` auf Deutsch). Mocks mit `vi.fn`, `vi.spyOn`, `vi.stubGlobal`; nach dem Test
  `vi.restoreAllMocks()` bzw. `vi.unstubAllGlobals()`. Geänderte Logik → Test anpassen oder
  ergänzen. Tests prüfen Verhalten (was sieht/hört die Nutzerin), nicht Implementierung.
- Passende Fach-Skills nutzen: `projekt-hinzufuegen`, `profil-aktualisieren`.
- Commits klein, Nachricht auf Deutsch, mit Bezug aufs Issue, z. B.
  „Kontakt-E-Mail auf der Startseite eintragen (#7)“.

## 4. Rebasen und prüfen

Auf dem Feature-Branch wird nur gerebased, nie `develop` hineingemergt (keine Merge-Commits im
Branch; Mirco übernimmt den PR später selbst per „Create a merge commit“):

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

1. Pushen: `git push -u origin feature/N-kurzer-titel`.
2. PR **nach `develop`** öffnen (Vorlage `.github/pull_request_template.md`). Titel wie das
   Issue. Beschreibung:
   - erste Zeile `Closes #N`. Darüber wird das Issue nach dem Merge geschlossen (Schritt 7).
     Gezählt werden nur Zeilen, die mit `Closes #N` beginnen; Beispiele wie „fixes #12“ mitten im
     Text schließen nichts.
   - Was geändert wurde, in kurzen Punkten
   - Wie geprüft wurde (verify, a11y, ggf. Screenshots)
   - Offene Punkte / Fragen an Mirco
3. Mirco als Assignee eintragen, wenn das Tool es kann.

## 6. Selbst reviewen

Direkt danach den Skill `pr-review` auf den eigenen PR anwenden. Gefundene Probleme auf
demselben Branch beheben, erneut prüfen, Ergebnis als Kommentar in den PR schreiben.

## 7. Nach dem Merge: Issue schließen

Sobald Mirco den PR nach `develop` gemergt hat, schließt der Workflow
`.github/workflows/close-issues.yml` jedes Issue aus einer Zeile `Closes #N` mit einem Kommentar.
Schon geschlossene Issues überspringt er; lässt sich eines nicht schließen, schließt er die
übrigen trotzdem und wird erst am Ende rot.

Ist das Issue danach noch offen (z. B. fehlte `Closes #N` oder der Workflow ist rot), von Hand
schließen:

```bash
gh pr view <pr-nr> --json state --jq .state     # muss MERGED sein
gh issue close N --reason completed --comment "Erledigt mit #<pr-nr> (gemergt nach develop)."
```

Nie ein Issue schließen, dessen PR noch offen ist oder ohne Merge geschlossen wurde.

## Nie

- Direkt auf `develop` oder `main` pushen oder dort force-pushen.
- `develop` in den Feature-Branch mergen (immer rebasen).
- Einen PR selbst mergen. Mirco übernimmt per „Create a merge commit“; `develop` → `main` (live)
  macht Mirco selbst, ebenfalls per „Create a merge commit“ (AGENTS.md, Regel 3).
- Tests abschalten, überspringen (`it.skip`, `xit`) oder Prüfungen lockern, um grün zu werden.
