import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { featuredProjects, profile, sortedPosts } from '../../../content/content';
import { BlogPost, Profile, Project } from '../../../content/types';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { PostList } from '../../shared/post-list';
import { ProjectCard } from '../../shared/project-card';
import { SectionHeading } from '../../shared/section-heading';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'ms-home',
  imports: [RouterLink, ProjectCard, PostList, SectionHeading, IsPlaceholderPipe],
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile: Profile = profile;
  protected readonly projects: Project[] = featuredProjects();
  protected readonly posts: BlogPost[] = sortedPosts().slice(0, 3);

  constructor() {
    inject(SeoService).set({ title: '', description: profile.tagline, path: '/' });
  }
}
