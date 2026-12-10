import { TestBed } from '@angular/core/testing';
import {
  THEME_FADE_CLASS,
  THEME_FADE_MS,
  THEME_STORAGE_KEY,
  ThemeService,
} from '@shared/theme.service';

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

describe('ThemeService Übergang', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark', THEME_FADE_CLASS);
  });

  afterEach(() => {
    vi.useRealTimers();
    document.documentElement.classList.remove('dark', THEME_FADE_CLASS);
  });

  it('blendet beim Umschalten kurz über und entfernt die Übergangs-Klasse danach', () => {
    vi.useFakeTimers();
    const service: ThemeService = TestBed.inject(ThemeService);
    const root: HTMLElement = document.documentElement;
    expect(root.classList.contains(THEME_FADE_CLASS)).toBe(false);

    service.toggle();
    expect(root.classList.contains(THEME_FADE_CLASS)).toBe(true);

    vi.advanceTimersByTime(THEME_FADE_MS);
    expect(root.classList.contains(THEME_FADE_CLASS)).toBe(false);
  });

  it('verlängert den Übergang bei schnellem Doppelklick, statt ihn mittendrin abzubrechen', () => {
    vi.useFakeTimers();
    const service: ThemeService = TestBed.inject(ThemeService);
    const root: HTMLElement = document.documentElement;

    service.toggle();
    vi.advanceTimersByTime(THEME_FADE_MS - 100);
    service.toggle();
    vi.advanceTimersByTime(THEME_FADE_MS - 100);
    expect(root.classList.contains(THEME_FADE_CLASS)).toBe(true);

    vi.advanceTimersByTime(100);
    expect(root.classList.contains(THEME_FADE_CLASS)).toBe(false);
  });
});

describe('ThemeService ohne Speicher', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.documentElement.classList.remove('dark');
  });

  it('funktioniert weiter, wenn localStorage nicht beschreibbar ist (z. B. privater Modus)', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError');
    });
    const service: ThemeService = TestBed.inject(ThemeService);
    expect(() => service.set('dark')).not.toThrow();
    expect(service.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
