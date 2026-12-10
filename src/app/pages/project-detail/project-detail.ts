import { Component, computed, effect, inject, input, InputSignal, Signal } from '@angular/core';
import { findProject } from '@content/content';
import { Project } from '@content/types';
import { AbbrPipe } from '@shared/abbr';
import { Breadcrumb } from '@shared/breadcrumb';
import { LinkHint } from '@shared/link-hint';
import { MarkdownPipe } from '@shared/markdown.pipe';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { SeoService } from '@shared/seo.service';
import { StatusBadge } from '@shared/status-badge';
import { TechList } from '@shared/tech-list';
import { NotFound } from '@pages/not-found/not-found';

@Component({
  selector: 'ms-project-detail',
  imports: [
    MarkdownPipe,
    IsPlaceholderPipe,
    StatusBadge,
    NotFound,
    Breadcrumb,
    TechList,
    AbbrPipe,
    LinkHint,
  ],
  templateUrl: './project-detail.html',
})
export class ProjectDetail {
  readonly slug: InputSignal<string> = input.required<string>();
  protected readonly project: Signal<Project | undefined> = computed(() =>
    findProject(this.slug()),
  );

  constructor() {
    const seo: SeoService = inject(SeoService);
    effect(() => {
      const p: Project | undefined = this.project();
      if (p) {
        seo.set({ title: p.title, description: p.summary, path: `/projekte/${p.slug}` });
      }
    });
  }
}
