/** Ein Link nach außen (GitHub, LinkedIn, Mail …). */
export interface ExternalLink {
  /** Linktext. Muss ohne Umgebung verständlich sein (WCAG 2.4.9), z. B. „turnieronline.de besuchen“. */
  label: string;
  url: string;
}

/** Eine Station im beruflichen Werdegang. */
export interface CareerEntry {
  /** Anzeige-Zeitraum, z. B. "Seit 09/2018" oder "06/2016 – 09/2018". */
  period: string;
  title: string;
  place: string;
  /** Aufgaben und Schwerpunkte als Stichpunkte. */
  highlights: string[];
  tech: string[];
}

/** Eine Station der Ausbildung. */
export interface EducationEntry {
  period: string;
  title: string;
  place: string;
  /** Optionaler Zusatz, z. B. „Fachabitur Informatik“. */
  note?: string;
}

/** Eine Gruppe von Fähigkeiten, z. B. „Frontend“. */
export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  tagline: string;
  /** Absätze für „Über mich“. */
  about: string[];
  /** Persönliche Adresse für Startseite und „Über mich“. */
  email: string;
  /** Formale Adresse für Impressum und Datenschutz. */
  legalEmail: string;
  links: ExternalLink[];
  skills: SkillGroup[];
  career: CareerEntry[];
  education: EducationEntry[];
  languages: string[];
}

export type ProjectStatus = 'live' | 'in-arbeit' | 'archiviert';

export interface Project {
  /** URL-Teil: /projekte/<slug>. Nur Kleinbuchstaben, Ziffern und Bindestriche. */
  slug: string;
  title: string;
  /** Ein Satz für Karten und Meta-Description. */
  summary: string;
  /** Ausführliche Beschreibung als Markdown. */
  body: string;
  tech: string[];
  status: ProjectStatus;
  /** Jahr oder Zeitraum, z. B. "2026" oder "2024–2026". */
  period: string;
  links: ExternalLink[];
  /** Auf der Startseite hervorheben. */
  featured: boolean;
}
