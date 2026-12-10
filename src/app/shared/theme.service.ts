import { DOCUMENT, inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';
export const THEME_STORAGE_KEY: string = 'theme';

/**
 * Hell/Dunkel-Umschaltung. Ohne eigene Wahl folgt die Seite der Systemeinstellung (Mircos Wunsch);
 * eine Wahl per Schalter wird gespeichert. Den Startwert setzt ein kleines Skript in index.html
 * schon vor dem ersten Zeichnen. Dieser Service liest den Stand aus
 * und speichert jede Änderung.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document: Document = inject(DOCUMENT);
  private readonly isBrowser: boolean = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme: WritableSignal<Theme> = signal<Theme>(
    this.document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );

  toggle(): void {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.theme.set(theme);
    this.document.documentElement.classList.toggle('dark', theme === 'dark');
    if (this.isBrowser) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ohne Speicher (z. B. privater Modus) gilt die Wahl nur bis zum Neuladen.
      }
    }
  }
}
