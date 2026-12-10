import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  label: string;
  /** Ohne Pfad = aktuelle Seite. */
  path?: string;
}

/** Brotkrumen-Navigation: zeigt, wo man sich befindet (WCAG 2.4.8). */
@Component({
  selector: 'ms-breadcrumb',
  imports: [RouterLink],
  template: `
    <nav aria-label="Brotkrumen-Navigation">
      <ol class="flex flex-wrap items-center gap-x-2 text-muted">
        @for (crumb of crumbs(); track crumb.label; let last = $last) {
          <li class="flex items-center gap-2">
            @if (crumb.path && !last) {
              <a
                [routerLink]="crumb.path"
                class="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
                >{{ crumb.label }}</a
              >
              <span aria-hidden="true">/</span>
            } @else {
              <span aria-current="page">{{ crumb.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Breadcrumb {
  readonly crumbs: InputSignal<Crumb[]> = input.required<Crumb[]>();
}
