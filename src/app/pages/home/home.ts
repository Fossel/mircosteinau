import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { featuredProjects, profile } from '@content/content';
import { Profile, Project } from '@content/types';
import { AbbrPipe } from '@shared/abbr';
import { LinkHint } from '@shared/link-hint';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { ProjectCard } from '@shared/project-card';
import { SectionHeading } from '@shared/section-heading';
import { SeoService } from '@shared/seo.service';
import { TechList } from '@shared/tech-list';
import { CHIP_CLASSES, DECO_VARS, Tone, toneAt } from '@shared/tones';

interface Fact {
  text: string;
}

@Component({
  selector: 'ms-home',
  imports: [
    RouterLink,
    ProjectCard,
    SectionHeading,
    IsPlaceholderPipe,
    TechList,
    AbbrPipe,
    LinkHint,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile: Profile = profile;
  protected readonly projects: Project[] = featuredProjects();
  protected readonly currentJob: Profile['career'][number] = profile.career[0];
  /** Kurzfakten aus dem Lebenslauf. */
  protected readonly facts: Fact[] = [
    { text: 'Webentwicklung seit 2015' },
    { text: 'Angular bis Version 22' },
    { text: 'Barrierefreiheit' },
  ];
  protected readonly toneAt: (index: number) => Tone = toneAt;

  protected chip(index: number): string {
    return CHIP_CLASSES[toneAt(index + 1)];
  }

  protected deco(index: number): string {
    return DECO_VARS[toneAt(index)];
  }

  constructor() {
    inject(SeoService).set({ title: '', description: profile.tagline, path: '/' });
  }
}
