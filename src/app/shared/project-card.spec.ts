import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { placeholder } from '@content/placeholder';
import { Project } from '@content/types';
import { ProjectCard } from '@shared/project-card';

const PROJECT: Project = {
  slug: 'beispiel',
  title: 'Beispielprojekt',
  summary: 'Ein Projekt mit KI.',
  body: '## Text',
  tech: ['Angular', 'MCP'],
  status: 'live',
  period: '2026',
  links: [],
  featured: true,
};

describe('ProjectCard', () => {
  function render(project: Project, tone?: string): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture: ComponentFixture<ProjectCard> = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', project);
    if (tone) fixture.componentRef.setInput('tone', tone);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('verlinkt den Titel auf die Projektseite', () => {
    const link: HTMLAnchorElement | null = render(PROJECT).querySelector('h3 a');
    expect(link?.getAttribute('href')).toBe('/projekte/beispiel');
    expect(link?.textContent?.trim()).toBe('Beispielprojekt');
  });

  it('zeigt Status, Zusammenfassung mit Abkürzungen und Technologien', () => {
    const el: HTMLElement = render(PROJECT);
    expect(el.textContent).toContain('Online');
    expect(el.querySelector('abbr[title="Künstliche Intelligenz"]')).not.toBeNull();
    expect(el.querySelectorAll('ms-tech-list li').length).toBe(2);
  });

  it('lässt die Technologieliste weg, wenn es keine gibt', () => {
    expect(render({ ...PROJECT, tech: [] }).querySelector('ms-tech-list')).toBeNull();
  });

  it('hebt Platzhalter sichtbar hervor', () => {
    const el: HTMLElement = render({ ...PROJECT, title: placeholder('Titel') });
    expect(el.querySelector('h3 a')?.classList.contains('placeholder')).toBe(true);
  });

  it('färbt den Streifen im gewählten Ton', () => {
    const stripe: HTMLElement | null = render(PROJECT, 'sky').querySelector('[aria-hidden="true"]');
    expect(stripe?.style.background).toContain('var(--deco-3)');
  });
});
