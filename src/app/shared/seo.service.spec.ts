import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '@content/content';
import { SeoService, SITE_URL } from '@shared/seo.service';

describe('SeoService', () => {
  let service: SeoService;

  beforeEach(() => {
    document.head.querySelectorAll('link[rel="canonical"]').forEach((el: Element) => el.remove());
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
});
