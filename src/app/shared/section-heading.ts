import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { CHIP_CLASSES, Tone } from '@shared/tones';

/** Abschnittsüberschrift (h2) mit farbigem, rein dekorativem Vorspann. */
@Component({
  selector: 'ms-section-heading',
  templateUrl: './section-heading.html',
})
export class SectionHeading {
  readonly kicker: InputSignal<string> = input.required<string>();
  readonly title: InputSignal<string> = input.required<string>();
  readonly headingId: InputSignal<string> = input.required<string>();
  readonly tone: InputSignal<Tone> = input<Tone>('violet');
  protected readonly pillClass: Signal<string> = computed(() => CHIP_CLASSES[this.tone()]);
}
