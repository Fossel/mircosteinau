# mircosteinau.de

Persönliche Webseite von Mirco Steinau, Full-Stack-Entwickler. Angular mit statischem
Prerendering, Tailwind CSS, Push-to-Deploy auf einen netcup-V-Server und AI Skills für die Pflege
mit Claude Code.

## Schnellstart

```bash
nvm use                 # Node aus .nvmrc
npm install
npm run hooks:install   # Git-Hooks: pre-commit (Format + Lint), pre-push (Tests)
npm start               # http://localhost:4200
```

## Inhalte pflegen

Alle Inhalte liegen in `src/content/`:

- `profile.ts`: Über mich, Skills, Werdegang, Kontakt
- `projects.ts`: Projekte
- `blog/`: Blogposts als Markdown + Verzeichnis `posts.ts`

Am einfachsten mit Claude Code im Repo, zum Beispiel:

> Füg mein Projekt aquariumhelfer.de hinzu.
> Schreib einen Blogpost über unser Docker-Deployment.
> Welche Platzhalter sind noch offen?

Die passenden Skills liegen in `.claude/skills/`, die Regeln in `CLAUDE.md`.
Offene Platzhalter zeigt `npm run placeholders`.

## Qualität

```bash
npm run verify    # Prettier, ESLint, Vitest, Build, Sitemap, CSP-Check
```

## Deployment

Jeder Push auf `main` geht über GitHub Actions automatisch live. Änderungen laufen über
`feature/…`-Branches und Pull Requests. Einrichtung von Server, DNS und Secrets:
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
