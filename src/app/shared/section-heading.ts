import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { CHIP_CLASSES, Tone } from '@shared/tones';

/** Abschnittsüberschrift (h2) mit farbigem, rein dekorativem Vorspann. */
@Component({
  selector: 'ms-section-heading',
  template: `
    <p
      class="inline-block rounded-full px-3 py-0.5 text-sm font-bold"
      [class]="pillClass()"
      aria-hidden="true"
    >
      {{ kicker() }}
    </p>
    <h2 [id]="headingId()" class="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
      {{ title() }}
    </h2>
  `,
})
export class SectionHeading {
  readonly kicker: InputSignal<string> = input.required<string>();
  readonly title: InputSignal<string> = input.required<string>();
  readonly headingId: InputSignal<string> = input.required<string>();
  readonly tone: InputSignal<Tone> = input<Tone>('violet');
  protected readonly pillClass: Signal<string> = computed(() => CHIP_CLASSES[this.tone()]);
}
