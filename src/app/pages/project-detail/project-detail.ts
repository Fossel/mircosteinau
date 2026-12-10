import { Component, computed, effect, inject, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findProject } from '../../../content/content';
import { Project } from '../../../content/types';
import { MarkdownPipe } from '../../shared/markdown.pipe';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';
import { StatusBadge } from '../../shared/status-badge';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'ms-project-detail',
  imports: [RouterLink, MarkdownPipe, IsPlaceholderPipe, StatusBadge, NotFound],
  template: `
    @if (project(); as p) {
      <article>
        <a routerLink="/projekte" class="text-sm text-slate-400 hover:text-white"
          >← Alle Projekte</a
        >
        <header class="mt-6">
          <div class="flex flex-wrap items-center gap-3">
            <ms-status-badge [status]="p.status" />
            <span
              class="font-mono text-sm text-slate-500"
              [class.placeholder]="p.period | isPlaceholder"
              >{{ p.period }}</span
            >
          </div>
          <h1
            class="mt-3 text-4xl font-extrabold tracking-tight text-white"
            [class.placeholder]="p.title | isPlaceholder"
          >
            {{ p.title }}
          </h1>
          <p class="mt-4 max-w-2xl text-lg text-slate-400">
            <span [class.placeholder]="p.summary | isPlaceholder">{{ p.summary }}</span>
          </p>
          @if (p.tech.length) {
            <ul class="mt-6 flex flex-wrap gap-2" aria-label="Technologien">
              @for (tech of p.tech; track tech) {
                <li class="rounded-full bg-slate-800 px-3 py-1 font-mono text-xs text-slate-300">
                  {{ tech }}
                </li>
              }
            </ul>
          }
        </header>
        <div
          class="prose mt-10 max-w-none prose-invert prose-emerald prose-a:text-emerald-300"
          [innerHTML]="p.body | markdown"
        ></div>
        @if (p.links.length) {
          <ul class="mt-10 flex flex-wrap gap-3">
            @for (link of p.links; track link.url) {
              <li>
                <a
                  [href]="link.url"
                  class="inline-block rounded-lg border border-white/15 px-4 py-2 font-semibold text-white transition hover:border-emerald-400/60"
                  >{{ link.label }} ↗</a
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
