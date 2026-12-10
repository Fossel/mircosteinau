Diese Seite habe ich nicht Zeile für Zeile von Hand geschrieben. Ich habe Claude Code gesagt, was
ich will, und dann gemeinsam mit der KI nachgeschärft. Damit das auch in Zukunft so bequem bleibt,
steckt im Repository mehr als nur Code.

## Push-to-Deploy

Wie bei turnieronline.de gilt: Was auf `main` landet, ist ein paar Minuten später live.
Ein GitHub-Actions-Workflow meldet sich per SSH auf meinem V-Server an, holt den neuen Stand,
baut den Docker-Container und prüft, ob die Seite antwortet. Kein FTP, kein manuelles Kopieren.

## AI Skills

Im Ordner `.claude/skills` liegen kurze Anleitungen für Claude Code, zum Beispiel:

- **Projekt hinzufügen**: fragt nach den wichtigsten Infos und legt den Eintrag an
- **Blogpost schreiben**: erstellt die Markdown-Datei und trägt sie ins Verzeichnis ein
- **Deployen**: erklärt der KI, wie das Deployment läuft und wie man Fehler findet

Dazu kommt eine `CLAUDE.md` mit den Regeln, die für jede Änderung gelten: Typen in TypeScript,
eigene Branches, Tests und grüner Build vor jedem Pull Request.

## Warum das Ganze?

Weil ich meine Seite pflegen will, ohne mich jedes Mal neu einzulesen. Ein Satz im Chat reicht,
den Rest erledigen Skills, Tests und die Pipeline.
