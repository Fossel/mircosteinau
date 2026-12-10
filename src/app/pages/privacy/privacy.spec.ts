import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Privacy } from '@pages/privacy/privacy';
import { SeoService } from '@shared/seo.service';

describe('Privacy', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<Privacy> = TestBed.createComponent(Privacy);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('hat genau eine h1: „Datenschutzerklärung“', () => {
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('Datenschutzerklärung');
  });

  it('setzt Titel und Beschreibung für /datenschutz', () => {
    expect(setMeta).toHaveBeenCalledOnce();
    expect(setMeta).toHaveBeenCalledWith(expect.objectContaining({ path: '/datenschutz' }));
  });

  it('erklärt, dass die Design-Wahl nur im eigenen Browser gespeichert wird', () => {
    expect(el.textContent).toContain('Local Storage');
  });

  it('nennt beim Verantwortlichen die Adresse kontakt@mircosteinau.de', () => {
    const link: HTMLAnchorElement | null = el.querySelector('a[href^="mailto:"]');
    expect(link?.getAttribute('href')).toBe('mailto:kontakt@mircosteinau.de');
  });

  it('verspricht keine Cookies und kein Tracking', () => {
    expect(el.textContent).toContain('keine Cookies');
  });
});
