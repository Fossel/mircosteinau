import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '../../content/content';

export const SITE_URL: string = 'https://mircosteinau.de';

export interface PageMeta {
  /** Seitentitel ohne Namenszusatz; leer = Startseite. */
  title: string;
  description: string;
  /** Pfad der Seite, z. B. "/projekte". */
  path: string;
  type?: 'website' | 'article';
}

/** Setzt Titel, Beschreibung, Canonical-Link und Open-Graph-Tags. Läuft auch beim Prerendering. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title: Title = inject(Title);
  private readonly meta: Meta = inject(Meta);
  private readonly document: Document = inject(DOCUMENT);

  set(page: PageMeta): void {
    const fullTitle: string = page.title
      ? `${page.title} · ${profile.name}`
      : `${profile.name} · ${profile.role}`;
    const url: string = `${SITE_URL}${page.path === '/' ? '' : page.path}`;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: page.type ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: profile.name });
    this.meta.updateTag({ property: 'og:locale', content: 'de_DE' });
    this.setCanonical(url);
  }

  private setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
