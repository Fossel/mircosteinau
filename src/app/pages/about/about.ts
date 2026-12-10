import { Component, inject } from '@angular/core';
import { profile } from '../../../content/content';
import { Profile } from '../../../content/types';
import { AbbrPipe } from '../../shared/abbr';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';
import { TechList } from '../../shared/tech-list';

@Component({
  selector: 'ms-about',
  imports: [IsPlaceholderPipe, AbbrPipe, TechList],
  templateUrl: './about.html',
})
export class About {
  protected readonly profile: Profile = profile;

  constructor() {
    inject(SeoService).set({
      title: 'Über mich',
      description: `${profile.name}, ${profile.role} aus ${profile.location}: Werdegang, Ausbildung, Kenntnisse und Kontakt.`,
      path: '/ueber-mich',
    });
  }
}
