---
name: profil-aktualisieren
description: Aktualisiert Mircos Profil auf der Webseite – Über-mich-Text, Rolle, Skills, Werdegang, Ausbildung, Kontakt, Links, Impressum – und füllt offene Platzhalter, auch aus einem Lebenslauf. Verwenden bei „aktualisiere meine Skills“, „neuer Job“, „trag meine Mail ein“, „was fehlt noch auf der Seite?“.
---

# Profil aktualisieren

Fast alles über Mirco steht in `src/content/profile.ts` (Typ `Profile` in
`src/content/types.ts`). Die Impressums-Anschrift steht in `src/app/pages/imprint/imprint.ts`
(`ADDRESS`), der Datenschutztext in `src/app/pages/privacy/privacy.ts`.

## Offene Platzhalter finden

```bash
npm run placeholders
```

Platzhalter sind mit `placeholder('Hinweis')` markiert und erscheinen auf der Seite gelb
gestrichelt. Geh sie mit Mirco durch, **eine Frage pro Nachricht**, und ersetze jeden durch den
echten Wert. Will Mirco etwas nicht angeben, entferne den Eintrag statt den Platzhalter stehen zu
lassen (z. B. den LinkedIn-Link oder die Werdegang-Station).

Vor dem ersten Livegang müssen mindestens gefüllt sein: Kontakt-E-Mail und die Anschrift im
Impressum (Pflichtangabe nach § 5 DDG).

## Felder

- `role`, `location`, `tagline`: erscheinen im Kopf der Startseite und in Meta-Tags.
- `about`: Absätze für „Über mich“. Ich-Form, du-Ansprache.
- `skills`: Gruppen mit je 4–6 Einträgen. Nur, was Mirco wirklich einsetzt.
- `career`: neueste Station zuerst; `highlights` als kurze Stichpunkte, `tech` als Liste.
- `education`: neueste zuerst; `note` für Abschluss oder Zusatz.
- `languages`: Sprachkenntnisse.
- `links`: nur `https://`. Platzhalter-Links haben `url: ''`.

## Regeln

- Nichts erfinden: keine Arbeitgeber, Abschlüsse, Jahreszahlen oder Kunden ohne Mircos Angabe.
- Nie auf die Seite: Telefonnummer, Geburtsdatum, Familienstand, private Adresse außerhalb des
  Impressums – auch wenn sie im Lebenslauf stehen.
- Neue Abkürzungen (z. B. ein Tool wie „AWS“) in `src/content/glossary.ts` ergänzen, sonst
  schlägt der Test fehl. Linktexte eindeutig formulieren („xyz.de besuchen“).
- Danach `npm run format && npm run verify`. Ablauf aus dem Skill `ticket-umsetzen`: Issue,
  Branch `feature/<nr>-profil-<thema>` von `develop`, Pull Request nach `develop`, Skill
  `pr-review`. Nicht selbst mergen.
