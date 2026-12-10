# AGENTS.md

Persönliche Webseite von Mirco Steinau: **https://www.mircosteinau.de** (ohne `www` leitet um).
Diese Datei gilt für alle, die hier arbeiten: Menschen und alle KI-Tools (Claude Code, Codex,
Copilot, Cursor, Gemini …). Festgelegt von Mirco.

## Worum es geht

Die Seite stellt Mirco als Entwickler dar: Startseite, Projekte, Über mich (Werdegang,
Ausbildung, Kenntnisse), Impressum, Datenschutz. Einen Blog gibt es bewusst nicht. Inhalte und Code werden möglichst mit KI gepflegt. Dafür gibt es Skills in
`.agents/skills/` (Claude Code liest dieselben Dateien über `.claude/skills/`). Jeder Skill ist eine
Markdown-Datei `SKILL.md`; KI-Tools ohne Skill-Unterstützung lesen sie einfach als Anleitung.
Nutze sie, wenn eine Aufgabe dazu passt:

| Aufgabe                                                | Skill                  |
| ------------------------------------------------------ | ---------------------- |
| Jede neue Aufgabe von Mirco: Issue, Branch, Umsetzung  | `ticket-umsetzen`      |
| Pull Request prüfen (eigener oder fremder)             | `pr-review`            |
| Neues Projekt auf die Seite bringen                    | `projekt-hinzufuegen`  |
| Profil, Skills, Werdegang, Kontakt, Platzhalter füllen | `profil-aktualisieren` |
| Änderung live bringen, Deploy prüfen oder reparieren   | `deployen`             |

## Tech-Stack

- Angular 22 (Standalone-Komponenten, Signals, neue Control-Flow-Syntax `@if`/`@for`)
- **Statisches Prerendering** (`outputMode: "static"`): jede Route wird beim Build zu HTML
- Tailwind CSS 4 (+ `@tailwindcss/typography` für Markdown-Texte)
- Projekttexte in Markdown über `marked` (Zwischenüberschriften ab `##`)
- Helles und dunkles Design über CSS-Variablen in `src/styles.css` (Klasse `dark` am `<html>`).
  **Startdesign folgt der Systemeinstellung**, der Schalter überschreibt das (gespeichert). Beide Designs sind bewusst
  schlicht und elegant: Hell in sanftem Grauweiß, Dunkel in tiefem Tannengrün, jeweils ein grüner Akzent, keine
  bunten Flächen (Mircos Wunsch). Die Töne aus `src/app/shared/tones.ts` bleiben als Struktur,
  zeigen aber in beiden Designs dieselbe dezente Chip-Farbe.
- Tests: Vitest über `ng test`
- Auslieferung: Nginx im Docker-Container, Host-Nginx mit Let's Encrypt auf dem netcup-V-Server

## Wo was liegt

```text
src/content/profile.ts        Name, Rolle, Über-mich-Texte, Skills, Werdegang, Links
src/content/projects.ts       Projekte (Reihenfolge = Anzeige-Reihenfolge)
src/content/glossary.ts       Ausgeschriebene Abkürzungen (für <abbr>, WCAG 3.1.4)
src/content/placeholder.ts    placeholder('…') markiert noch offene Inhalte
src/index.spec.ts             Test für das Hell/Dunkel-Skript in index.html
src/app/pages/                Seiten (eine Komponente pro Route)
src/app/shared/               Wiederverwendbare Bausteine (Karten, Pipes, SEO)
src/app/app.routes.ts         Routen
src/app/app.routes.server.ts  Prerendering (Projekt-Slugs kommen aus den Inhalten)
docker/                       Container-Nginx + Vorlage für den Host-Nginx
.github/workflows/            CI (jeder PR) und Deploy (Push auf main)
docs/DEPLOYMENT.md            Server-, DNS- und GitHub-Einrichtung
scripts/                      Build-Helfer, Repo-Check, a11y-Check
.github/ISSUE_TEMPLATE/       Vorlage für Aufgaben (GitHub Issues)
.agents/skills/               Skills für alle KI-Tools (.claude/skills verlinkt darauf)
```

Inhalte gehören in `src/content/`, nicht in Templates. Templates lesen nur daraus.

## Regeln

1. **TypeScript immer mit Typen.** Variablen, Parameter, Rückgabewerte und Properties bekommen
   explizite Typen. Kein `any` (ESLint verbietet es).
2. **`main` ist live, `develop` sammelt.** Jeder Push auf `main` wird automatisch deployed.
   Niemand pusht direkt auf `main` oder `develop`. Jede Aufgabe bekommt ein GitHub Issue (das
   „Ticket“) und einen eigenen Branch `feature/<issue-nr>-<thema>` von `develop`; der Pull
   Request geht nach `develop` und enthält `Closes #<issue-nr>`; das Issue wird geschlossen, sobald der
   PR nach `develop` gemergt ist (Workflow `close-issues.yml`). `develop` nach `main` mergt Mirco selbst; für diesen Release-PR entfällt
   in der CI die Prüfung von Branch-Name, `Closes #N` und Merge-Commits.
3. **Lokal rebasen, PRs per Merge-Commit übernehmen.** Ist `develop` weiter, wird der
   Feature-Branch auf `origin/develop` gerebased (`git rebase origin/develop`, danach
   `git push --force-with-lease`), nie `develop` hineingemergt. Der Feature-Branch selbst enthält
   also keine Merge-Commits (CI prüft das). Jeder Pull Request – nach `develop` und der Release-PR
   `develop` → `main` – wird per „Create a merge commit“ übernommen. Nie „Squash and merge“, und
   für den Release-PR nie „Rebase and merge“ (das kopiert jeden Commit mit neuer ID; dann laufen
   `main` und `develop` auseinander). Force-Push nur auf den eigenen Feature-Branch, nie auf
   `develop` oder `main`.
4. **Nie alleine mergen.** Ein Pull Request wird nur mit Mircos ausdrücklichem OK gemergt.
5. **Test und grüner Build.** Jede Komponente, jeder Pipe und jeder Service hat eine eigene
   `*.spec.ts` daneben (Vitest; Mocks mit `vi.fn`, `vi.spyOn`, `vi.stubGlobal`). Neue oder
   geänderte Logik bekommt einen Test. Vor jedem PR muss `npm run verify` (Format, Lint,
   Repo-Check, Tests, Build inkl. CSP-Check) grün sein.
6. **Nichts erfinden.** Fakten über Mirco (Arbeitgeber, Abschlüsse, Zahlen, Kunden) nur
   übernehmen, wenn Mirco sie genannt hat oder sie belegbar sind. Sonst `placeholder('…')`
   verwenden und Mirco fragen.
7. **Keine Secrets, keine externen Tracker oder Schriften.** Die Seite lädt nichts von fremden
   Servern; das steht so in der Datenschutzerklärung. Neue externe Quellen brauchen eine
   Anpassung der CSP in `docker/nginx.conf` und der Datenschutzerklärung.
8. **Sprache:** Seiteninhalte und Commit-Messages auf Deutsch, du-Form auf der Seite.
9. **Barrierefreiheit WCAG 2.2 AAA, ohne Ausnahme.** Konkret:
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
   - Vor dem PR `npm run a11y` (axe-core, alle WCAG-2.2-Regeln bis AAA, Hell und Dunkel,
     Desktop und Handy): 0 Verstöße. CI prüft das bei jedem PR.
10. **Imports immer über Pfad-Aliase, nie relativ** (`./`, `../` verbietet ESLint):

| Alias        | Ordner             |
| ------------ | ------------------ |
| `@app/*`     | `src/app/*`        |
| `@pages/*`   | `src/app/pages/*`  |
| `@shared/*`  | `src/app/shared/*` |
| `@content/*` | `src/content/*`    |

Beispiel: `import { profile } from '@content/content';`. Neuer Ordner mit eigenem Alias →
in `tsconfig.json` unter `paths` eintragen.

11. **Private Daten:** Telefonnummer, Geburtsdatum und Familienstand gehören nicht auf die Seite.
12. **Komponenten immer als `.ts` + `.html`.** Kein HTML im TypeScript: kein `template:`, sondern
    `templateUrl: './name.html'` mit der Datei daneben (`name.ts`, `name.html`, `name.spec.ts`).
    `npm run check:repo` prüft das.

## Befehle

```bash
npm install               # einmalig
npm run hooks:install     # Git-Hooks aktivieren (pre-commit: Format+Lint, pre-push: Tests)
npm start                 # Dev-Server auf http://localhost:4200
npm test                  # Unit-Tests
npm run verify            # alles, was CI prüft
npm run check:repo        # jede Logik-Datei hat eine Spec, Skills verlinkt
npm run a11y              # axe-core AAA-Prüfung aller Seiten (nach build; einmalig: npx playwright install chromium)
npm run format            # Prettier anwenden
npm run placeholders      # offene Platzhalter auflisten
```

## Ablauf für jede Aufgabe (verbindlich)

```text
1. Mirco schreibt eine Aufgabe.
2. GitHub Issue anlegen (Vorlage „Aufgabe“): Auftrag, Aufgaben als Checkliste. Nummer = N.
3. git fetch origin && git checkout -b feature/N-kurzer-titel origin/develop
4. Aufgaben aus dem Issue umsetzen, Tests schreiben, Haken im Issue setzen.
5. Vor dem Push auf den neuesten Stand rebasen: git fetch origin && git rebase origin/develop
   npm run verify und npm run a11y grün (0 Verstöße).
6. Pushen, Pull Request nach develop öffnen (Titel wie das Issue, im Text "Closes #N").
7. Den PR selbst reviewen (Skill pr-review): Issue vollständig? Regeln eingehalten? AAA? Tests?
   Befunde beheben, Ergebnis als Kommentar in den PR.
8. Mirco prüft und übernimmt per "Create a merge commit". develop → main (live) macht Mirco
   selbst, ebenfalls per "Create a merge commit" (Regel 3).
9. Nach dem Merge schließt der Workflow close-issues.yml das Issue. Ist es noch offen:
   gh issue close N --reason completed --comment "Erledigt mit #PR".
```

Details: `.agents/skills/ticket-umsetzen/SKILL.md` und `.agents/skills/pr-review/SKILL.md`.

## Stolperfallen

- **CSP-Hashes:** Angular erzeugt beim Prerendering kleine Inline-Skripte. Ändern die sich (z. B.
  nach einem Angular-Update), schlägt `npm run build` mit dem neuen Hash fehl. Den genannten
  Hash in `docker/nginx.conf` bei `script-src` eintragen, alte Hashes entfernen.
- **Neue Route:** in `app.routes.ts` eintragen. Routen mit Parameter brauchen in
  `app.routes.server.ts` ein `getPrerenderParams`, sonst entsteht keine HTML-Datei.
- **Favicon und Vorschaubild:** Quelle ist `public/favicon.svg`. Nach einer Änderung daran (oder
  an Name/Rolle) `node scripts/generate-icons.mjs` ausführen; das erzeugt `favicon.ico`, die
  PNG-Icons und `og-image.png` neu. SEO-Tags und strukturierte Daten setzt `SeoService`.
- **Hell/Dunkel ohne Flackern:** Das kleine Skript in `src/index.html` setzt die Klasse `dark`
  vor dem ersten Zeichnen. Wer es ändert, muss den neuen CSP-Hash eintragen.
