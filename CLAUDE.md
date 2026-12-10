# CLAUDE.md

Persönliche Webseite von Mirco Steinau: **https://mircosteinau.de**.
Diese Datei gilt für alle, die hier arbeiten: Menschen und AI-Agenten. Festgelegt von Mirco.

## Worum es geht

Die Seite stellt Mirco als Entwickler dar: Startseite, Projekte, Blog, Über mich, Impressum,
Datenschutz. Inhalte werden möglichst mit KI gepflegt. Dafür gibt es Skills in
`.claude/skills/` – nutze sie, wenn eine Aufgabe dazu passt:

| Aufgabe                                                | Skill                  |
| ------------------------------------------------------ | ---------------------- |
| Neues Projekt auf die Seite bringen                    | `projekt-hinzufuegen`  |
| Blogpost schreiben oder überarbeiten                   | `blogpost-schreiben`   |
| Profil, Skills, Werdegang, Kontakt, Platzhalter füllen | `profil-aktualisieren` |
| Änderung live bringen, Deploy prüfen oder reparieren   | `deployen`             |

## Tech-Stack

- Angular 22 (Standalone-Komponenten, Signals, neue Control-Flow-Syntax `@if`/`@for`)
- **Statisches Prerendering** (`outputMode: "static"`): jede Route wird beim Build zu HTML
- Tailwind CSS 4 (+ `@tailwindcss/typography` für Markdown-Texte)
- Markdown über `marked`, `.md`-Dateien werden als Text importiert (`angular.json` → `loader`)
- Tests: Vitest über `ng test`
- Auslieferung: Nginx im Docker-Container, Host-Nginx mit Let's Encrypt auf dem netcup-V-Server

## Wo was liegt

```text
src/content/profile.ts        Name, Rolle, Über-mich-Texte, Skills, Werdegang, Links
src/content/projects.ts       Projekte (Reihenfolge = Anzeige-Reihenfolge)
src/content/blog/posts.ts     Verzeichnis der Blogposts
src/content/blog/*.md         Blogpost-Texte (Markdown)
src/content/placeholder.ts    placeholder('…') markiert noch offene Inhalte
src/app/pages/                Seiten (eine Komponente pro Route)
src/app/shared/               Wiederverwendbare Bausteine (Karten, Pipes, SEO)
src/app/app.routes.ts         Routen
src/app/app.routes.server.ts  Prerendering (Projekt-/Blog-Slugs kommen aus den Inhalten)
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
- **Neue `.md`-Datei:** muss in `src/content/blog/posts.ts` importiert werden, sonst fehlt sie.
