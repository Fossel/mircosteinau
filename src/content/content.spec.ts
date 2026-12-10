import { posts } from './blog/posts';
import { featuredProjects, findPost, findProject, sortedPosts } from './content';
import { isPlaceholder, placeholder } from './placeholder';
import { profile } from './profile';
import { projects } from './projects';
import { BlogPost, Project } from './types';

const SLUG: RegExp = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE: RegExp = /^\d{4}-\d{2}-\d{2}$/;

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

  describe('Blogposts', () => {
    it('haben eindeutige Slugs und gültige Daten', () => {
      const slugs: string[] = posts.map((p: BlogPost) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const post of posts) {
        expect(post.slug).toMatch(SLUG);
        expect(post.date).toMatch(ISO_DATE);
        expect(Number.isNaN(Date.parse(post.date))).toBe(false);
      }
    });

    it('binden den Markdown-Text der Datei ein', () => {
      for (const post of posts) expect(post.body.length).toBeGreaterThan(100);
    });

    it('werden neueste zuerst sortiert', () => {
      const dates: string[] = sortedPosts().map((p: BlogPost) => p.date);
      expect(dates).toEqual([...dates].sort().reverse());
    });

    it('lassen sich per Slug finden', () => {
      expect(findPost(posts[0].slug)).toBe(posts[0]);
      expect(findPost('gibt-es-nicht')).toBeUndefined();
    });
  });

  describe('Profil', () => {
    it('hat Name, Rolle und Skills', () => {
      expect(profile.name).toBe('Mirco Steinau');
      expect(profile.role).not.toBe('');
      expect(profile.skills.length).toBeGreaterThan(0);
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
