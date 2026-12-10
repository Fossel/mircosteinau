import { placeholder } from './placeholder';
import { Profile } from './types';

/**
 * Alles über Mirco an einer Stelle. Texte hier ändern, die Seite übernimmt sie überall
 * (Startseite, Über mich, Meta-Tags). Platzhalter mit `placeholder('…')` markieren.
 */
export const profile: Profile = {
  name: 'Mirco Steinau',
  role: 'Full-Stack-Entwickler',
  location: 'Hude (Oldenburg), Niedersachsen',
  tagline:
    'Ich baue Webanwendungen mit Angular und Node.js, von der ersten Idee bis zum eigenen Server, und lasse KI-Assistenten dabei kräftig mitarbeiten.',
  about: [
    'Ich bin Mirco, Entwickler aus Hude bei Oldenburg. Am liebsten baue ich Software, die echte Menschen am Wochenende in der Sporthalle oder am Küchentisch benutzen: schnell, verständlich und auch auf dem Handy gut bedienbar.',
    'Mein aktuelles Herzensprojekt ist turnieronline.de, ein Turnierplaner für Fußball- und FIFA-Turniere. Dort kümmere ich mich um alles: Angular-Frontend, NestJS-Backend, PostgreSQL, Docker-Deployment auf meinem eigenen V-Server, Sicherheit und Barrierefreiheit.',
    'Seit Kurzem beschäftige ich mich intensiv damit, wie KI-Assistenten wie Claude im Alltag mitentwickeln können: mit klaren Regeln im Repository, wiederverwendbaren Skills und einem MCP-Server, über den man Turniere direkt per Chat anlegen kann.',
    placeholder(
      'Beruflicher Hintergrund: aktueller Job/Arbeitgeber, Ausbildung oder Studium, wie lange du schon entwickelst',
    ),
  ],
  email: placeholder('Kontakt-E-Mail, z. B. hallo@mircosteinau.de'),
  links: [
    { label: 'GitHub', url: 'https://github.com/Fossel' },
    { label: 'turnieronline.de', url: 'https://www.turnieronline.de' },
    { label: placeholder('LinkedIn oder Xing'), url: '' },
  ],
  skills: [
    {
      name: 'Frontend',
      items: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS & Signals', 'Barrierefreiheit (a11y)'],
    },
    {
      name: 'Backend',
      items: ['Node.js', 'NestJS', 'REST-APIs', 'WebSockets (Socket.IO)', 'Prisma'],
    },
    {
      name: 'Daten & Betrieb',
      items: [
        'PostgreSQL',
        'Docker & Compose',
        'Nginx',
        "Let's Encrypt",
        'GitHub Actions',
        'Linux-V-Server',
      ],
    },
    {
      name: 'KI im Entwickleralltag',
      items: ['Claude Code', 'MCP-Server', 'OAuth für KI-Clients', 'AI Skills & Agenten-Regeln'],
    },
  ],
  career: [
    {
      period: '2026',
      title: 'Gründer & Entwickler von turnieronline.de',
      place: 'Eigenes Projekt',
      description:
        'Konzept, Entwicklung und Betrieb eines Online-Turnierplaners: Spielplan-Algorithmus, Live-Tabellen, K.-o.-Phase, Benutzerverwaltung, MCP-Zugang für KI-Assistenten.',
    },
    {
      period: placeholder('Zeitraum'),
      title: placeholder('Position'),
      place: placeholder('Arbeitgeber'),
      description: placeholder('Was du dort machst oder gemacht hast'),
    },
  ],
};
