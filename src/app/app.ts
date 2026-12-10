import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { profile } from '../content/content';
import { Profile } from '../content/types';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'ms-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  protected readonly profile: Profile = profile;
  protected readonly year: number = new Date().getFullYear();
  protected readonly nav: NavItem[] = [
    { label: 'Projekte', path: '/projekte' },
    { label: 'Blog', path: '/blog' },
    { label: 'Über mich', path: '/ueber-mich' },
  ];
}
