import { Component, inject } from '@angular/core';
import { allProjects } from '../../../content/content';
import { Project } from '../../../content/types';
import { ProjectCard } from '../../shared/project-card';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'ms-projects',
  imports: [ProjectCard],
  template: `
    <header>
      <h1 class="text-4xl font-extrabold tracking-tight text-ink">Projekte</h1>
      <p class="mt-4 max-w-2xl text-lg text-muted">
        Was ich neben dem Job gebaut habe und woran ich gerade arbeite.
      </p>
    </header>
    <h2 class="sr-only">Alle Projekte</h2>
    <div class="mt-10 grid gap-5 md:grid-cols-2">
      @for (project of projects; track project.slug) {
        <ms-project-card [project]="project" />
      }
    </div>
  `,
})
export class Projects {
  protected readonly projects: Project[] = allProjects();

  constructor() {
    inject(SeoService).set({
      title: 'Projekte',
      description:
        'Projekte von Mirco Steinau: turnieronline.de, aquariumhelfer.de und mehr – gebaut mit Angular.',
      path: '/projekte',
    });
  }
}
