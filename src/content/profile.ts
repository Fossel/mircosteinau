import { Profile } from '@content/types';

/**
 * Alles über Mirco an einer Stelle. Texte hier ändern, die Seite übernimmt sie überall
 * (Startseite, Über mich, Meta-Tags). Platzhalter mit `placeholder('…')` markieren.
 * Quelle für Werdegang, Ausbildung und Kenntnisse: Mircos Lebenslauf (Stand Dezember 2026).
 * Bewusst nicht auf der Seite: Telefonnummer, Geburtsdatum, Familienstand.
 */
export const profile: Profile = {
  name: 'Mirco Steinau',
  role: 'Frontend-Entwickler',
  location: 'Hude bei Oldenburg',
  tagline:
    'Seit über 10 Jahren baue ich Webseiten, Portale und Webshops. Mein Schwerpunkt ist Angular – schnell, gut auffindbar und barrierefrei.',
  about: [
    'Ich bin Mirco und entwickle seit 2015 Frontends für das Web. Seit 2018 arbeite ich als Software Engineer Frontend bei der hmmh multimedia AG in Bremen. Dort setze ich Portale und Webshops für Kunden um und bin im Team Ansprechpartner für die Frontend-Umsetzung komplexer Projekte.',
    'Besonders wichtig sind mir Geschwindigkeit, Suchmaschinenoptimierung und Barrierefreiheit. Eine Seite soll für alle Menschen gut funktionieren: am Handy, mit Tastatur oder mit Screenreader.',
    'Privat baue ich eigene Projekte, zum Beispiel den Turnierplaner turnieronline.de. Die Idee kam mir bei einem Nikolausturnier: Die vorhandenen Turnierplaner haben mich nicht überzeugt, also habe ich selbst einen gebaut. An meinen Projekten probiere ich neue Technik aus und arbeite viel mit KI-Assistenten wie Claude Code.',
    'Abseits vom Bildschirm bin ich ehrenamtlich Jugendtrainer beim FC Hude, zurzeit in der G-Jugend. Und zu Hause kümmere ich mich gern um meine Aquarien.',
  ],
  email: 'hallo@mircosteinau.de',
  legalEmail: 'kontakt@mircosteinau.de',
  links: [
    { label: 'GitHub-Profil von Mirco Steinau', url: 'https://github.com/Fossel' },
    { label: 'turnieronline.de besuchen', url: 'https://www.turnieronline.de' },
  ],
  skills: [
    {
      name: 'Frontend',
      items: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Angular SSR', 'React', 'Next.js'],
    },
    {
      name: 'Styling und Layout',
      items: ['Tailwind', 'SCSS', 'Panda CSS', 'Responsive Design', 'Barrierefreiheit'],
    },
    {
      name: 'E-Commerce und Inhalte',
      items: ['SAP Spartacus', 'Storyblok', 'Strapi', 'SEO', 'Performance'],
    },
    {
      name: 'Backend und Betrieb',
      items: ['Node.js', 'NestJS', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    },
    {
      name: 'Werkzeuge und Zusammenarbeit',
      items: ['Git und Gitflow', 'Jira', 'Confluence', 'GitHub', 'GitLab', 'Bitbucket'],
    },
    {
      name: 'Arbeiten mit KI',
      items: ['Claude Code', 'Codex', 'MCP-Server', 'Eigene Skills für Claude'],
    },
  ],
  career: [
    {
      period: 'Seit September 2018',
      title: 'Software Engineer Frontend',
      place: 'hmmh multimedia AG, Bremen',
      highlights: [
        'Entwicklung kundenspezifischer Portale und Webshops',
        'Ansprechpartner im Team für die Frontend-Umsetzung komplexer Projekte',
        'Optimierung von Performance, Suchmaschinenoptimierung und Barrierefreiheit',
        'Integration von SAP Spartacus in E-Commerce-Projekte',
      ],
      tech: [
        'Angular',
        'TypeScript',
        'RxJS',
        'NgRx',
        'Angular SSR',
        'SAP Spartacus',
        'Storyblok',
        'Tailwind',
        'Panda CSS',
        'React',
        'Next.js',
        'Claude Code',
      ],
    },
    {
      period: 'Juni 2016 bis September 2018',
      title: 'Webentwickler',
      place: 'CEWE-PRINT GmbH, Oldenburg',
      highlights: [
        'Weiterentwicklung und Pflege des Frontends von cewe-print.de',
        'Umsetzung responsiver Designs',
        'Anbindung verschiedener Content-Management-Systeme (RedDot, WordPress)',
      ],
      tech: ['PHP', 'Twig', 'JavaScript', 'jQuery', 'SCSS', 'HTML5', 'CSS3', 'Grunt'],
    },
    {
      period: 'April 2015 bis Juni 2016',
      title: 'Werkstudent Webentwicklung',
      place: 'CEWE-PRINT GmbH, Oldenburg',
      highlights: [
        'Umsetzung kleinerer Projekte für cewe-print.de',
        'Unterstützung des Teams bei laufenden Entwicklungsaufgaben',
      ],
      tech: ['PHP', 'Twig', 'JavaScript', 'jQuery', 'HTML5', 'CSS3'],
    },
  ],
  education: [
    {
      period: '2016 bis 2020',
      title: 'Studium Online-Medieninformatik',
      place: 'Hochschule Emden/Leer',
      note: 'ohne Abschluss',
    },
    {
      period: '2011 bis 2016',
      title: 'Studium Wirtschaftsinformatik',
      place: 'Hochschule Emden/Leer',
      note: 'ohne Abschluss',
    },
    {
      period: '2010 bis 2011',
      title: 'Fachoberschule Informatik',
      place: 'Berufsbildende Schulen II Delmenhorst',
      note: 'Fachabitur Informatik',
    },
    {
      period: '2008 bis 2010',
      title: 'Ausbildung zum Kaufmännischen Assistenten für Wirtschaftsinformatik',
      place: 'Berufsbildende Schulen I Delmenhorst',
    },
    {
      period: '2007 bis 2008',
      title: 'Höhere Handelsschule',
      place: 'Berufsbildende Schulen I Delmenhorst',
      note: 'Sekundarabschluss I',
    },
    {
      period: '2004 bis 2007',
      title: 'Ausbildung zum Maler und Lackierer',
      place: 'Armin Steinau GmbH, Bookholzberg',
    },
  ],
  languages: ['Deutsch (Muttersprache)', 'Englisch (Grundkenntnisse)'],
};
