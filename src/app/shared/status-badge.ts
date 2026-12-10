import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { ProjectStatus } from '../../content/types';

const LABELS: Record<ProjectStatus, string> = {
  live: 'Online',
  'in-arbeit': 'In Arbeit',
  archiviert: 'Archiviert',
};

/** Alle Farbpaare ≥ 8.8:1 (hell) bzw. ≥ 10:1 (dunkel). */
const STYLES: Record<ProjectStatus, string> = {
  live: 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
  'in-arbeit': 'bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200',
  archiviert: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
};

@Component({
  selector: 'ms-status-badge',
  template: `<span
    class="inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-sm font-semibold"
    [class]="style()"
    ><span class="sr-only">Status: </span>{{ label() }}</span
  >`,
})
export class StatusBadge {
  readonly status: InputSignal<ProjectStatus> = input.required<ProjectStatus>();
  protected readonly label: Signal<string> = computed(() => LABELS[this.status()]);
  protected readonly style: Signal<string> = computed(() => STYLES[this.status()]);
}
