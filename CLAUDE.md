# CLAUDE.md

Persönliche Webseite von Mirco Steinau: **https://mircosteinau.de**.
Diese Datei gilt für alle, die hier arbeiten: Menschen und AI-Agenten. Festgelegt von Mirco.

## Worum es geht

Die Seite stellt Mirco als Entwickler dar: Startseite, Projekte, Über mich (Werdegang,
Ausbildung, Kenntnisse), Impressum, Datenschutz. Einen Blog gibt es bewusst nicht. Inhalte werden möglichst mit KI gepflegt. Dafür gibt es Skills in
`.claude/skills/` – nutze sie, wenn eine Aufgabe dazu passt:

| Aufgabe                                                | Skill                  |
| ------------------------------------------------------ | ---------------------- |
| Neues Projekt auf die Seite bringen                    | `projekt-hinzufuegen`  |
| Profil, Skills, Werdegang, Kontakt, Platzhalter füllen | `profil-aktualisieren` |
| Änderung live bringen, Deploy prüfen oder reparieren   | `deployen`             |

## Tech-Stack

- Angular 22 (Standalone-Komponenten, Signals, neue Control-Flow-Syntax `@if`/`@for`)
- **Statisches Prerendering** (`outputMode: "static"`): jede Route wird beim Build zu HTML
- Tailwind CSS 4 (+ `@tailwindcss/typography` für Markdown-Texte)
- Projekttexte in Markdown über `marked` (Zwischenüberschriften ab `##`)
- Helles und dunkles Design über CSS-Variablen in `src/styles.css` (Klasse `dark` am `<html>`).
  **Startdesign folgt der Systemeinstellung**, der Schalter überschreibt das (gespeichert). Dunkel darf bunt sein (Töne aus
  `src/app/shared/tones.ts`); Hell bleibt bewusst ruhig: Grauweiß, ein Violett-Akzent, keine
  bunten Flächen (Mircos Wunsch).
- Tests: Vitest über `ng test`
- Auslieferung: Nginx im Docker-Container, Host-Nginx mit Let's Encrypt auf dem netcup-V-Server

## Wo was liegt

```text
src/content/profile.ts        Name, Rolle, Über-mich-Texte, Skills, Werdegang, Links
src/content/projects.ts       Projekte (Reihenfolge = Anzeige-Reihenfolge)
src/content/glossary.ts       Ausgeschriebene Abkürzungen (für <abbr>, WCAG 3.1.4)
src/content/placeholder.ts    placeholder('…') markiert noch offene Inhalte
src/app/pages/                Seiten (eine Komponente pro Route)
src/app/shared/               Wiederverwendbare Bausteine (Karten, Pipes, SEO)
src/app/app.routes.ts         Routen
src/app/app.routes.server.ts  Prerendering (Projekt-Slugs kommen aus den Inhalten)
docker/                       Container-Nginx + Vorlage für den Host-Nginx
.github/workflows/            CI (jeder PR) und Deploy (Push auf main)
docs/DEPLOYMENT.md            Server-, DNS- und GitHub-Einrichtung
```

Inhalte gehören in `src/content/`, nicht in Templates. Templates lesen nur daraus.

## Regeln

1. **TypeScript immer mit Typen.** Variablen, Parameter, Rückgabewerte und Properties bekommen
   explizite Typen. Kein `any` (ESLint verbietet es).
2. **`main` ist live.** Jeder Push auf `main` wird automatisch deployed. Deshalb: kein direkter
   Push auf `main`. Jede Änderung läuft über einen eigenen Branch `feature/<thema>` und einen
   Pull Request nach `main`.
3. **Nie alleine mergen.** Ein Pull Request wird nur mit Mircos ausdrücklichem OK gemergt.
4. **Test und grüner Build.** Neue oder geänderte Logik bekommt einen Test. Vor jedem PR muss
   `npm run verify` (Format, Lint, Tests, Build inkl. CSP-Check) grün sein.
5. **Nichts erfinden.** Fakten über Mirco (Arbeitgeber, Abschlüsse, Zahlen, Kunden) nur
   übernehmen, wenn Mirco sie genannt hat oder sie belegbar sind. Sonst `placeholder('…')`
   verwenden und Mirco fragen.
6. **Keine Secrets, keine externen Tracker oder Schriften.** Die Seite lädt nichts von fremden
   Servern; das steht so in der Datenschutzerklärung. Neue externe Quellen brauchen eine
   Anpassung der CSP in `docker/nginx.conf` und der Datenschutzerklärung.
7. **Sprache:** Seiteninhalte und Commit-Messages auf Deutsch, du-Form auf der Seite.
8. **Barrierefreiheit WCAG 2.2 AAA, ohne Ausnahme.** Konkret:
   - Farben nur aus den Tokens in `src/styles.css` (`text-ink`, `text-muted`, `text-accent`,
     `bg-page`, `bg-surface`, `bg-hero`, `btn-primary`, Chip-Töne aus `tones.ts` …). Jede
     Text/Hintergrund-Kombination ≥ 7:1, in Hell **und** Dunkel, auch auf Verläufen. Neue Farben
     vorher nachrechnen. Dekorative Kreise/Streifen tragen nie Text.
   - Bedienelemente mindestens 44 × 44 Pixel (`min-h-11`), sichtbarer Fokus bleibt erhalten.
   - Linktexte sind ohne Umgebung verständlich („turnieronline.de besuchen“, nicht „Mehr“).
   - Genau eine `h1` pro Seite, keine übersprungenen Überschriftenebenen.
   - Jede Abkürzung steht in `src/content/glossary.ts` (ein Test prüft die Inhalte); in
     Templates `| abbr` bzw. `<abbr title>` verwenden.
   - Bewegung nur mit `motion-safe:`; Bilder brauchen einen sinnvollen `alt`-Text.
   - Einfache Sprache, kurze Sätze.
   - Vor dem PR die Seite mit axe-core (Regeln `wcag2aaa`, `wcag22aa`) in Hell und Dunkel
     prüfen: 0 Verstöße.
9. **Imports immer über Pfad-Aliase, nie relativ** (`./`, `../` verbietet ESLint):

   | Alias        | Ordner             |
   | ------------ | ------------------ |
   | `@app/*`     | `src/app/*`        |
   | `@pages/*`   | `src/app/pages/*`  |
   | `@shared/*`  | `src/app/shared/*` |
   | `@content/*` | `src/content/*`    |

   Beispiel: `import { profile } from '@content/content';`. Neuer Ordner mit eigenem Alias →
   in `tsconfig.json` unter `paths` eintragen.

10. **Private Daten:** Telefonnummer, Geburtsdatum und Familienstand gehören nicht auf die Seite.

## Befehle

```bash
npm install               # einmalig
npm run hooks:install     # Git-Hooks aktivieren (pre-commit: Format+Lint, pre-push: Tests)
npm start                 # Dev-Server auf http://localhost:4200
npm test                  # Unit-Tests
npm run verify            # alles, was CI prüft
npm run format            # Prettier anwenden
npm run placeholders      # offene Platzhalter auflisten
```

## Ablauf in Kurzform

```text
git fetch origin
git checkout -b feature/<thema> origin/main
# umsetzen + Test
npm run verify
git push -u origin feature/<thema>
# Pull Request nach main → Mirco prüft und merged → GitHub Actions deployed automatisch
```

## Stolperfallen

- **CSP-Hashes:** Angular erzeugt beim Prerendering kleine Inline-Skripte. Ändern die sich (z. B.
  nach einem Angular-Update), schlägt `npm run build` mit dem neuen Hash fehl. Den genannten
  Hash in `docker/nginx.conf` bei `script-src` eintragen, alte Hashes entfernen.
- **Neue Route:** in `app.routes.ts` eintragen. Routen mit Parameter brauchen in
  `app.routes.server.ts` ein `getPrerenderParams`, sonst entsteht keine HTML-Datei.
- **Hell/Dunkel ohne Flackern:** Das kleine Skript in `src/index.html` setzt die Klasse `dark`
  vor dem ersten Zeichnen. Wer es ändert, muss den neuen CSP-Hash eintragen.
