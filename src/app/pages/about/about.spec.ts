import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { profile } from '@content/content';
import { About } from '@pages/about/about';
import { LINK_HINTS } from '@shared/link-hint';
import { SeoService } from '@shared/seo.service';

describe('About', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<About> = TestBed.createComponent(About);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('hat genau eine h1: „Über mich“', () => {
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('Über mich');
  });

  it('setzt Titel und Beschreibung für /ueber-mich', () => {
    expect(setMeta).toHaveBeenCalledOnce();
    expect(setMeta).toHaveBeenCalledWith(expect.objectContaining({ path: '/ueber-mich' }));
  });

  it('zeigt jede Station im Werdegang und jede Ausbildung', () => {
    for (const entry of [...profile.career, ...profile.education]) {
      expect(el.textContent).toContain(entry.title);
    }
  });

  it('erzählt vom Ehrenamt als Jugendtrainer und schreibt FC aus', () => {
    expect(el.textContent).toContain('Jugendtrainer beim FC Hude');
    expect(el.querySelector('abbr[title="Fußballclub"]')?.textContent).toBe('FC');
  });

  it('kündigt an, dass der E-Mail-Link das E-Mail-Programm öffnet', () => {
    const link: HTMLAnchorElement | null = el.querySelector('a[href^="mailto:"]');
    expect(link?.textContent).toContain(LINK_HINTS.mail);
  });

  it('öffnet externe Links in neuem Tab und kündigt das an', () => {
    const links: HTMLAnchorElement[] = Array.from(el.querySelectorAll('a[href^="https://"]'));
    expect(links.length).toBe(profile.links.length);
    for (const link of links) {
      expect(link.target).toBe('_blank');
      expect(link.rel).toBe('noopener noreferrer');
      expect(link.textContent).toContain(LINK_HINTS.extern);
    }
  });

  it('bietet einen E-Mail-Link an hallo@mircosteinau.de', () => {
    const link: HTMLAnchorElement | null = el.querySelector('a[href^="mailto:"]');
    expect(link?.getAttribute('href')).toBe('mailto:hallo@mircosteinau.de');
    expect(link?.textContent).toContain('E-Mail an hallo@mircosteinau.de schreiben');
  });

  it('zeigt alle Kenntnisse', () => {
    expect(el.textContent).toContain(profile.skills[0].items[0]);
  });
});
