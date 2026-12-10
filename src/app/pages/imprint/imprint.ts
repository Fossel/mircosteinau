import { Component, inject } from '@angular/core';
import { profile } from '@content/content';
import { Profile } from '@content/types';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { LinkHint } from '@shared/link-hint';
import { SeoService } from '@shared/seo.service';

/** Anschrift für das Impressum (§ 5 DDG). Pflichtangabe, bitte vor dem Livegang eintragen. */
const ADDRESS: string[] = ['Vielstedter Straße 72', '27798 Hude', 'Deutschland'];

@Component({
  selector: 'ms-imprint',
  imports: [IsPlaceholderPipe, LinkHint],
  template: `
    <article class="max-w-3xl">
      <h1 class="text-4xl font-extrabold tracking-tight text-ink">Impressum</h1>
      <section class="mt-8 space-y-1 text-muted">
        <h2 class="mb-3 text-lg font-semibold text-ink">
          Angaben gemäß § 5 <abbr title="Digitale-Dienste-Gesetz">DDG</abbr>
        </h2>
        <p>{{ profile.name }}</p>
        @for (line of address; track $index) {
          <p>
            <span [class.placeholder]="line | isPlaceholder">{{ line }}</span>
          </p>
        }
      </section>
      <section class="mt-8 text-muted">
        <h2 class="mb-3 text-lg font-semibold text-ink">Kontakt</h2>
        <p>
          E-Mail:
          <a class="text-accent underline" [href]="'mailto:' + profile.legalEmail"
            >{{ profile.legalEmail }}<ms-link-hint kind="mail"
          /></a>
        </p>
      </section>
      <section class="mt-8 text-muted">
        <h2 class="mb-3 text-lg font-semibold text-ink">
          Verantwortlich für den Inhalt nach § 18 Absatz 2
          <abbr title="Medienstaatsvertrag">MStV</abbr>
        </h2>
        <p>{{ profile.name }}, Anschrift wie oben</p>
      </section>
    </article>
  `,
})
export class Imprint {
  protected readonly profile: Profile = profile;
  protected readonly address: string[] = ADDRESS;

  constructor() {
    inject(SeoService).set({
      title: 'Impressum',
      description: `Impressum von ${profile.name}.`,
      path: '/impressum',
    });
  }
}
