import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'ms-section-heading',
  template: `
    <p class="font-mono text-sm text-emerald-400">{{ kicker() }}</p>
    <h2 class="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">{{ title() }}</h2>
  `,
})
export class SectionHeading {
  readonly kicker: InputSignal<string> = input.required<string>();
  readonly title: InputSignal<string> = input.required<string>();
}
