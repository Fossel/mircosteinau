import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { findProject } from '@content/content';
import { Project } from '@content/types';
import { ProjectDetail } from '@pages/project-detail/project-detail';
import { SeoService } from '@shared/seo.service';

describe('ProjectDetail', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;

  function render(slug: string): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<ProjectDetail> = TestBed.createComponent(ProjectDetail);
    fixture.componentRef.setInput('slug', slug);
    fixture.detectChanges();
    TestBed.tick();
    return fixture.nativeElement as HTMLElement;
  }

  afterEach(() => vi.restoreAllMocks());

  it('zeigt Titel, Brotkrumen und den Markdown-Text des Projekts', () => {
    const project: Project = findProject('turnieronline') as Project;
    const el: HTMLElement = render('turnieronline');
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain(project.title);
    expect(el.querySelector('nav[aria-label="Brotkrumen-Navigation"]')).not.toBeNull();
    expect(el.querySelector('.prose h2')).not.toBeNull();
  });

  it('setzt die Meta-Daten des Projekts', () => {
    const project: Project = findProject('turnieronline') as Project;
    render('turnieronline');
    expect(setMeta).toHaveBeenCalledWith({
      title: project.title,
      description: project.summary,
      path: '/projekte/turnieronline',
    });
  });

  it('zeigt bei unbekanntem Projekt die 404-Seite ohne Aufnahme in Suchmaschinen', () => {
    const el: HTMLElement = render('gibt-es-nicht');
    expect(el.textContent).toContain('404');
    expect(setMeta).toHaveBeenCalledOnce();
    expect(setMeta).toHaveBeenCalledWith(expect.objectContaining({ noindex: true }));
  });
});
