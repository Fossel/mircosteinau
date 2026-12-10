import { Component, inject } from '@angular/core';
import { profile } from '@content/content';
import { Profile } from '@content/types';
import { AbbrPipe } from '@shared/abbr';
import { LinkHint } from '@shared/link-hint';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { SeoService } from '@shared/seo.service';
import { TechList } from '@shared/tech-list';
import { Tone, toneAt } from '@shared/tones';

@Component({
  selector: 'ms-about',
  imports: [IsPlaceholderPipe, AbbrPipe, TechList, LinkHint],
  templateUrl: './about.html',
})
export class About {
  protected readonly profile: Profile = profile;
  protected readonly toneAt: (index: number) => Tone = toneAt;

  constructor() {
    inject(SeoService).set({
      title: 'Über mich',
      description: `${profile.name}, ${profile.role} aus ${profile.location}: Werdegang, Ausbildung, Kenntnisse und Kontakt.`,
      path: '/ueber-mich',
    });
  }
}
