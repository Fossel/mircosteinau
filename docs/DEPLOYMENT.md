# Deployment und Einrichtung

Ziel: `https://mircosteinau.de` läuft als Docker-Container auf dem netcup-V-Server. Jeder Push
auf `main` deployed automatisch, genau wie beim Turnierplaner.

| Was | Wert |
| --- | --- |
| Branch | `main` |
| Domain | `mircosteinau.de` (+ `www.` leitet um) |
| Server-Checkout | `/opt/mircosteinau` |
| lokaler Port | `127.0.0.1:8090` (Turnierplaner belegt 8081/8082) |
| Health-Check | `http://127.0.0.1:8090/healthz` |

Die Einrichtung ist einmalig. Läuft der Turnierplaner schon auf demselben Server, sind Docker,
Nginx und Certbot bereits da: dann Schritt 2 überspringen.

## 1. DNS bei Host Europe

Im Host-Europe-KIS: **Produktverwaltung → Domain → mircosteinau.de → DNS-Einstellungen
(Namensserver/DNS-Einträge bearbeiten)**.

| Typ | Name | Wert |
| --- | --- | --- |
| A | `@` (bzw. leer / `mircosteinau.de`) | IPv4 des netcup-Servers |
| A | `www` | IPv4 des netcup-Servers |
| AAAA | `@` | IPv6 des netcup-Servers (falls vorhanden) |
| AAAA | `www` | IPv6 des netcup-Servers (falls vorhanden) |

Vorhandene A/AAAA-Einträge (z. B. Host-Europe-Parkseite) für `@` und `www` löschen. MX-Einträge
für E-Mail nicht anfassen. Die IP steht im netcup-SCP unter dem Server. Prüfen (dauert meist
Minuten, maximal einige Stunden):

```bash
dig +short mircosteinau.de
dig +short www.mircosteinau.de
```

## 2. Server-Grundausstattung (nur falls noch nicht vorhanden)

```bash
sudo apt update
sudo apt install -y git nginx certbot python3-certbot-nginx curl
# Docker Engine + Compose-Plugin: https://docs.docker.com/engine/install/debian/
sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable
```

Port 8090 bleibt an `127.0.0.1` gebunden und wird nicht freigegeben.

## 3. Deploy-Benutzer und Checkout

Den Deploy-Benutzer vom Turnierplaner weiterverwenden (er ist dort `VPS_USER`) oder einen neuen
anlegen, der in der Gruppe `docker` ist.

Der Server muss das private Repo lesen dürfen. Dafür einen eigenen Schlüssel als Deploy-Key:

```bash
sudo -u DEPLOY_USER ssh-keygen -t ed25519 -f ~DEPLOY_USER/.ssh/mircosteinau_deploy -N ""
sudo cat ~DEPLOY_USER/.ssh/mircosteinau_deploy.pub
```

Den Public Key bei GitHub unter **Fossel/mircosteinau → Settings → Deploy keys → Add deploy
key** eintragen (Read-only). Weil GitHub denselben Deploy-Key nicht für zwei Repos erlaubt,
in `~DEPLOY_USER/.ssh/config` einen Alias anlegen:

```text
Host github-mircosteinau
  HostName github.com
  User git
  IdentityFile ~/.ssh/mircosteinau_deploy
  IdentitiesOnly yes
```

Dann klonen:

```bash
sudo install -d -o DEPLOY_USER -g DEPLOY_USER /opt/mircosteinau
sudo -u DEPLOY_USER git clone --branch main git@github-mircosteinau:Fossel/mircosteinau.git /opt/mircosteinau
cd /opt/mircosteinau && sudo -u DEPLOY_USER docker compose up -d --build
curl --fail http://127.0.0.1:8090/healthz   # → ok
```

## 4. Host-Nginx und HTTPS

Erst wenn das DNS auf den Server zeigt:

```bash
# Zertifikat holen (Certbot legt dafür kurz einen eigenen Port-80-Block an)
sudo certbot certonly --nginx -d mircosteinau.de -d www.mircosteinau.de

# Site-Konfiguration aus dem Repo übernehmen
sudo install -m 644 /opt/mircosteinau/docker/server/mircosteinau.de.conf /etc/nginx/sites-available/mircosteinau.de
sudo ln -s /etc/nginx/sites-available/mircosteinau.de /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Certbot erneuert das Zertifikat automatisch über seinen System-Timer
(`sudo certbot renew --dry-run` zum Testen).

Danach im Browser `https://mircosteinau.de` und `https://www.mircosteinau.de` öffnen (Letzteres
muss auf die Adresse ohne `www` umleiten).

## 5. GitHub-Secrets für das automatische Deployment

Unter **Fossel/mircosteinau → Settings → Secrets and variables → Actions → New repository
secret**:

| Secret | Inhalt |
| --- | --- |
| `VPS_HOST` | IP oder Hostname des Servers (ohne `https://`, ohne Port) |
| `VPS_USER` | Deploy-Benutzer |
| `VPS_SSH_KEY` | privater SSH-Schlüssel, dessen Public Key in `~VPS_USER/.ssh/authorized_keys` liegt |

Beim Turnierplaner sind dieselben drei Werte schon hinterlegt; sie können 1:1 übernommen werden
(Secrets lassen sich nicht auslesen, also aus der eigenen Ablage kopieren).

Solange die Secrets fehlen, überspringt der Workflow das Deployment mit einer Warnung statt rot
zu werden.

Test: Unter **Actions → Deploy → Run workflow** manuell starten, oder `develop` nach `main`
mergen.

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
