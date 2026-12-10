---
name: projekt-hinzufuegen
description: Fügt ein neues Projekt zur Webseite hinzu oder aktualisiert ein bestehendes (src/content/projects.ts). Verwenden, wenn Mirco ein Projekt, eine App, ein Repo oder eine Arbeit auf der Seite zeigen will.
---

# Projekt hinzufügen

Projekte stehen in `src/content/projects.ts` als Array vom Typ `Project` (`src/content/types.ts`).
Die Reihenfolge im Array ist die Reihenfolge auf der Seite: neueste bzw. wichtigste zuerst.

## 1. Infos sammeln

Frag Mirco nur nach dem, was fehlt, **eine Frage pro Nachricht**. Prüfe vorher, was du selbst
herausfinden kannst (verlinktes GitHub-Repo: README, `package.json`, Sprache; Webseite des
Projekts).

Benötigt:

- **Titel** und **ein Satz** Zusammenfassung (für Karte und Meta-Description, max. ~160 Zeichen)
- **Beschreibung** (Markdown): Was ist es, welches Problem löst es, was war Mircos Rolle,
  was ist technisch interessant. Gern mit `### Zwischenüberschriften` und Listen.
- **Technologien** (`tech`), **Status** (`live`, `in-arbeit`, `archiviert`), **Zeitraum**
- **Links** (nur `https://`), z. B. „Zur Seite“, „Quellcode auf GitHub“
- **featured**: Soll es auf der Startseite stehen? (Startseite zeigt idealerweise 2 oder 4)

Nichts erfinden. Was Mirco nicht weiß oder nicht sagen will: `placeholder('…')`.

## 2. Eintragen

- `slug`: Kleinbuchstaben, Ziffern, Bindestriche, eindeutig (`turnieronline`, `meine-app`).
  Er bestimmt die Adresse `/projekte/<slug>`. Bestehende Slugs nicht ändern (Links brechen).
- Markdown-Text als Template-String. Backticks im Text mit `\`` escapen.
- Ist ein Platzhalter-Projekt (`weiteres-projekt`) vorhanden und passt, ersetze es.

## 3. Prüfen

```bash
npm run format
npm run verify
```

Die Tests in `src/content/content.spec.ts` prüfen eindeutige Slugs und https-Links. Optional mit
`npm start` die Seiten `/projekte` und `/projekte/<slug>` ansehen.

## 4. Abschließen

Branch `feature/projekt-<slug>`, Commit z. B. „Projekt <Titel> hinzugefügt“, Pull Request nach
`main`. Nicht selbst mergen: nach Mircos Merge geht die Seite automatisch live.
