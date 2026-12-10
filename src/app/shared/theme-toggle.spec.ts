import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggle } from '@shared/theme-toggle';
import { ThemeService } from '@shared/theme.service';

describe('ThemeToggle', () => {
  let fixture: ComponentFixture<ThemeToggle>;
  let button: HTMLButtonElement;

  beforeEach(() => {
    document.documentElement.classList.remove('dark');
    localStorage.clear();
    fixture = TestBed.createComponent(ThemeToggle);
    fixture.detectChanges();
    button = (fixture.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement;
  });

  it('ist ein echter Umschalter mit sichtbarem Text', () => {
    expect(button.type).toBe('button');
    expect(button.textContent?.trim()).toBe('Dunkles Design');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(button.className).toContain('min-h-11');
  });

  it('ruft beim Klick den ThemeService auf und zeigt den neuen Zustand', () => {
    const toggle = vi.spyOn(TestBed.inject(ThemeService), 'toggle');
    button.click();
    fixture.detectChanges();
    expect(toggle).toHaveBeenCalledOnce();
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('versteckt die Symbole vor Screenreadern', () => {
    expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });
});
