import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '@content/types';
import { AbbrPipe } from '@shared/abbr';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { StatusBadge } from '@shared/status-badge';
import { TechList } from '@shared/tech-list';
import { DECO_VARS, Tone } from '@shared/tones';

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
      class="focus-card relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface p-6 pt-8 shadow-md ring-1 ring-line hover:shadow-xl motion-safe:transition-shadow"
    >
      <span
        class="absolute inset-x-0 top-0 h-2"
        [style.background]="stripe()"
        aria-hidden="true"
      ></span>
      <div class="flex items-start justify-between gap-3">
        <h3 class="text-xl font-bold text-ink">
          <a
            [routerLink]="['/projekte', p.slug]"
            class="underline decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:text-accent hover:decoration-4"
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
          <ms-tech-list [items]="p.tech" [tone]="tone()" />
        </div>
      }
    </article>
  `,
})
export class ProjectCard {
  readonly project: InputSignal<Project> = input.required<Project>();
  readonly tone: InputSignal<Tone> = input<Tone>('violet');
  protected readonly stripe: Signal<string> = computed(
    () => `linear-gradient(90deg, ${DECO_VARS[this.tone()]}, var(--deco-2))`,
  );
}
