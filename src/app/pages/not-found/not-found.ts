import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@shared/seo.service';

@Component({
  selector: 'ms-not-found',
  imports: [RouterLink],
  template: `
    <div class="py-16 text-center">
      <p class="font-mono text-6xl font-bold text-accent" aria-hidden="true">404</p>
      <h1 class="mt-4 text-3xl font-bold text-ink">Diese Seite gibt es nicht (Fehler 404)</h1>
      <p class="mt-2 text-lg text-muted">Vielleicht ein Tippfehler in der Adresse?</p>
      <a
        routerLink="/"
        class="btn-primary mt-8 inline-flex min-h-11 items-center rounded-full px-6 font-bold shadow-md hover:underline"
        >Zur Startseite</a
      >
    </div>
  `,
})
export class NotFound {
  constructor() {
    inject(SeoService).set({
      title: 'Seite nicht gefunden',
      description: 'Diese Seite gibt es nicht.',
      path: '/404',
      noindex: true,
    });
  }
}
