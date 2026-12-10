import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogPost } from '../../content/types';
import { formatGermanDate } from './date';

@Component({
  selector: 'ms-post-list',
  imports: [RouterLink],
  template: `
    <ul class="divide-y divide-white/5">
      @for (post of posts(); track post.slug) {
        <li>
          <a [routerLink]="['/blog', post.slug]" class="group block py-5">
            <time [attr.datetime]="post.date" class="font-mono text-xs text-slate-500">{{
              format(post.date)
            }}</time>
            <h3 class="mt-1 text-lg font-semibold text-white group-hover:text-emerald-300">
              {{ post.title }}
            </h3>
            <p class="mt-1 text-sm leading-relaxed text-slate-400">{{ post.summary }}</p>
          </a>
        </li>
      } @empty {
        <li class="py-5 text-slate-400">Noch keine Beiträge.</li>
      }
    </ul>
  `,
})
export class PostList {
  readonly posts: InputSignal<BlogPost[]> = input.required<BlogPost[]>();
  protected readonly format: (isoDate: string) => string = formatGermanDate;
}
