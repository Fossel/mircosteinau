import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@shared/seo.service';

@Component({
  selector: 'ms-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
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
