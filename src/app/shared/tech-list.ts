import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { AbbrPipe } from '@shared/abbr';
import { CHIP_CLASSES, Tone } from '@shared/tones';

/** Liste von Technologien als „Chips“; Abkürzungen werden ausgeschrieben (<abbr>). */
@Component({
  selector: 'ms-tech-list',
  imports: [AbbrPipe],
  template: `
    <ul class="flex flex-wrap gap-2" [attr.aria-label]="label()">
      @for (item of items(); track item) {
        <li
          class="rounded-full px-3 py-1 text-sm font-semibold"
          [class]="chipClass()"
          [innerHTML]="item | abbr"
        ></li>
      }
    </ul>
  `,
})
export class TechList {
  readonly items: InputSignal<string[]> = input.required<string[]>();
  readonly label: InputSignal<string> = input<string>('Technologien');
  readonly tone: InputSignal<Tone> = input<Tone>('violet');
  protected readonly chipClass: Signal<string> = computed(() => CHIP_CLASSES[this.tone()]);
}
