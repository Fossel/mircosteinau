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
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  readonly crumbs: InputSignal<Crumb[]> = input.required<Crumb[]>();
}
