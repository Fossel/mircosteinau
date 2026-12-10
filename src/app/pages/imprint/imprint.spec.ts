import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { profile } from '@content/content';
import { Imprint } from '@pages/imprint/imprint';
import { SeoService } from '@shared/seo.service';

describe('Imprint', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<Imprint> = TestBed.createComponent(Imprint);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('hat genau eine h1: „Impressum“', () => {
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('Impressum');
  });

  it('setzt Titel und Beschreibung für /impressum', () => {
    expect(setMeta).toHaveBeenCalledOnce();
    expect(setMeta).toHaveBeenCalledWith(expect.objectContaining({ path: '/impressum' }));
  });

  it('nennt Namen und Anschrift', () => {
    expect(el.textContent).toContain(profile.name);
    expect(el.textContent).toContain('Hude');
  });

  it('verlinkt die formale Kontaktadresse kontakt@mircosteinau.de', () => {
    const link: HTMLAnchorElement | null = el.querySelector('a[href^="mailto:"]');
    expect(link?.getAttribute('href')).toBe('mailto:kontakt@mircosteinau.de');
    expect(link?.textContent?.trim()).toBe('kontakt@mircosteinau.de (öffnet dein E-Mail-Programm)');
  });

  it('schreibt Abkürzungen der Gesetze aus', () => {
    expect(el.querySelector('abbr[title]')).not.toBeNull();
  });
});
