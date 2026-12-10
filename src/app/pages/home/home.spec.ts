import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { featuredProjects, profile } from '@content/content';
import { Home } from '@pages/home/home';
import { SeoService } from '@shared/seo.service';

describe('Home', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<Home> = TestBed.createComponent(Home);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('hat genau eine h1: „Mirco Steinau“', () => {
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('Mirco Steinau');
  });

  it('setzt Titel und Beschreibung für /', () => {
    expect(setMeta).toHaveBeenCalledOnce();
    expect(setMeta).toHaveBeenCalledWith(expect.objectContaining({ path: '/' }));
  });

  it('bietet einen E-Mail-Link an hallo@mircosteinau.de', () => {
    const link: HTMLAnchorElement | null = el.querySelector('a[href^="mailto:"]');
    expect(link?.getAttribute('href')).toBe('mailto:hallo@mircosteinau.de');
    expect(link?.textContent).toContain('E-Mail an hallo@mircosteinau.de schreiben');
  });

  it('zeigt alle hervorgehobenen Projekte als Karten', () => {
    expect(el.querySelectorAll('ms-project-card').length).toBe(featuredProjects().length);
  });

  it('zeigt die aktuelle Stelle aus dem Werdegang', () => {
    expect(el.textContent).toContain(profile.career[0].place);
  });

  it('hat ein Foto mit Alternativtext', () => {
    expect(el.querySelector('img')?.getAttribute('alt')).toContain('Mirco Steinau');
  });

  it('versteckt dekorative Kreise vor Screenreadern', () => {
    const blobs: NodeListOf<Element> = el.querySelectorAll('.deco-blob');
    expect(blobs.length).toBeGreaterThan(0);
    blobs.forEach((blob: Element) => expect(blob.getAttribute('aria-hidden')).toBe('true'));
  });
});
