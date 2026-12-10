import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { AbbrPipe } from '@shared/abbr';
import { CHIP_CLASSES, Tone } from '@shared/tones';

/** Liste von Technologien als „Chips“; Abkürzungen werden ausgeschrieben (<abbr>). */
@Component({
  selector: 'ms-tech-list',
  imports: [AbbrPipe],
  templateUrl: './tech-list.html',
})
export class TechList {
  readonly items: InputSignal<string[]> = input.required<string[]>();
  readonly label: InputSignal<string> = input<string>('Technologien');
  readonly tone: InputSignal<Tone> = input<Tone>('violet');
  protected readonly chipClass: Signal<string> = computed(() => CHIP_CLASSES[this.tone()]);
}
