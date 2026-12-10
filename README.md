# mircosteinau.de

Persönliche Webseite von Mirco Steinau, Frontend-Entwickler. Angular mit statischem
Prerendering, Tailwind CSS, hellem und dunklem Design, barrierefrei nach WCAG 2.2 AAA, Push-to-Deploy auf einen netcup-V-Server und AI Skills für die Pflege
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

- `profile.ts`: Über mich, Werdegang, Ausbildung, Kenntnisse, Kontakt
- `projects.ts`: Projekte
- `glossary.ts`: ausgeschriebene Abkürzungen (Barrierefreiheit)

Am einfachsten mit Claude Code im Repo, zum Beispiel:

> Füg mein neues Projekt hinzu: <Link zum Repo>.
> Ich habe einen neuen Job, aktualisiere meinen Werdegang.
> Welche Platzhalter sind noch offen?

Die Skills liegen tool-neutral in `.agents/skills/` (für Claude Code verlinkt unter
`.claude/skills/`), die Regeln und der Ablauf mit GitHub Issues als Tickets in `AGENTS.md`.
Offene Platzhalter zeigt `npm run placeholders`.

## Qualität

```bash
npm run verify    # Prettier, ESLint, Vitest, Build, Sitemap, CSP-Check
```

## Deployment

Jeder Push auf `main` geht über GitHub Actions automatisch live. Änderungen laufen über ein
GitHub Issue, einen `feature/<issue-nr>-…`-Branch und einen Pull Request nach `develop`;
`develop` nach `main` mergt Mirco. Einrichtung von Server, DNS und Secrets:
[`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).
