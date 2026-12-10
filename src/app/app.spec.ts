import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from '@app/app';
import { routes } from '@app/app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  async function render(url: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('zeigt Navigation und Startseite', async () => {
    const el: HTMLElement = await render('/');
    expect(el.querySelector('nav')?.textContent).toContain('Projekte');
    expect(el.querySelector('h1')?.textContent).toContain('Mirco Steinau');
    expect(TestBed.inject(Title).getTitle()).toContain('Mirco Steinau');
  });

  it('zeigt ein Projekt mit Markdown-Text', async () => {
    const el: HTMLElement = await render('/projekte/turnieronline');
    expect(el.querySelector('h1')?.textContent).toContain('turnieronline.de');
    expect(el.querySelector('.prose h2')?.textContent).toContain('Was drinsteckt');
  });

  it('zeigt die 404-Seite für unbekannte Projekte und Adressen', async () => {
    expect((await render('/projekte/gibt-es-nicht')).textContent).toContain('404');
    expect((await render('/irgendwas')).textContent).toContain('404');
  });

  it('zeigt Werdegang und Ausbildung auf „Über mich“', async () => {
    const el: HTMLElement = await render('/ueber-mich');
    expect(el.querySelector('#career-title')?.textContent).toContain('Werdegang');
    expect(el.textContent).toContain('hmmh multimedia');
    expect(el.textContent).toContain('Ausbildung');
  });

  it('hat einen Umschalter für das dunkle Design', async () => {
    document.documentElement.classList.remove('dark');
    const el: HTMLElement = await render('/');
    const button: HTMLButtonElement | null = el.querySelector('button[aria-pressed]');
    expect(button?.textContent).toContain('Dunkles Design');
    expect(button?.getAttribute('aria-pressed')).toBe('false');
    button?.click();
    await TestBed.inject(Router).navigateByUrl('/');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('hat genau eine h1 pro Seite und überspringt keine Überschriftenebene', async () => {
    for (const url of ['/', '/projekte', '/projekte/turnieronline', '/ueber-mich', '/impressum']) {
      const el: HTMLElement = await render(url);
      expect(el.querySelectorAll('h1').length).toBe(1);
      const levels: number[] = [...el.querySelectorAll('h1,h2,h3,h4')].map((h: Element) =>
        Number(h.tagName[1]),
      );
      for (let i: number = 1; i < levels.length; i++) {
        expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
      }
    }
  });
});
