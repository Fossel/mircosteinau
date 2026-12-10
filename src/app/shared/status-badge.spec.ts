import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectStatus } from '@content/types';
import { StatusBadge } from '@shared/status-badge';

describe('StatusBadge', () => {
  function render(status: ProjectStatus): HTMLElement {
    const fixture: ComponentFixture<StatusBadge> = TestBed.createComponent(StatusBadge);
    fixture.componentRef.setInput('status', status);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it.each<[ProjectStatus, string]>([
    ['live', 'Online'],
    ['in-arbeit', 'In Arbeit'],
    ['archiviert', 'Archiviert'],
  ])('nennt für „%s“ den Status „%s“', (status: ProjectStatus, label: string) => {
    expect(render(status).textContent?.replace(/\s+/g, ' ').trim()).toBe(`Status: ${label}`);
  });

  it('färbt nur über Klassen mit Hell- und Dunkel-Variante', () => {
    const span: HTMLElement | null = render('live').querySelector('span');
    expect(span?.className).toContain('dark:');
  });
});
