import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '@content/types';
import { AbbrPipe } from '@shared/abbr';
import { IsPlaceholderPipe } from '@shared/placeholder.pipe';
import { StatusBadge } from '@shared/status-badge';
import { TechList } from '@shared/tech-list';
import { DECO_VARS, Tone } from '@shared/tones';

/**
 * Projektkarte. Der Titel ist der Link (eindeutiger Linktext, WCAG 2.4.9); die ganze Karte ist
 * per Pseudo-Element klickbar, ohne dass Screenreader den ganzen Karteninhalt als Link vorlesen.
 */
@Component({
  selector: 'ms-project-card',
  imports: [RouterLink, IsPlaceholderPipe, StatusBadge, TechList, AbbrPipe],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  readonly project: InputSignal<Project> = input.required<Project>();
  readonly tone: InputSignal<Tone> = input<Tone>('violet');
  protected readonly stripe: Signal<string> = computed(
    () => `linear-gradient(90deg, ${DECO_VARS[this.tone()]}, var(--deco-2))`,
  );
}
