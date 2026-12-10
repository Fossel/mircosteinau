import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFound } from '@pages/not-found/not-found';
import { SeoService } from '@shared/seo.service';

describe('NotFound', () => {
  let setMeta: ReturnType<typeof vi.spyOn>;
  let el: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    setMeta = vi.spyOn(TestBed.inject(SeoService), 'set');
    const fixture: ComponentFixture<NotFound> = TestBed.createComponent(NotFound);
    fixture.detectChanges();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => vi.restoreAllMocks());

  it('hat genau eine h1: „404“', () => {
    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('404');
  });

  it('setzt keine eigenen Meta-Daten', () => {
    expect(setMeta).not.toHaveBeenCalled();
  });

  it('bietet einen Weg zurück zur Startseite', () => {
    expect(el.querySelector('a[href="/"]')).not.toBeNull();
  });
});
