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

## Was drinsteckt

- **Spielplan-Algorithmus** mit mehreren Spielfeldern, Pausen und gemischten Gruppen
- **Live-Tabellen** und eine **K.-o.-Phase** inklusive Platzierungsspielen
- Druckbare **Feldpläne, Laufzettel und Schiedsrichterkarten**
- **Benutzerverwaltung** mit Rollen, Mailversand und Passwort-Reset
- **Server für das Model Context Protocol (MCP)**: Turniere lassen sich direkt aus Claude oder
  ChatGPT heraus anlegen
- Pen-Test, Lighthouse-Optimierung und Barrierefreiheit als feste Bestandteile

## Betrieb

Production und Develop laufen getrennt in Docker auf einem eigenen V-Server. Ein Push auf
GitHub löst über GitHub Actions automatisch das Deployment aus.`,
    tech: ['Angular', 'NestJS', 'PostgreSQL', 'Prisma', 'Tailwind', 'Docker', 'MCP'],
    status: 'live',
    period: '2026',
    links: [{ label: 'turnieronline.de besuchen', url: 'https://www.turnieronline.de' }],
    featured: true,
  },
  {
    slug: 'turnieronline-mcp',
    title: 'Turnier-Assistent per KI',
    summary:
      'Ein Server für das Model Context Protocol (MCP), über den KI-Assistenten wie Claude Turniere anlegen, Spielpläne erzeugen und Ergebnisse eintragen.',
    body: `Statt sich durch Formulare zu klicken, schreibt man dem KI-Assistenten einfach:

> Leg ein Turnier für Sonntag, 10 Uhr, an: 2 Felder, 2 Gruppen, 10 Minuten Spielzeit.

Der Assistent ruft dafür nacheinander die Werkzeuge \`create_tournament\`, \`add_participants\`
und \`generate_schedule\` auf. Danach steht das Turnier ganz normal auf turnieronline.de.

## Technik

- MCP-Endpunkt direkt im NestJS-Backend, ohne zweiten Dienst
- Anmeldung per **OAuth 2.1** (Claude.ai, ChatGPT, Handy-Apps) oder persönlichem Token
- Der Assistent stellt immer nur eine Rückfrage auf einmal und legt erst nach Bestätigung an`,
    tech: ['MCP', 'OAuth 2.1', 'NestJS', 'TypeScript'],
    status: 'live',
    period: '2026',
    links: [
      { label: 'Turniere auf turnieronline.de anlegen', url: 'https://www.turnieronline.de' },
    ],
    featured: true,
  },
  {
    slug: 'aquariumhelfer',
    title: 'aquariumhelfer.de',
    summary:
      'Meine eigene Seite rund um Aquaristik – und gleichzeitig meine Spielwiese für moderne Frontend-Technik.',
    body: `Auf **aquariumhelfer.de** dreht sich alles um Aquarien. Für mich ist die Seite außerdem eine
Lern- und Testumgebung: Neue Ideen probiere ich hier aus, bevor ich sie im Job einsetze.

## Schwerpunkte

- Angular mit Server-Side Rendering, damit jede Seite schnell lädt
- Suchmaschinenoptimierung und Performance-Tuning
- Ausprobieren neuer Werkzeuge, Frameworks und Coding-Standards`,
    tech: ['Angular', 'Angular SSR', 'SEO', 'Performance'],
    status: 'live',
    period: placeholder('Seit wann gibt es die Seite?'),
    links: [{ label: 'aquariumhelfer.de besuchen', url: 'https://www.aquariumhelfer.de' }],
    featured: true,
  },
  {
    slug: 'mircosteinau-de',
    title: 'mircosteinau.de',
    summary:
      'Diese Seite: Angular mit statischem Prerendering, automatischem Deployment und Pflege per KI-Assistent.',
    body: `Meine persönliche Seite ist selbst ein kleines Projekt. Alle Inhalte liegen als
TypeScript-Dateien im Repository. Neue Einträge lege ich meist nicht von Hand an, sondern bitte
Claude Code darum. Dafür liegen im Repository eigene Anleitungen für den KI-Assistenten, zum
Beispiel „Projekt hinzufügen“ oder „Profil aktualisieren“.

## Technik

- Angular mit **statischem Prerendering**: jede Seite ist fertiges HTML
- Helles und dunkles Design, umschaltbar und angelehnt an die Systemeinstellung
- Barrierefrei nach WCAG 2.2, Stufe AAA: hohe Kontraste, volle Tastaturbedienung,
  sichtbarer Fokus, keine Animationen bei reduzierter Bewegung
- Keine Cookies, keine Tracker, keine externen Schriften
- Jeder Push auf GitHub geht über GitHub Actions automatisch live`,
    tech: ['Angular', 'Tailwind', 'Docker', 'GitHub Actions', 'Claude Code'],
    status: 'live',
    period: '2026',
    links: [
      {
        label: 'Quellcode von mircosteinau.de auf GitHub',
        url: 'https://github.com/Fossel/mircosteinau',
      },
    ],
    featured: false,
  },
];
