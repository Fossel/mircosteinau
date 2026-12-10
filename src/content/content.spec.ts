import { featuredProjects, findProject } from '@content/content';
import { ABBREVIATION_PATTERN, glossary, NOT_ABBREVIATIONS } from '@content/glossary';
import { isPlaceholder, placeholder } from '@content/placeholder';
import { profile } from '@content/profile';
import { projects } from '@content/projects';
import { Project } from '@content/types';

const SLUG: RegExp = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Alle Texte aus den Inhaltsdateien, die auf der Seite erscheinen. */
function allTexts(): string[] {
  const fromProfile: string[] = [
    profile.role,
    profile.location,
    profile.tagline,
    ...profile.about,
    ...profile.links.map((l) => l.label),
    ...profile.skills.flatMap((g) => [g.name, ...g.items]),
    ...profile.career.flatMap((c) => [c.period, c.title, c.place, ...c.highlights, ...c.tech]),
    ...profile.education.flatMap((e) => [e.period, e.title, e.place, e.note ?? '']),
    ...profile.languages,
  ];
  const fromProjects: string[] = projects.flatMap((p: Project) => [
    p.title,
    p.summary,
    p.body,
    p.period,
    ...p.tech,
    ...p.links.map((l) => l.label),
  ]);
  return [...fromProfile, ...fromProjects].filter((text: string) => !isPlaceholder(text));
}

describe('Inhalte', () => {
  describe('Projekte', () => {
    it('haben eindeutige, URL-taugliche Slugs', () => {
      const slugs: string[] = projects.map((p: Project) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) expect(slug).toMatch(SLUG);
    });

    it('haben Titel, Kurzbeschreibung und Text', () => {
      for (const p of projects) {
        expect(p.title.trim()).not.toBe('');
        expect(p.summary.trim()).not.toBe('');
        expect(p.body.trim()).not.toBe('');
      }
    });

    it('beginnen Zwischenüberschriften im Text mit ## (Überschriften-Hierarchie)', () => {
      for (const p of projects) expect(p.body).not.toMatch(/^#(?!#)|^#{4,}/m);
    });

    it('verlinken nur auf https-Adressen', () => {
      for (const link of projects.flatMap((p: Project) => p.links)) {
        expect(link.url).toMatch(/^https:\/\//);
      }
    });

    it('zeigen mindestens ein Projekt auf der Startseite', () => {
      expect(featuredProjects().length).toBeGreaterThan(0);
    });

    it('lassen sich per Slug finden', () => {
      expect(findProject('turnieronline')?.title).toBe('turnieronline.de');
      expect(findProject('gibt-es-nicht')).toBeUndefined();
    });
  });

  describe('Profil', () => {
    it('hat Name, Rolle, Werdegang und Ausbildung', () => {
      expect(profile.name).toBe('Mirco Steinau');
      expect(profile.role).not.toBe('');
      expect(profile.career.length).toBeGreaterThan(0);
      expect(profile.education.length).toBeGreaterThan(0);
    });

    it('nennt keine privaten Kontaktdaten außer der Kontakt-E-Mail', () => {
      const text: string = JSON.stringify(profile);
      expect(text).not.toMatch(/\b0\d{3}[\s/-]?\d{5,}/); // Telefonnummer
      expect(text).not.toMatch(/geboren|Geburtsdatum|verheiratet/i);
    });

    it('hat eindeutige Linktexte (WCAG 2.4.9)', () => {
      const labels: string[] = profile.links.map((l) => l.label);
      expect(new Set(labels).size).toBe(labels.length);
    });
  });

  describe('Abkürzungen (WCAG 3.1.4)', () => {
    it('sind alle im Glossar erklärt', () => {
      const missing: Set<string> = new Set<string>();
      for (const text of allTexts()) {
        for (const match of text.matchAll(ABBREVIATION_PATTERN)) {
          if (!glossary[match[0]] && !NOT_ABBREVIATIONS.includes(match[0])) missing.add(match[0]);
        }
      }
      expect([...missing]).toEqual([]);
    });

    it('erkennt typische Abkürzungen', () => {
      const found: string[] = [
        ...'MCP, NgRx, RxJS, HTML5 und SEO – aber nicht TypeScript'.matchAll(ABBREVIATION_PATTERN),
      ].map((m) => m[0]);
      expect(found).toEqual(['MCP', 'NgRx', 'RxJS', 'HTML5', 'SEO']);
    });
  });

  describe('E-Mail-Adressen', () => {
    it('nutzt hallo@ für den persönlichen Kontakt und kontakt@ für Impressum und Datenschutz', () => {
      expect(profile.email).toBe('hallo@mircosteinau.de');
      expect(profile.legalEmail).toBe('kontakt@mircosteinau.de');
    });
  });

  describe('Platzhalter', () => {
    it('werden erkannt', () => {
      expect(isPlaceholder(placeholder('E-Mail'))).toBe(true);
      expect(placeholder('E-Mail')).toBe('[Platzhalter: E-Mail]');
      expect(isPlaceholder('Mirco')).toBe(false);
    });
  });
});
