import { RenderMode, ServerRoute } from '@angular/ssr';
import { allProjects, sortedPosts } from '../content/content';
import { BlogPost, Project } from '../content/types';

/**
 * Jede Seite wird beim Build als fertiges HTML erzeugt (statisches Prerendering). Für Projekte
 * und Blogposts liefern die Inhaltsdateien die Liste der Adressen.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'projekte/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async (): Promise<Record<string, string>[]> =>
      allProjects().map((project: Project) => ({ slug: project.slug })),
  },
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async (): Promise<Record<string, string>[]> =>
      sortedPosts().map((post: BlogPost) => ({ slug: post.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
