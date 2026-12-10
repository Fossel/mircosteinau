import { DOCUMENT, inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';
export const THEME_STORAGE_KEY: string = 'theme';
/** Klasse für den weichen Farbübergang beim Umschalten (siehe styles.css). */
export const THEME_FADE_CLASS: string = 'theme-fade';
/** So lange bleibt die Übergangs-Klasse gesetzt (etwas länger als die Transition). */
export const THEME_FADE_MS: number = 450;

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
  private fadeTimer: ReturnType<typeof setTimeout> | undefined;

  readonly theme: WritableSignal<Theme> = signal<Theme>(
    this.document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );

  toggle(): void {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.theme.set(theme);
    const root: HTMLElement = this.document.documentElement;
    if (this.isBrowser) {
      // Farben kurz überblenden statt hart umzuspringen; danach wieder ohne Transition.
      root.classList.add(THEME_FADE_CLASS);
      clearTimeout(this.fadeTimer);
      this.fadeTimer = setTimeout(() => root.classList.remove(THEME_FADE_CLASS), THEME_FADE_MS);
    }
    root.classList.toggle('dark', theme === 'dark');
    if (this.isBrowser) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ohne Speicher (z. B. privater Modus) gilt die Wahl nur bis zum Neuladen.
      }
    }
  }
}
