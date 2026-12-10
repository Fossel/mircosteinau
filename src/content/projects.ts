import { placeholder } from './placeholder';
import { Project } from './types';

/**
 * Projekte, neueste zuerst. Neues Projekt: Objekt oben einfügen (Skill „projekt-hinzufuegen“).
 * Der `slug` bestimmt die Adresse /projekte/<slug> und muss eindeutig sein.
 */
export const projects: Project[] = [
  {
    slug: 'turnieronline',
    title: 'turnieronline.de',
    summary:
      'Turnierplaner für Fußball- und FIFA-Turniere: Spielplan, Live-Tabellen, K.-o.-Runde und Ergebnisse vom Handy aus.',
    body: `Mit **turnieronline.de** planen Vereine und Freundeskreise ihre Turniere online. Veranstalter
legen Mannschaften, Gruppen, Spielfelder und Zeiten an, die App erzeugt den Spielplan, und alle
Teilnehmer sehen Ergebnisse und Tabellen live auf dem Handy.

### Was drinsteckt

- **Spielplan-Algorithmus** mit mehreren Spielfeldern, Pausen und gemischten Gruppen
- **Live-Tabellen** und eine **K.-o.-Phase** inklusive Platzierungsspielen
- Druckbare **Feldpläne, Laufzettel und Schiedsrichterkarten**
- **Benutzerverwaltung** mit Rollen, Mailversand und Passwort-Reset
- **MCP-Server mit OAuth**: Turniere lassen sich direkt aus Claude oder ChatGPT heraus anlegen
- Pen-Test, Lighthouse-Optimierung und Barrierefreiheit als feste Bestandteile

### Betrieb

Production und Develop laufen getrennt in Docker auf einem eigenen V-Server. Ein Push auf
GitHub löst über GitHub Actions automatisch das Deployment aus.`,
    tech: ['Angular', 'NestJS', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker', 'MCP'],
    status: 'live',
    period: '2026',
    links: [{ label: 'Zur Seite', url: 'https://www.turnieronline.de' }],
    featured: true,
  },
  {
    slug: 'turnieronline-mcp',
    title: 'Turnier-Assistent per KI (MCP)',
    summary:
      'Ein MCP-Server, über den KI-Assistenten wie Claude Turniere anlegen, Spielpläne erzeugen und Ergebnisse eintragen.',
    body: `Statt sich durch Formulare zu klicken, schreibt man dem KI-Assistenten einfach:

> Leg ein Turnier für Sonntag, 10 Uhr, an: 2 Felder, 2 Gruppen, 10 Minuten Spielzeit.

Der Assistent ruft dafür nacheinander die Werkzeuge \`create_tournament\`, \`add_participants\`
und \`generate_schedule\` auf. Danach steht das Turnier ganz normal auf turnieronline.de.

### Technik

- MCP-Endpunkt direkt im NestJS-Backend, ohne zweiten Dienst
- Anmeldung per **OAuth 2.1** (Claude.ai, ChatGPT, Handy-Apps) oder persönlichem Token
- Der Assistent stellt immer nur eine Rückfrage auf einmal und legt erst nach Bestätigung an`,
    tech: ['Model Context Protocol', 'OAuth 2.1', 'NestJS', 'TypeScript'],
    status: 'live',
    period: '2026',
    links: [{ label: 'turnieronline.de', url: 'https://www.turnieronline.de' }],
    featured: true,
  },
  {
    slug: 'mircosteinau-de',
    title: 'mircosteinau.de',
    summary:
      'Diese Seite: Angular mit statischem Prerendering, Push-to-Deploy auf den eigenen Server und AI Skills zur Pflege.',
    body: `Meine persönliche Seite ist selbst ein kleines Projekt. Inhalte wie Projekte und Blogposts
liegen als TypeScript- und Markdown-Dateien im Repository. Neue Einträge lege ich meist gar nicht
von Hand an, sondern bitte Claude Code darum: Im Repository liegen dafür **AI Skills**, etwa
„Projekt hinzufügen“ oder „Blogpost schreiben“.

### Technik

- Angular mit **statischem Prerendering**: jede Seite ist fertiges HTML, gut für Suchmaschinen
- Tailwind CSS, keine externen Schriften oder Tracker
- **Push-to-Deploy**: GitHub Actions baut und startet den Docker-Container auf dem V-Server`,
    tech: ['Angular', 'Tailwind CSS', 'Docker', 'GitHub Actions', 'Claude Code'],
    status: 'live',
    period: '2026',
    links: [{ label: 'Quellcode auf GitHub', url: 'https://github.com/Fossel/mircosteinau' }],
    featured: false,
  },
  {
    slug: 'weiteres-projekt',
    title: placeholder('Weiteres Projekt, z. B. aquariumhelfer.de oder ein Projekt aus dem Job'),
    summary: placeholder('Ein Satz, worum es geht'),
    body: placeholder('Beschreibung, Rolle, Technik. Oder diesen Eintrag einfach löschen.'),
    tech: [],
    status: 'in-arbeit',
    period: placeholder('Jahr'),
    links: [],
    featured: false,
  },
];
