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
  templateUrl: './imprint.html',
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
