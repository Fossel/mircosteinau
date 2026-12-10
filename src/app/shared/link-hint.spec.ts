import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LINK_HINTS, LinkHint, LinkKind } from '@shared/link-hint';

describe('LinkHint', () => {
  function render(kind: LinkKind): HTMLElement {
    const fixture: ComponentFixture<LinkHint> = TestBed.createComponent(LinkHint);
    fixture.componentRef.setInput('kind', kind);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('sagt Screenreadern, dass ein externer Link einen neuen Tab öffnet', () => {
    const el: HTMLElement = render('extern');
    expect(el.querySelector('.sr-only')?.textContent?.trim()).toBe(LINK_HINTS.extern);
    expect(el.querySelector('rect')).toBeNull();
  });

  it('sagt Screenreadern, dass ein Mail-Link das E-Mail-Programm öffnet', () => {
    const el: HTMLElement = render('mail');
    expect(el.querySelector('.sr-only')?.textContent?.trim()).toBe(LINK_HINTS.mail);
    expect(el.querySelector('rect')).not.toBeNull();
  });

  it('versteckt das Icon vor Screenreadern', () => {
    expect(render('extern').querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });
});
