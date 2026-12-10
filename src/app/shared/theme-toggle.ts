import { Component, computed, inject, Signal } from '@angular/core';
import { ThemeService } from '@shared/theme.service';

/**
 * Schalter für das dunkle Design. Ein echter Umschalter (aria-pressed) mit sichtbarem Text,
 * mindestens 44 × 44 Pixel groß (WCAG 2.5.5).
 */
@Component({
  selector: 'ms-theme-toggle',
  templateUrl: './theme-toggle.html',
})
export class ThemeToggle {
  protected readonly theme: ThemeService = inject(ThemeService);
  protected readonly isDark: Signal<boolean> = computed(() => this.theme.theme() === 'dark');
}
