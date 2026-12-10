---
name: pr-review
description: Reviewt einen Pull Request für mircosteinau.de gegen sein GitHub Issue (Ticket) und die Regeln aus AGENTS.md – Vollständigkeit, Tests, WCAG 2.2 AAA, Typen, Imports, Inhalte, Sicherheit – und schreibt das Ergebnis als Kommentar in den PR. Verwenden nach jedem eigenen PR (Schritt 6 von ticket-umsetzen) und bei „review den PR“, „prüf MR/PR #…“.
---

# PR-Review

Gilt für jedes KI-Tool und für Menschen. Ziel: Mirco soll nur noch freigeben müssen.
Ein Review ändert nichts am Ziel des Issues; es prüft, ob es erreicht ist.

## 1. Material sammeln

- PR-Diff gegen `develop`: `git fetch origin && git diff origin/develop...HEAD`
  (oder über die GitHub-Oberfläche/API).
- Das Issue, das der PR mit `Closes #N` schließt: `gh issue view N` bzw.
  `gh api repos/Fossel/mircosteinau/issues/N`. Fehlt der Verweis → Befund „Issue fehlt“.
- `AGENTS.md` (Regeln).

## 2. Prüfen – jede Zeile mit Ergebnis

**Issue**

- [ ] Jede Aufgabe aus dem Issue ist im Diff umgesetzt (Aufgabe für Aufgabe abhaken).
- [ ] Nichts Unverlangtes dabei (keine Nebenbaustellen ohne Notiz im Issue).
- [ ] PR-Text beginnt mit `Closes #N`; Branch `feature/N-…` mit derselben Nummer; Ziel `develop`.
- [ ] Erledigte Punkte im Issue abgehakt.
- [ ] Branch sitzt auf dem aktuellen `origin/develop` (gerebased), keine Merge-Commits im Branch
      (Mirco übernimmt den PR selbst per „Create a merge commit“):
      `git log --merges origin/develop..HEAD` ist leer.

**Tests und Build**

- [ ] `npm run verify` lokal grün und CI grün.
- [ ] Jede neue/geänderte Datei mit Logik hat eine passende `*.spec.ts`; die Tests prüfen das neue
      Verhalten wirklich (Test einmal gedanklich „kaputt machen“: würde er rot?).
- [ ] Kein `it.skip`, `xit`, `.only`, auskommentierter Test, gelockerte Prüfung.

**Barrierefreiheit WCAG 2.2 AAA (ohne Ausnahme)**

- [ ] `npm run a11y`: 0 Verstöße in Hell und Dunkel, Desktop und Handy.
- [ ] Neue Farben nur aus Tokens; Kontrast ≥ 7:1 in Hell und Dunkel, auch auf Verläufen.
- [ ] Bedienelemente ≥ 44 × 44 px, sichtbarer Fokus, mit Tastatur erreichbar.
- [ ] Genau eine `h1`, keine übersprungenen Überschriftenebenen.
- [ ] Linktexte ohne Umgebung verständlich; Bilder mit sinnvollem `alt`; Deko mit `aria-hidden`.
- [ ] Neue Abkürzungen in `src/content/glossary.ts`; Bewegung nur mit `motion-safe:`.
- [ ] Einfache Sprache, kurze Sätze, du-Form.

**Code**

- [ ] Explizite Typen, kein `any`; Imports nur über `@app`, `@pages`, `@shared`, `@content`.
- [ ] Inhalte in `src/content/`, nicht in Templates.
- [ ] Keine Secrets, keine externen Quellen (sonst CSP + Datenschutzerklärung angepasst).
- [ ] Keine privaten Daten (Telefon, Geburtsdatum, Familienstand); nichts über Mirco erfunden.
- [ ] Neue Route → `app.routes.ts` und ggf. `getPrerenderParams`; geänderte Inline-Skripte →
      CSP-Hash in `docker/nginx.conf`.
- [ ] Doku aktuell (AGENTS.md, Skills, README), wenn sich Ablauf oder Struktur ändert.

## 3. Befunde behandeln

- Eigener PR: Befunde selbst beheben, erneut prüfen, dann erst kommentieren.
- Fremder PR: Befunde als Kommentar, nichts pushen, solange niemand darum bittet.
- Einordnen: **Muss** (Regelverstoß, fehlende Aufgabe, roter Test, AAA-Verstoß) oder **Kann**
  (Verbesserung).

## 4. Ergebnis in den PR schreiben

```markdown
## Review gegen Issue #N

**Ergebnis:** bereit für Mirco | Änderungen nötig

### Issue

- [x] Aufgabe 1 … (Datei/Stelle)
- [ ] Aufgabe 2 … fehlt: …

### Prüfungen

- verify: grün (N Tests) · CI: grün · a11y: 0 Verstöße (Hell/Dunkel, Desktop/Handy)

### Befunde

- Muss: … / Kann: … (oder „keine“)
```

Nie selbst mergen und keinen PR genehmigen (approve) im Namen von Mirco.
