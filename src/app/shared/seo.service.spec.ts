import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '@content/content';
import { SeoService, SHARE_IMAGE, SITE_URL, structuredData } from '@shared/seo.service';

describe('SeoService', () => {
  let service: SeoService;

  beforeEach(() => {
    document.head
      .querySelectorAll('link[rel="canonical"], #structured-data')
      .forEach((el: Element) => el.remove());
    service = TestBed.inject(SeoService);
  });

  it('verwendet www.mircosteinau.de als Hauptadresse', () => {
    expect(SITE_URL).toBe('https://www.mircosteinau.de');
  });

  it('setzt Titel mit Namen, Beschreibung und Open-Graph-Tags', () => {
    service.set({ title: 'Projekte', description: 'Alle Projekte.', path: '/projekte' });
    const meta: Meta = TestBed.inject(Meta);
    expect(TestBed.inject(Title).getTitle()).toBe(`Projekte · ${profile.name}`);
    expect(meta.getTag('name="description"')?.content).toBe('Alle Projekte.');
    expect(meta.getTag('property="og:url"')?.content).toBe(`${SITE_URL}/projekte`);
    expect(meta.getTag('property="og:type"')?.content).toBe('website');
    expect(meta.getTag('property="og:locale"')?.content).toBe('de_DE');
  });

  it('nutzt auf der Startseite Name und Rolle und keinen Schrägstrich am Ende', () => {
    service.set({ title: '', description: 'Start.', path: '/' });
    expect(TestBed.inject(Title).getTitle()).toBe(`${profile.name} · ${profile.role}`);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      SITE_URL,
    );
  });

  it('legt den Canonical-Link nur einmal an und aktualisiert ihn danach', () => {
    service.set({ title: 'A', description: 'a', path: '/a' });
    service.set({ title: 'B', description: 'b', path: '/b', type: 'article' });
    const links: NodeListOf<Element> = document.head.querySelectorAll('link[rel="canonical"]');
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toBe(`${SITE_URL}/b`);
    expect(TestBed.inject(Meta).getTag('property="og:type"')?.content).toBe('article');
  });

  it('ruft Title und Meta über die Angular-Dienste auf', () => {
    const setTitle = vi.spyOn(TestBed.inject(Title), 'setTitle');
    const updateTag = vi.spyOn(TestBed.inject(Meta), 'updateTag');
    service.set({ title: 'X', description: 'x', path: '/x' });
    expect(setTitle).toHaveBeenCalledOnce();
    expect(updateTag).toHaveBeenCalledWith({ name: 'description', content: 'x' });
  });

  it('setzt Vorschaubild und große Twitter-Karte für das Teilen', () => {
    service.set({ title: 'X', description: 'x', path: '/x' });
    const meta: Meta = TestBed.inject(Meta);
    expect(meta.getTag('property="og:image"')?.content).toBe(`${SITE_URL}/og-image.png`);
    expect(meta.getTag('property="og:image:width"')?.content).toBe('1200');
    expect(meta.getTag('property="og:image:height"')?.content).toBe('630');
    expect(meta.getTag('property="og:image:alt"')?.content).toBe(SHARE_IMAGE.alt);
    expect(meta.getTag('name="twitter:card"')?.content).toBe('summary_large_image');
  });

  it('erlaubt Suchmaschinen normale Seiten aufzunehmen', () => {
    service.set({ title: 'X', description: 'x', path: '/x' });
    expect(TestBed.inject(Meta).getTag('name="robots"')?.content).toContain('index, follow');
  });

  it('setzt bei noindex das robots-Tag und entfernt den Canonical-Link', () => {
    service.set({ title: 'A', description: 'a', path: '/a' });
    service.set({ title: 'B', description: 'b', path: '/404', noindex: true });
    expect(TestBed.inject(Meta).getTag('name="robots"')?.content).toBe('noindex, follow');
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it('schreibt strukturierte Daten genau einmal als JSON-LD in den Kopf', () => {
    service.set({ title: 'A', description: 'a', path: '/a' });
    service.set({ title: 'B', description: 'b', path: '/b' });
    const scripts: NodeListOf<Element> = document.head.querySelectorAll(
      'script[type="application/ld+json"]',
    );
    expect(scripts.length).toBe(1);
    expect(JSON.parse(scripts[0].textContent ?? '')).toEqual(structuredData());
  });

  describe('structuredData', () => {
    const graph: Record<string, unknown>[] = structuredData()['@graph'] as Record<
      string,
      unknown
    >[];
    const person: Record<string, unknown> = graph[0];

    it('beschreibt Mirco als Person mit Name, Rolle, Arbeitgeber und E-Mail', () => {
      expect(person['@type']).toBe('Person');
      expect(person['name']).toBe(profile.name);
      expect(person['jobTitle']).toBe(profile.role);
      expect(person['worksFor']).toEqual({ '@type': 'Organization', name: 'hmmh multimedia AG' });
      expect(person['email']).toBe('mailto:hallo@mircosteinau.de');
      expect(person['sameAs']).toEqual(['https://github.com/Fossel']);
    });

    it('enthält keine privaten Daten wie Telefon oder Geburtsdatum', () => {
      expect(person).not.toHaveProperty('telephone');
      expect(person).not.toHaveProperty('birthDate');
      expect(person['address']).toEqual({
        '@type': 'PostalAddress',
        addressLocality: 'Hude',
        addressCountry: 'DE',
      });
    });

    it('beschreibt die Webseite und verweist auf Mirco als Herausgeber', () => {
      expect(graph[1]).toMatchObject({
        '@type': 'WebSite',
        url: SITE_URL,
        inLanguage: 'de-DE',
        publisher: { '@id': `${SITE_URL}/#person` },
      });
    });
  });
});
