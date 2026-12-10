import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Breadcrumb, Crumb } from '@shared/breadcrumb';

describe('Breadcrumb', () => {
  function render(crumbs: Crumb[]): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture: ComponentFixture<Breadcrumb> = TestBed.createComponent(Breadcrumb);
    fixture.componentRef.setInput('crumbs', crumbs);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('verlinkt alle Stufen außer der aktuellen Seite', () => {
    const el: HTMLElement = render([
      { label: 'Start', path: '/' },
      { label: 'Projekte', path: '/projekte' },
      { label: 'turnieronline.de' },
    ]);
    const links: NodeListOf<HTMLAnchorElement> = el.querySelectorAll('a');
    expect(Array.from(links).map((a: HTMLAnchorElement) => a.textContent?.trim())).toEqual([
      'Start',
      'Projekte',
    ]);
    expect(el.querySelector('[aria-current="page"]')?.textContent).toBe('turnieronline.de');
  });

  it('verlinkt die letzte Stufe nie, auch wenn sie einen Pfad hat', () => {
    const el: HTMLElement = render([
      { label: 'Start', path: '/' },
      { label: 'Projekte', path: '/projekte' },
    ]);
    expect(el.querySelectorAll('a').length).toBe(1);
    expect(el.querySelector('[aria-current="page"]')?.textContent).toBe('Projekte');
  });

  it('ist als Navigation beschriftet', () => {
    const nav: HTMLElement | null = render([{ label: 'Start' }]).querySelector('nav');
    expect(nav?.getAttribute('aria-label')).toBe('Brotkrumen-Navigation');
  });
});
