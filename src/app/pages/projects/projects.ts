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
      <p class="font-mono text-sm text-emerald-400">// projekte</p>
      <h1 class="mt-1 text-4xl font-extrabold tracking-tight text-white">Projekte</h1>
      <p class="mt-4 max-w-2xl text-lg text-slate-400">
        Was ich gebaut habe und woran ich gerade arbeite.
      </p>
    </header>
    <div class="mt-10 grid gap-5 sm:grid-cols-2">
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
      description: 'Projekte von Mirco Steinau: Webanwendungen mit Angular, NestJS und KI.',
      path: '/projekte',
    });
  }
}
