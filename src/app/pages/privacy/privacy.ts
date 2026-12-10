import { Component, inject } from '@angular/core';
import { profile } from '@content/content';
import { Profile } from '@content/types';
import { LinkHint } from '@shared/link-hint';
import { SeoService } from '@shared/seo.service';

@Component({
  selector: 'ms-privacy',
  imports: [LinkHint],
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly profile: Profile = profile;

  constructor() {
    inject(SeoService).set({
      title: 'Datenschutz',
      description: `Datenschutzerklärung von ${profile.name}.`,
      path: '/datenschutz',
    });
  }
}
