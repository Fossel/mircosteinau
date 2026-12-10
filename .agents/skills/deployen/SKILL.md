---
name: deployen
description: Bringt Änderungen an mircosteinau.de live und prüft oder repariert das Deployment (GitHub Actions → SSH → Docker auf dem netcup-V-Server). Verwenden bei „deploy“, „mach es live“, „ist die Seite online?“, „Deploy ist rot“.
---

# Deployen

## So funktioniert es

```text
feature/<nr>-… ──PR──► develop ──(Mirco merged develop → main)──► Push auf main
  └─► .github/workflows/deploy.yml
        1. verify: npm ci, check, test, build, a11y (rot → kein Deploy)
        2. deploy: SSH auf den V-Server → /opt/mircosteinau
           git reset --hard origin/main → docker compose up -d --build
           → wartet auf http://127.0.0.1:8090/healthz
```

Der Host-Nginx auf dem Server terminiert HTTPS für `www.mircosteinau.de` (ohne `www` → 301) und leitet auf
`127.0.0.1:8090`. Einmalige Einrichtung: `docs/DEPLOYMENT.md`. Änderungen an
`docker/server/mircosteinau.de.conf` übernimmt der Deploy nicht: Mirco kopiert sie von Hand
(`docs/DEPLOYMENT.md`, „Nginx-Vorlage geändert?“).

## Änderung live bringen

1. `npm run verify` muss grün sein.
2. Änderungen laufen über Issue, `feature/<nr>-…`-Branch und PR nach `develop`
   (Skill `ticket-umsetzen`).
3. **Nicht selbst mergen.** Mirco merged die PRs und bringt `develop` selbst nach `main`, per
   „Create a merge commit“ (wie alle PRs; nie „Rebase and merge“, sonst laufen `main` und
   `develop` auseinander);
   das Deployment startet dann automatisch.
   Ein manueller Neustart ohne Code-Änderung geht über „Run workflow“ beim Workflow „Deploy“
   (`workflow_dispatch`), nur auf Mircos Wunsch.

## Status prüfen

```bash
gh api "repos/Fossel/mircosteinau/actions/runs?branch=main&per_page=5" \
  --jq '.workflow_runs[] | [.name, .status, .conclusion, .head_sha[0:7], .html_url] | @tsv'
curl -sI https://www.mircosteinau.de | head -1
```

## Fehler finden

| Symptom                                                        | Ursache / Lösung                                                                                                                                           |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| „Repository-Secret … fehlt“                                    | Repository-Secrets `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY` fehlen (Settings → Secrets and variables → Actions)                                               |
| `verify` rot                                                   | lokal `npm run verify` ausführen und Fehler beheben                                                                                                        |
| Build meldet fehlenden CSP-Hash                                | genannten Hash in `docker/nginx.conf` bei `script-src` eintragen                                                                                           |
| `Permission denied (publickey)`                                | Public Key fehlt in `~/.ssh/authorized_keys` des Deploy-Users                                                                                              |
| `git fetch` scheitert auf dem Server                           | Remote im Checkout prüfen: `https://github.com/Fossel/mircosteinau.git` (Repo öffentlich, kein Key nötig)                                                  |
| Deploy hängt, dann `Connection reset` / `Connection timed out` | fail2ban hat den Runner gesperrt: `sudo fail2ban-client status sshd`, IP mit `unbanip` freigeben; `mode = normal` prüfen (`docs/DEPLOYMENT.md`, Schritt 7) |
| Health-Check läuft in Timeout                                  | auf dem Server `cd /opt/mircosteinau && docker compose logs --tail=100`                                                                                    |
| Seite 502                                                      | Container läuft nicht: `docker compose ps`; Port 8090 in Host-Nginx und Compose gleich?                                                                    |

Befehle auf dem Server führt Mirco aus (oder du per SSH nur mit seinem ausdrücklichen OK).
