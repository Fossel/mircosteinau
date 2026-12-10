import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TechList } from '@shared/tech-list';
import { CHIP_CLASSES } from '@shared/tones';

describe('TechList', () => {
  function render(inputs: Record<string, unknown>): HTMLElement {
    const fixture: ComponentFixture<TechList> = TestBed.createComponent(TechList);
    for (const [key, value] of Object.entries(inputs)) fixture.componentRef.setInput(key, value);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('zeigt jede Technologie als Listeneintrag mit beschrifteter Liste', () => {
    const el: HTMLElement = render({ items: ['Angular', 'NestJS'] });
    expect(el.querySelectorAll('li').length).toBe(2);
    expect(el.querySelector('ul')?.getAttribute('aria-label')).toBe('Technologien');
  });

  it('schreibt Abkürzungen aus', () => {
    const el: HTMLElement = render({ items: ['MCP'] });
    expect(el.querySelector('abbr')?.getAttribute('title')).toBe('Model Context Protocol');
  });

  it('übernimmt Beschriftung und Farbton', () => {
    const el: HTMLElement = render({ items: ['Angular'], label: 'Werkzeuge', tone: 'mint' });
    expect(el.querySelector('ul')?.getAttribute('aria-label')).toBe('Werkzeuge');
    expect(el.querySelector('li')?.className).toContain(CHIP_CLASSES.mint);
  });
});
