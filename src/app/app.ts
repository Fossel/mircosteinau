import { Component, DestroyRef, DOCUMENT, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  Event,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { profile } from '@content/content';
import { Profile } from '@content/types';
import { LinkHint } from '@shared/link-hint';
import { ThemeToggle } from '@shared/theme-toggle';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'ms-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ThemeToggle, LinkHint],
  templateUrl: './app.html',
})
export class App {
  protected readonly profile: Profile = profile;
  protected readonly year: number = new Date().getFullYear();
  protected readonly nav: NavItem[] = [
    { label: 'Projekte', path: '/projekte' },
    { label: 'Über mich', path: '/ueber-mich' },
  ];

  constructor() {
    const document: Document = inject(DOCUMENT);
    let firstNavigation: boolean = true;
    // Nach einem Seitenwechsel springt der Fokus auf den Inhalt, damit Screenreader und
    // Tastaturnutzer nicht wieder oben in der Navigation landen.
    inject(Router)
      .events.pipe(
        filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((event: NavigationEnd) => {
        if (firstNavigation) {
          firstNavigation = false;
          return;
        }
        if (event.urlAfterRedirects.includes('#')) return;
        document.getElementById('inhalt')?.focus({ preventScroll: true });
      });
  }
}
