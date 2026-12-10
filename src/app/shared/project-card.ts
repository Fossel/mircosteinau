import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../content/types';
import { IsPlaceholderPipe } from './placeholder.pipe';
import { StatusBadge } from './status-badge';

@Component({
  selector: 'ms-project-card',
  imports: [RouterLink, IsPlaceholderPipe, StatusBadge],
  template: `
    @let p = project();
    <a
      [routerLink]="['/projekte', p.slug]"
      class="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-white/[0.05]"
    >
      <div class="flex items-start justify-between gap-3">
        <h3
          class="text-lg font-semibold text-white group-hover:text-emerald-300"
          [class.placeholder]="p.title | isPlaceholder"
        >
          {{ p.title }}
        </h3>
        <ms-status-badge [status]="p.status" />
      </div>
      <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        <span [class.placeholder]="p.summary | isPlaceholder">{{ p.summary }}</span>
      </p>
      @if (p.tech.length) {
        <ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologien">
          @for (tech of p.tech; track tech) {
            <li class="rounded-full bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300">
              {{ tech }}
            </li>
          }
        </ul>
      }
    </a>
  `,
})
export class ProjectCard {
  readonly project: InputSignal<Project> = input.required<Project>();
}
