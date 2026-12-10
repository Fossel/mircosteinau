import { Component, inject } from '@angular/core';
import { allProjects } from '../../../content/content';
import { Project } from '../../../content/types';
import { ProjectCard } from '../../shared/project-card';
import { SeoService } from '../../shared/seo.service';
import { Tone, toneAt } from '../../shared/tones';

@Component({
  selector: 'ms-projects',
  imports: [ProjectCard],
  template: `
    <header class="bg-hero rounded-[2rem] px-6 py-10 sm:px-10">
      <h1 class="text-5xl font-black tracking-tight text-ink">Projekte</h1>
      <p class="mt-4 max-w-2xl text-lg text-muted">
        Was ich neben dem Job gebaut habe und woran ich gerade arbeite.
      </p>
    </header>
    <h2 class="sr-only">Alle Projekte</h2>
    <div class="mt-10 grid gap-5 md:grid-cols-2">
      @for (project of projects; track project.slug; let i = $index) {
        <ms-project-card [project]="project" [tone]="toneAt(i)" />
      }
    </div>
  `,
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
