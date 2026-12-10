import { Component, inject } from '@angular/core';
import { profile } from '../../../content/content';
import { Profile } from '../../../content/types';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'ms-about',
  imports: [IsPlaceholderPipe],
  templateUrl: './about.html',
})
export class About {
  protected readonly profile: Profile = profile;

  constructor() {
    inject(SeoService).set({
      title: 'Über mich',
      description: `${profile.name}, ${profile.role} aus ${profile.location}. Werdegang, Skills und Kontakt.`,
      path: '/ueber-mich',
    });
  }
}
