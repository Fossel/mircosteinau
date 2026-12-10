import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { ProjectStatus } from '../../content/types';

const LABELS: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-arbeit': 'In Arbeit',
  archiviert: 'Archiviert',
};

const STYLES: Record<ProjectStatus, string> = {
  live: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/30',
  'in-arbeit': 'bg-sky-400/10 text-sky-300 ring-sky-400/30',
  archiviert: 'bg-slate-400/10 text-slate-400 ring-slate-400/30',
};

@Component({
  selector: 'ms-status-badge',
  template: `<span
    class="inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1"
    [class]="style()"
    >{{ label() }}</span
  >`,
})
export class StatusBadge {
  readonly status: InputSignal<ProjectStatus> = input.required<ProjectStatus>();
  protected readonly label: Signal<string> = computed(() => LABELS[this.status()]);
  protected readonly style: Signal<string> = computed(() => STYLES[this.status()]);
}
