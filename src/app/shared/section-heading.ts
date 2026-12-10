import { Component, input, InputSignal } from '@angular/core';

/** Abschnittsüberschrift (h2) mit kleinem, rein dekorativem Vorspann. */
@Component({
  selector: 'ms-section-heading',
  template: `
    <p class="font-mono text-sm font-semibold text-accent" aria-hidden="true">{{ kicker() }}</p>
    <h2 [id]="headingId()" class="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
      {{ title() }}
    </h2>
  `,
})
export class SectionHeading {
  readonly kicker: InputSignal<string> = input.required<string>();
  readonly title: InputSignal<string> = input.required<string>();
  readonly headingId: InputSignal<string> = input.required<string>();
}
