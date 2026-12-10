import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { featuredProjects, profile } from '../../../content/content';
import { Profile, Project } from '../../../content/types';
import { AbbrPipe } from '../../shared/abbr';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { ProjectCard } from '../../shared/project-card';
import { SectionHeading } from '../../shared/section-heading';
import { SeoService } from '../../shared/seo.service';
import { TechList } from '../../shared/tech-list';

@Component({
  selector: 'ms-home',
  imports: [RouterLink, ProjectCard, SectionHeading, IsPlaceholderPipe, TechList, AbbrPipe],
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile: Profile = profile;
  protected readonly projects: Project[] = featuredProjects();
  protected readonly currentJob: Profile['career'][number] = profile.career[0];

  constructor() {
    inject(SeoService).set({ title: '', description: profile.tagline, path: '/' });
  }
}
