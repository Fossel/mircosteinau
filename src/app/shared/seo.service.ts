import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '@content/content';
import { ExternalLink, SkillGroup } from '@content/types';

export const SITE_URL: string = 'https://www.mircosteinau.de';

/** Vorschaubild beim Teilen (1200 × 630), erzeugt von scripts/generate-icons.mjs. */
export const SHARE_IMAGE: { url: string; width: number; height: number; alt: string } = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: `${profile.name}, ${profile.role} – www.mircosteinau.de`,
};

export interface PageMeta {
  /** Seitentitel ohne Namenszusatz; leer = Startseite. */
  title: string;
  description: string;
  /** Pfad der Seite, z. B. "/projekte". */
  path: string;
  type?: 'website' | 'article';
  /** Seite nicht in Suchmaschinen aufnehmen (z. B. die 404-Seite). */
  noindex?: boolean;
}

type JsonLd = Record<string, unknown>;

const STRUCTURED_DATA_ID: string = 'structured-data';

/**
 * Strukturierte Daten (schema.org) für Suchmaschinen: wer Mirco ist und welche Seite das ist.
 * Nur Angaben aus src/content/profile.ts, keine privaten Daten (AGENTS.md, Regel 11).
 */
export function structuredData(): JsonLd {
  const employer: string = profile.career[0]?.place.split(',')[0].trim() ?? '';
  const person: JsonLd = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    image: `${SITE_URL}/mirco-steinau.webp`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.split(' bei ')[0],
      addressCountry: 'DE',
    },
    knowsAbout: profile.skills.flatMap((group: SkillGroup) => group.items),
    sameAs: profile.links
      .map((link: ExternalLink) => link.url)
      .filter((url: string) => url.startsWith('https://github.com/')),
  };
  if (employer) {
    person['worksFor'] = { '@type': 'Organization', name: employer };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        inLanguage: 'de-DE',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };
}

/**
 * Setzt Titel, Beschreibung, Canonical-Link, Open-Graph- und Twitter-Tags sowie strukturierte
 * Daten. Läuft auch beim Prerendering, die Tags stehen also fertig im HTML.
 */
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
    this.meta.updateTag({
      name: 'robots',
      content: page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: page.type ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: profile.name });
    this.meta.updateTag({ property: 'og:locale', content: 'de_DE' });
    this.meta.updateTag({ property: 'og:image', content: SHARE_IMAGE.url });
    this.meta.updateTag({ property: 'og:image:width', content: String(SHARE_IMAGE.width) });
    this.meta.updateTag({ property: 'og:image:height', content: String(SHARE_IMAGE.height) });
    this.meta.updateTag({ property: 'og:image:alt', content: SHARE_IMAGE.alt });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    if (page.noindex) {
      this.document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      this.setCanonical(url);
    }
    this.setStructuredData(structuredData());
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

  private setStructuredData(data: JsonLd): void {
    let script: HTMLScriptElement | null = this.document.getElementById(
      STRUCTURED_DATA_ID,
    ) as HTMLScriptElement | null;
    if (!script) {
      script = this.document.createElement('script');
      script.id = STRUCTURED_DATA_ID;
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    // "<" maskieren, damit kein Text das Skript-Element vorzeitig beenden kann.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }
}
