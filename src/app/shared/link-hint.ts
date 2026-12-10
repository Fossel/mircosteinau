import { Component, computed, input, InputSignal, Signal } from '@angular/core';

/** Art des Links: `extern` öffnet einen neuen Tab, `mail` das E-Mail-Programm. */
export type LinkKind = 'extern' | 'mail';

/** Text für Screenreader, damit klar ist, was der Link öffnet (WCAG 3.2.5). */
export const LINK_HINTS: Record<LinkKind, string> = {
  extern: '(öffnet in neuem Tab)',
  mail: '(öffnet dein E-Mail-Programm)',
};

/**
 * Hinweis im Link: sichtbares Icon plus Text für Screenreader.
 * Verwendung: `<a …>Text<ms-link-hint kind="mail" /></a>`.
 */
@Component({
  selector: 'ms-link-hint',
  templateUrl: './link-hint.html',
})
export class LinkHint {
  readonly kind: InputSignal<LinkKind> = input.required<LinkKind>();
  protected readonly hint: Signal<string> = computed(() => LINK_HINTS[this.kind()]);
}
