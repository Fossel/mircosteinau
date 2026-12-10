// Prüft Regeln, die kein Linter abdeckt:
// 1. Jede Datei mit Logik in src/app hat eine eigene *.spec.ts daneben.
// 2. Jeder Skill in .agents/skills hat eine gültige SKILL.md und einen Symlink in .claude/skills.
// 3. Tickets in tickets/ heißen NN-kurzer-titel.md und haben eine eindeutige Nummer.
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync } from 'node:fs';
import { join } from 'node:path';

/** Reine Konfiguration ohne eigene Logik; wird über app.spec.ts mitgetestet. */
const NO_SPEC_NEEDED = new Set(['src/app/app.config.ts', 'src/app/app.config.server.ts', 'src/app/app.routes.ts']);

const problems = [];

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

// 1. Specs
for (const file of walk('src/app')) {
  if (!file.endsWith('.ts') || file.endsWith('.spec.ts') || NO_SPEC_NEEDED.has(file)) continue;
  const spec = file.replace(/\.ts$/, '.spec.ts');
  if (!existsSync(spec)) problems.push(`Test fehlt: ${spec} (für ${file})`);
}

// 2. Skills
const skillsDir = '.agents/skills';
for (const name of readdirSync(skillsDir)) {
  const skillFile = join(skillsDir, name, 'SKILL.md');
  if (!existsSync(skillFile)) {
    problems.push(`Skill ${name}: SKILL.md fehlt`);
    continue;
  }
  const front = /^---\n([\s\S]*?)\n---/.exec(readFileSync(skillFile, 'utf8'))?.[1] ?? '';
  if (!new RegExp(`^name: ${name}$`, 'm').test(front)) problems.push(`Skill ${name}: "name: ${name}" fehlt im Kopf`);
  if (!/^description: .{20,}/m.test(front)) problems.push(`Skill ${name}: "description:" fehlt im Kopf`);
  const link = join('.claude/skills', name);
  const target = `../../.agents/skills/${name}`;
  if (!existsSync(link) || !lstatSync(link).isSymbolicLink() || readlinkSync(link) !== target) {
    problems.push(`Skill ${name}: Symlink fehlt. Anlegen mit: ln -s ${target} ${link}`);
  }
}
for (const name of readdirSync('.claude/skills')) {
  if (!existsSync(join(skillsDir, name))) problems.push(`.claude/skills/${name} zeigt auf keinen Skill in ${skillsDir}`);
}

// 3. Tickets
const numbers = new Map();
for (const name of readdirSync('tickets')) {
  if (name === 'README.md' || name === '_vorlage.md') continue;
  const match = /^(\d{2,})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.exec(name);
  if (!match) {
    problems.push(`Ticket ${name}: Name muss NN-kurzer-titel.md sein (Kleinbuchstaben, Bindestriche)`);
    continue;
  }
  if (numbers.has(match[1])) problems.push(`Ticket-Nummer ${match[1]} doppelt: ${numbers.get(match[1])}, ${name}`);
  numbers.set(match[1], name);
}

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log('Repo-Check: Specs, Skills und Tickets in Ordnung.');
