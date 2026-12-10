import { Component, computed, effect, inject, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findPost, profile } from '../../../content/content';
import { BlogPost } from '../../../content/types';
import { formatGermanDate } from '../../shared/date';
import { MarkdownPipe } from '../../shared/markdown.pipe';
import { SeoService } from '../../shared/seo.service';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'ms-blog-post',
  imports: [RouterLink, MarkdownPipe, NotFound],
  template: `
    @if (post(); as p) {
      <article class="mx-auto max-w-3xl">
        <a routerLink="/blog" class="text-sm text-slate-400 hover:text-white">← Alle Beiträge</a>
        <header class="mt-6">
          <p class="font-mono text-sm text-slate-500">
            <time [attr.datetime]="p.date">{{ format(p.date) }}</time> · {{ author }}
          </p>
          <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {{ p.title }}
          </h1>
          <ul class="mt-4 flex flex-wrap gap-2" aria-label="Schlagwörter">
            @for (tag of p.tags; track tag) {
              <li class="rounded-full bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300">
                #{{ tag }}
              </li>
            }
          </ul>
        </header>
        <div
          class="prose mt-10 max-w-none prose-invert prose-emerald prose-a:text-emerald-300"
          [innerHTML]="p.body | markdown"
        ></div>
      </article>
    } @else {
      <ms-not-found />
    }
  `,
})
export class BlogPostPage {
  readonly slug: InputSignal<string> = input.required<string>();
  protected readonly post: Signal<BlogPost | undefined> = computed(() => findPost(this.slug()));
  protected readonly author: string = profile.name;
  protected readonly format: (isoDate: string) => string = formatGermanDate;

  constructor() {
    const seo: SeoService = inject(SeoService);
    effect(() => {
      const p: BlogPost | undefined = this.post();
      if (p) {
        seo.set({
          title: p.title,
          description: p.summary,
          path: `/blog/${p.slug}`,
          type: 'article',
        });
      }
    });
  }
}
