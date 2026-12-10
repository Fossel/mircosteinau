import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../content/types';
import { AbbrPipe } from './abbr';
import { IsPlaceholderPipe } from './placeholder.pipe';
import { StatusBadge } from './status-badge';
import { TechList } from './tech-list';

/**
 * Projektkarte. Der Titel ist der Link (eindeutiger Linktext, WCAG 2.4.9); die ganze Karte ist
 * per Pseudo-Element klickbar, ohne dass Screenreader den ganzen Karteninhalt als Link vorlesen.
 */
@Component({
  selector: 'ms-project-card',
  imports: [RouterLink, IsPlaceholderPipe, StatusBadge, TechList, AbbrPipe],
  template: `
    @let p = project();
    <article
      class="relative flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm hover:shadow-md motion-safe:transition-shadow"
    >
      <div class="flex items-start justify-between gap-3">
        <h3 class="text-xl font-bold text-ink">
          <a
            [routerLink]="['/projekte', p.slug]"
            class="underline decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:text-accent"
            [class.placeholder]="p.title | isPlaceholder"
            >{{ p.title }}</a
          >
        </h3>
        <ms-status-badge [status]="p.status" />
      </div>
      <p class="mt-3 flex-1 text-muted">
        <span [class.placeholder]="p.summary | isPlaceholder" [innerHTML]="p.summary | abbr"></span>
      </p>
      @if (p.tech.length) {
        <div class="relative mt-5">
          <ms-tech-list [items]="p.tech" />
        </div>
      }
    </article>
  `,
})
export class ProjectCard {
  readonly project: InputSignal<Project> = input.required<Project>();
}
