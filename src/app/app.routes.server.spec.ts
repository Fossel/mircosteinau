import { RenderMode, ServerRoute } from '@angular/ssr';
import { serverRoutes } from '@app/app.routes.server';
import { allProjects } from '@content/content';
import { Project } from '@content/types';

describe('serverRoutes', () => {
  it('rendert alle Seiten statisch vor', () => {
    for (const route of serverRoutes) {
      expect(route.renderMode).toBe(RenderMode.Prerender);
    }
  });

  it('erzeugt für jedes Projekt eine eigene Seite', async () => {
    const detail: ServerRoute | undefined = serverRoutes.find(
      (route: ServerRoute) => route.path === 'projekte/:slug',
    );
    const getParams = (detail as { getPrerenderParams?: () => Promise<Record<string, string>[]> })
      .getPrerenderParams;
    expect(getParams).toBeTypeOf('function');
    expect(await getParams?.()).toEqual(allProjects().map((p: Project) => ({ slug: p.slug })));
  });
});
