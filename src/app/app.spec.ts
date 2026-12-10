import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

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
    expect(el.querySelector('.prose h3')?.textContent).toContain('Was drinsteckt');
  });

  it('zeigt einen Blogpost', async () => {
    const el: HTMLElement = await render('/blog/turniere-per-chat-anlegen');
    expect(el.querySelector('h1')?.textContent).toContain('Turniere per Chat');
    expect(el.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-01');
  });

  it('zeigt die 404-Seite für unbekannte Projekte und Adressen', async () => {
    expect((await render('/projekte/gibt-es-nicht')).textContent).toContain('404');
    expect((await render('/irgendwas')).textContent).toContain('404');
  });

  it('markiert offene Platzhalter sichtbar', async () => {
    const el: HTMLElement = await render('/ueber-mich');
    expect(el.querySelectorAll('.placeholder').length).toBeGreaterThan(0);
  });
});
