import { Component, inject } from '@angular/core';
import { profile } from '../../../content/content';
import { Profile } from '../../../content/types';
import { IsPlaceholderPipe } from '../../shared/placeholder.pipe';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'ms-privacy',
  imports: [IsPlaceholderPipe],
  template: `
    <article class="prose-site prose prose-lg max-w-3xl">
      <h1>Datenschutzerklärung</h1>

      <h2>Verantwortlicher</h2>
      <p>
        {{ profile.name }}, Anschrift siehe Impressum. E-Mail:
        <span [class.placeholder]="profile.email | isPlaceholder">{{ profile.email }}</span>
      </p>

      <h2>Keine Cookies, kein Tracking</h2>
      <p>
        Diese Seite setzt keine Cookies, lädt keine Schriften oder Skripte von fremden Servern und
        verwendet keine Analyse- oder Trackingdienste. Ob du das helle oder dunkle Design gewählt
        hast, speichert nur dein eigener Browser (im sogenannten Local Storage); an mich wird davon
        nichts übertragen.
      </p>

      <h2>Server-Protokolle</h2>
      <p>
        Beim Aufruf der Seite speichert der Webserver (V-Server bei der netcup
        <abbr title="Gesellschaft mit beschränkter Haftung">GmbH</abbr>, Karlsruhe) technisch
        notwendige Zugriffsdaten: <abbr title="Internet-Protokoll">IP</abbr>-Adresse, Datum und
        Uhrzeit, aufgerufene Adresse, Browser-Kennung und Referrer. Rechtsgrundlage ist Artikel 6
        Absatz 1 Buchstabe f <abbr title="Datenschutz-Grundverordnung">DSGVO</abbr> (sicherer und
        stabiler Betrieb). Die Protokolle werden nach spätestens 14 Tagen gelöscht. Mit netcup
        besteht ein Vertrag zur Auftragsverarbeitung.
      </p>

      <h2>Kontakt per E-Mail</h2>
      <p>
        Wenn du mir schreibst, verarbeite ich deine Angaben nur, um deine Nachricht zu beantworten
        (Artikel 6 Absatz 1 Buchstabe b beziehungsweise f
        <abbr title="Datenschutz-Grundverordnung">DSGVO</abbr>).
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
