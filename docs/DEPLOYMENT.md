# Deployment und Einrichtung

Ziel: `https://www.mircosteinau.de` läuft als Docker-Container auf dem netcup-V-Server. Jeder Push
auf `main` deployed automatisch, genau wie beim Turnierplaner. Deployed wird nur, wenn vorher
alle Prüfungen grün sind (Job `verify` in `.github/workflows/deploy.yml`: Format, Lint,
Repo-Check, Tests, Build, Barrierefreiheit).

| Was             | Wert                                                               |
| --------------- | ------------------------------------------------------------------ |
| Branch          | `main`                                                             |
| Domain          | `www.mircosteinau.de` (ohne `www` und `http://` leiten per 301 um) |
| Server          | `185.163.116.157` / `2a03:4000:3b:f50::1` (wie Turnierplaner)      |
| Server-Checkout | `/opt/mircosteinau`                                                |
| lokaler Port    | `127.0.0.1:8090` (Turnierplaner belegt 8081/8082)                  |
| Health-Check    | `http://127.0.0.1:8090/healthz`                                    |

Die Einrichtung ist einmalig. Der Turnierplaner läuft auf demselben Server: Docker, Nginx,
Certbot und der Deploy-Benutzer sind schon da.

## Reihenfolge

Erst den Server einrichten und die Secrets setzen (Schritte 1 bis 5, Absicherung in Schritt 7), dann den ersten Deploy von
Hand starten (Schritt 6). Erst danach `develop` nach `main` bringen. Fehlen Secrets oder der
Server-Checkout, wird der Deploy-Lauf rot.

## 1. DNS bei Host Europe

Im Host-Europe-KIS: **Produktverwaltung → Domain → mircosteinau.de → DNS-Einstellungen**.

| Typ  | Name  | Wert                  |
| ---- | ----- | --------------------- |
| A    | `@`   | `185.163.116.157`     |
| AAAA | `@`   | `2a03:4000:3b:f50::1` |
| A    | `www` | `185.163.116.157`     |
| AAAA | `www` | `2a03:4000:3b:f50::1` |

Andere A/AAAA-Einträge für `@` und `www` (z. B. Parkseite) löschen. MX-Einträge nicht anfassen.
Weiter erst, wenn beide Namen antworten:

```bash
dig +short mircosteinau.de
dig +short www.mircosteinau.de
```

## 2. Server-Grundausstattung (nur auf einem neuen Server)

```bash
sudo apt update
sudo apt install -y git nginx certbot python3-certbot-nginx curl
# Docker Engine + Compose-Plugin: https://docs.docker.com/engine/install/debian/
sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable
```

Port 8090 bleibt an `127.0.0.1` gebunden und wird nicht freigegeben.

## 3. Checkout und erster Start

`DEPLOY_USER` ist der Benutzer, der beim Turnierplaner als `VPS_USER` eingetragen ist. Er ist in
der Gruppe `docker`. Das Repo ist öffentlich: der Server klont per HTTPS, ein Deploy-Key ist
nicht nötig.

```bash
sudo install -d -o DEPLOY_USER -g DEPLOY_USER /opt/mircosteinau
sudo -u DEPLOY_USER git clone --branch main https://github.com/Fossel/mircosteinau.git /opt/mircosteinau
cd /opt/mircosteinau && sudo -u DEPLOY_USER docker compose up -d --build
curl --fail http://127.0.0.1:8090/healthz   # → ok
```

## 4. Host-Nginx und HTTPS

Erst wenn das DNS für beide Namen auf den Server zeigt. Zuerst das Zertifikat holen, dann die
Konfiguration aktivieren (sie verweist auf die Zertifikatsdateien, ohne sie scheitert `nginx -t`):

```bash
sudo certbot certonly --nginx -d mircosteinau.de -d www.mircosteinau.de

sudo install -m 644 /opt/mircosteinau/docker/server/mircosteinau.de.conf /etc/nginx/sites-available/mircosteinau.de
sudo ln -s /etc/nginx/sites-available/mircosteinau.de /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Certbot erneuert das Zertifikat automatisch über seinen System-Timer
(`sudo certbot renew --dry-run` zum Testen).

Prüfen:

```bash
curl -sI https://www.mircosteinau.de | head -1                 # HTTP/2 200
curl -sI https://mircosteinau.de/impressum | grep -i ^location # https://www.mircosteinau.de/impressum
curl -sI http://mircosteinau.de | grep -i ^location            # https://www.mircosteinau.de/
```

### Nginx-Vorlage geändert?

Der Deploy-Workflow baut nur den Container neu. Ändert sich `docker/server/mircosteinau.de.conf`,
muss sie nach dem Deploy einmal von Hand übernommen werden:

```bash
sudo install -m 644 /opt/mircosteinau/docker/server/mircosteinau.de.conf /etc/nginx/sites-available/mircosteinau.de
sudo nginx -t && sudo systemctl reload nginx
```

## 5. GitHub-Secrets für das automatische Deployment

Unter **Fossel/mircosteinau → Settings → Secrets and variables → Actions → New repository
secret** (als Repository-Secret, nicht als Environment-Secret):

| Secret        | Inhalt                                                                              |
| ------------- | ----------------------------------------------------------------------------------- |
| `VPS_HOST`    | `185.163.116.157` (ohne `https://`, ohne Port)                                      |
| `VPS_USER`    | Deploy-Benutzer                                                                     |
| `VPS_SSH_KEY` | privater SSH-Schlüssel, dessen Public Key in `~VPS_USER/.ssh/authorized_keys` liegt |

Beim Turnierplaner (`Fossel/tunier-planer`) sind dieselben drei Werte hinterlegt und können 1:1
übernommen werden. Secrets lassen sich nicht auslesen, also aus der eigenen Ablage kopieren.
Per Kommandozeile:

```bash
gh secret set VPS_HOST -R Fossel/mircosteinau --body 185.163.116.157
gh secret set VPS_USER -R Fossel/mircosteinau
gh secret set VPS_SSH_KEY -R Fossel/mircosteinau < ~/.ssh/PFAD_ZUM_DEPLOY_KEY
```

## 6. Erster Deploy

**Actions → Deploy → Run workflow** (Branch `main`) starten. Grün heißt: Prüfungen bestanden,
Server aktualisiert, Health-Check ok. Danach geht jeder Push auf `main` automatisch live.

## 7. Server absichern

SSH nur per Schlüssel, kein Root-Login. Vorher prüfen, dass die Anmeldung per Schlüssel klappt,
und die offene Sitzung erst nach dem Test schließen:

```bash
printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\nPermitRootLogin no\n' | sudo tee /etc/ssh/sshd_config.d/00-haertung.conf
sudo sshd -t && sudo systemctl reload ssh
```

fail2ban sperrt IPs mit wiederholten Fehlversuchen:

```bash
sudo apt install -y fail2ban python3-systemd
sudo tee /etc/fail2ban/jail.local > /dev/null <<'EOF2'
[DEFAULT]
maxretry = 5
findtime = 10m
bantime = 1h
bantime.increment = true
bantime.maxtime = 1w
ignoreip = 127.0.0.1/8 ::1
backend = systemd
banaction = nftables-multiport
banaction_allports = nftables-allports

[sshd]
enabled = true
mode = normal
EOF2
sudo systemctl enable --now fail2ban && sudo systemctl restart fail2ban
sudo fail2ban-client status sshd
```

**Wichtig: `mode = normal`, nicht `aggressive`.** `aggressive` zählt auch kurz abgebrochene
Verbindungen. Das sperrte einmal den GitHub-Runner (wechselnde Azure-IPs) mitten im Deploy.
Der Workflow holt deshalb nur einen Server-Schlüssel (`ssh-keyscan -t ed25519`), bricht tote
Verbindungen nach etwa einer Minute ab und versucht es einmal erneut.

Eine gesperrte IP freigeben (z. B. die eigene, oder die des Runners aus dem Deploy-Log):

```bash
sudo fail2ban-client set sshd unbanip IP_ADRESSE
```

## Betrieb

```bash
cd /opt/mircosteinau
docker compose ps
docker compose logs --tail=100
sudo nginx -t && sudo systemctl status nginx
```

Die Container-Logs sind auf 3 × 10 MB begrenzt. Der Host-Nginx protokolliert Zugriffe; dessen
Logrotation muss sie nach spätestens 14 Tagen löschen (Debian-Standard, prüfen mit
`cat /etc/logrotate.d/nginx`), so steht es in der Datenschutzerklärung.
