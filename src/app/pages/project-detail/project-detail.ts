import { Component, computed, effect, inject, input, InputSignal, Signal } from '@angular/core';
import { findProject } from '../../../content/content';
import { Project } from '../../../content/types';
import { AbbrPipe } from '../../shared/abbr';
import { Breadcrumb } from '../../shared/breadcrumb';
import { MarkdownPipe } from '../../shared/markdown.pipe';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';
import { StatusBadge } from '../../shared/status-badge';
import { TechList } from '../../shared/tech-list';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'ms-project-detail',
  imports: [MarkdownPipe, IsPlaceholderPipe, StatusBadge, NotFound, Breadcrumb, TechList, AbbrPipe],
  template: `
    @if (project(); as p) {
      <article>
        <ms-breadcrumb
          [crumbs]="[
            { label: 'Start', path: '/' },
            { label: 'Projekte', path: '/projekte' },
            { label: p.title },
          ]"
        />
        <header class="mt-6">
          <div class="flex flex-wrap items-center gap-3">
            <ms-status-badge [status]="p.status" />
            <span class="text-muted" [class.placeholder]="p.period | isPlaceholder">{{
              p.period
            }}</span>
          </div>
          <h1
            class="mt-3 text-4xl font-extrabold tracking-tight text-ink"
            [class.placeholder]="p.title | isPlaceholder"
          >
            {{ p.title }}
          </h1>
          <p class="mt-4 max-w-2xl text-lg text-muted" [innerHTML]="p.summary | abbr"></p>
          @if (p.tech.length) {
            <div class="mt-6"><ms-tech-list [items]="p.tech" /></div>
          }
        </header>
        <div
          class="prose-site prose prose-lg mt-10 max-w-3xl prose-a:underline-offset-4"
          [innerHTML]="p.body | markdown"
        ></div>
        @if (p.links.length) {
          <ul class="mt-10 flex flex-wrap gap-3">
            @for (link of p.links; track link.url) {
              <li>
                <a
                  [href]="link.url"
                  class="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-semibold text-on-accent hover:underline"
                  >{{ link.label }}</a
                >
              </li>
            }
          </ul>
        }
      </article>
    } @else {
      <ms-not-found />
    }
  `,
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
