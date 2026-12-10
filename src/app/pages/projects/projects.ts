import { Component, inject } from '@angular/core';
import { allProjects } from '@content/content';
import { Project } from '@content/types';
import { ProjectCard } from '@shared/project-card';
import { SeoService } from '@shared/seo.service';
import { Tone, toneAt } from '@shared/tones';

@Component({
  selector: 'ms-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects: Project[] = allProjects();
  protected readonly toneAt: (index: number) => Tone = toneAt;

  constructor() {
    inject(SeoService).set({
      title: 'Projekte',
      description:
        'Projekte von Mirco Steinau: turnieronline.de, ein KI-Assistent für Turniere und diese Webseite – gebaut mit Angular.',
      path: '/projekte',
    });
  }
}
