# CLAUDE.md

Claude Code liest diese Datei automatisch. Alle Regeln und der Ablauf stehen tool-neutral in
[`AGENTS.md`](./AGENTS.md) und gelten hier genauso:

@AGENTS.md

## Nur für Claude Code

- Skills liegen in `.agents/skills/`; `.claude/skills/` enthält nur Symlinks darauf. Neuer
  Skill: Ordner in `.agents/skills/` anlegen, dann den Symlink setzen:
  `ln -s ../../.agents/skills/NAME .claude/skills/NAME` (prüft `npm run check:repo`).
- Bei jeder neuen Aufgabe von Mirco zuerst den Skill `ticket-umsetzen` verwenden.
