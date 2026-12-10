/** Ein Link nach außen (GitHub, LinkedIn, Mail …). */
export interface ExternalLink {
  label: string;
  url: string;
}

/** Eine Station im Werdegang. */
export interface CareerEntry {
  period: string;
  title: string;
  place: string;
  description: string;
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
  email: string;
  links: ExternalLink[];
  skills: SkillGroup[];
  career: CareerEntry[];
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

export interface BlogPost {
  /** URL-Teil: /blog/<slug>. */
  slug: string;
  title: string;
  /** ISO-Datum JJJJ-MM-TT. */
  date: string;
  summary: string;
  tags: string[];
  /** Inhalt als Markdown (aus der .md-Datei importiert). */
  body: string;
}
