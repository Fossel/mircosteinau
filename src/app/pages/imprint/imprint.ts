import { Component, inject } from '@angular/core';
import { profile } from '../../../content/content';
import { placeholder } from '../../../content/placeholder';
import { Profile } from '../../../content/types';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';

/** Anschrift für das Impressum (§ 5 DDG). Pflichtangabe, bitte vor dem Livegang eintragen. */
const ADDRESS: string[] = [
  placeholder('Straße und Hausnummer'),
  placeholder('PLZ und Ort'),
  'Deutschland',
];

@Component({
  selector: 'ms-imprint',
  imports: [IsPlaceholderPipe],
  template: `
    <article class="max-w-3xl">
      <h1 class="text-4xl font-extrabold tracking-tight text-white">Impressum</h1>
      <section class="mt-8 space-y-1 text-slate-300">
        <h2 class="mb-3 text-lg font-semibold text-white">Angaben gemäß § 5 DDG</h2>
        <p>{{ profile.name }}</p>
        @for (line of address; track $index) {
          <p>
            <span [class.placeholder]="line | isPlaceholder">{{ line }}</span>
          </p>
        }
      </section>
      <section class="mt-8 text-slate-300">
        <h2 class="mb-3 text-lg font-semibold text-white">Kontakt</h2>
        <p>
          E-Mail:
          <span [class.placeholder]="profile.email | isPlaceholder">{{ profile.email }}</span>
        </p>
      </section>
      <section class="mt-8 text-slate-300">
        <h2 class="mb-3 text-lg font-semibold text-white">
          Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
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
