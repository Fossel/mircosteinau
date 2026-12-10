import { RenderMode, ServerRoute } from '@angular/ssr';
import { allProjects } from '../content/content';
import { Project } from '../content/types';

/**
 * Jede Seite wird beim Build als fertiges HTML erzeugt (statisches Prerendering). Für die
 * Projektseiten liefert src/content/projects.ts die Liste der Adressen.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'projekte/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async (): Promise<Record<string, string>[]> =>
      allProjects().map((project: Project) => ({ slug: project.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
