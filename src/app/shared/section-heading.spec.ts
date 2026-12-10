import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SectionHeading } from '@shared/section-heading';
import { CHIP_CLASSES } from '@shared/tones';

describe('SectionHeading', () => {
  function render(tone?: string): HTMLElement {
    const fixture: ComponentFixture<SectionHeading> = TestBed.createComponent(SectionHeading);
    fixture.componentRef.setInput('kicker', 'Was ich mache');
    fixture.componentRef.setInput('title', 'Kenntnisse');
    fixture.componentRef.setInput('headingId', 'skills-title');
    if (tone) fixture.componentRef.setInput('tone', tone);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('rendert eine h2 mit ID, damit Abschnitte per aria-labelledby benannt werden können', () => {
    const h2: HTMLElement | null = render().querySelector('h2');
    expect(h2?.id).toBe('skills-title');
    expect(h2?.textContent?.trim()).toBe('Kenntnisse');
  });

  it('versteckt den dekorativen Vorspann vor Screenreadern', () => {
    const kicker: HTMLElement | null = render().querySelector('p');
    expect(kicker?.getAttribute('aria-hidden')).toBe('true');
    expect(kicker?.className).toContain(CHIP_CLASSES.violet);
  });

  it('nimmt den gewünschten Farbton', () => {
    expect(render('amber').querySelector('p')?.className).toContain(CHIP_CLASSES.amber);
  });
});
