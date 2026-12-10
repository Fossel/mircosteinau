import { Component, inject } from '@angular/core';
import { profile } from '../../../content/content';
import { Profile } from '../../../content/types';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'ms-privacy',
  imports: [IsPlaceholderPipe],
  template: `
    <article class="prose max-w-3xl prose-invert">
      <h1>Datenschutzerklärung</h1>
      <p class="placeholder not-prose inline-block text-sm">
        [Platzhalter: Text vor dem Livegang prüfen bzw. mit einem Generator abgleichen]
      </p>

      <h2>Verantwortlicher</h2>
      <p>
        {{ profile.name }}, Anschrift siehe Impressum. E-Mail:
        <span [class.placeholder]="profile.email | isPlaceholder">{{ profile.email }}</span>
      </p>

      <h2>Keine Cookies, kein Tracking</h2>
      <p>
        Diese Seite setzt keine Cookies, lädt keine Schriften oder Skripte von fremden Servern und
        verwendet keine Analyse- oder Trackingdienste.
      </p>

      <h2>Server-Protokolle</h2>
      <p>
        Beim Aufruf der Seite speichert der Webserver (V-Server bei der netcup GmbH, Karlsruhe)
        technisch notwendige Zugriffsdaten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse,
        Browser-Kennung und Referrer. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer und
        stabiler Betrieb). Die Protokolle werden nach spätestens 14 Tagen gelöscht. Mit netcup
        besteht ein Vertrag zur Auftragsverarbeitung.
      </p>

      <h2>Kontakt per E-Mail</h2>
      <p>
        Wenn du mir schreibst, verarbeite ich deine Angaben nur, um deine Nachricht zu beantworten
        (Art. 6 Abs. 1 lit. b bzw. f DSGVO).
      </p>

      <h2>Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit und Widerspruch sowie das Recht, dich bei einer
        Datenschutz-Aufsichtsbehörde zu beschweren, zum Beispiel bei der Landesbeauftragten für den
        Datenschutz Niedersachsen.
      </p>
    </article>
  `,
})
export class Privacy {
  protected readonly profile: Profile = profile;

  constructor() {
    inject(SeoService).set({
      title: 'Datenschutz',
      description: `Datenschutzerklärung von ${profile.name}.`,
      path: '/datenschutz',
    });
  }
}
