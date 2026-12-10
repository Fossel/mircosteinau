import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { allProjects } from '@content/content';
import { Project } from '@content/types';
import { Projects } from '@pages/projects/projects';
import { SeoService } from '@shared/seo.service';

describe('Projects', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<Projects> = TestBed.createComponent(Projects);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('hat genau eine h1: „Projekte“', () => {
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('Projekte');
  });

  it('setzt Titel und Beschreibung für /projekte', () => {
    expect(setMeta).toHaveBeenCalledOnce();
    expect(setMeta).toHaveBeenCalledWith(expect.objectContaining({ path: '/projekte' }));
  });

  it('zeigt jedes Projekt als Karte, in der Reihenfolge aus den Inhalten', () => {
    const titles: string[] = Array.from(el.querySelectorAll('ms-project-card h3')).map(
      (h: Element) => h.textContent?.trim() ?? '',
    );
    expect(titles).toEqual(allProjects().map((p: Project) => p.title));
  });
});
