import { Component, input, InputSignal } from '@angular/core';
import { AbbrPipe } from './abbr';

/** Liste von Technologien als „Chips“; Abkürzungen werden ausgeschrieben (<abbr>). */
@Component({
  selector: 'ms-tech-list',
  imports: [AbbrPipe],
  template: `
    <ul class="flex flex-wrap gap-2" [attr.aria-label]="label()">
      @for (item of items(); track item) {
        <li
          class="rounded-full bg-chip px-3 py-1 font-mono text-sm text-on-chip"
          [innerHTML]="item | abbr"
        ></li>
      }
    </ul>
  `,
})
export class TechList {
  readonly items: InputSignal<string[]> = input.required<string[]>();
  readonly label: InputSignal<string> = input<string>('Technologien');
}
