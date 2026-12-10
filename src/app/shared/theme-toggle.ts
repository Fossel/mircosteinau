import { Component, computed, inject, Signal } from '@angular/core';
import { ThemeService } from '@shared/theme.service';

/**
 * Schalter für das dunkle Design. Ein echter Umschalter (aria-pressed) mit sichtbarem Text,
 * mindestens 44 × 44 Pixel groß (WCAG 2.5.5).
 */
@Component({
  selector: 'ms-theme-toggle',
  template: `
    <button
      type="button"
      class="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-lg border-2 border-strong-line px-3 text-sm font-semibold text-ink hover:bg-tint"
      [attr.aria-pressed]="isDark()"
      (click)="theme.toggle()"
    >
      @if (isDark()) {
        <svg
          aria-hidden="true"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      } @else {
        <svg
          aria-hidden="true"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
          />
        </svg>
      }
      <span>Dunkles Design</span>
    </button>
  `,
})
export class ThemeToggle {
  protected readonly theme: ThemeService = inject(ThemeService);
  protected readonly isDark: Signal<boolean> = computed(() => this.theme.theme() === 'dark');
}
