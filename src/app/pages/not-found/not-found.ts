import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ms-not-found',
  imports: [RouterLink],
  template: `
    <div class="py-16 text-center">
      <p class="font-mono text-6xl font-bold text-emerald-400">404</p>
      <h1 class="mt-4 text-2xl font-bold text-white">Diese Seite gibt es nicht.</h1>
      <p class="mt-2 text-slate-400">Vielleicht ein Tippfehler in der Adresse?</p>
      <a
        routerLink="/"
        class="mt-8 inline-block rounded-lg bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 hover:bg-emerald-300"
        >Zur Startseite</a
      >
    </div>
  `,
})
export class NotFound {}
