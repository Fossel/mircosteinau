import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY, ThemeService } from '@shared/theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark');
    localStorage.clear();
  });

  it('startet mit dem Stand, den das Skript in index.html gesetzt hat', () => {
    document.documentElement.classList.add('dark');
    expect(TestBed.inject(ThemeService).theme()).toBe('dark');
  });

  it('schaltet um, setzt die Klasse und speichert die Wahl', () => {
    const service: ThemeService = TestBed.inject(ThemeService);
    expect(service.theme()).toBe('light');

    service.toggle();
    expect(service.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    service.toggle();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });
});
