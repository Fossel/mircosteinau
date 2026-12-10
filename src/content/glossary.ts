/**
 * Ausgeschriebene Abkürzungen (WCAG 2.2 AAA, Erfolgskriterium 3.1.4). Die Pipe `abbr` gibt jeden
 * Begriff, der hier steht, als <abbr title="…"> aus. Ein Test prüft, dass jede Abkürzung in den
 * Inhalten hier erklärt ist – neue Abkürzung in einem Text → hier ergänzen.
 */
export const glossary: Record<string, string> = {
  AAA: 'Höchste Konformitätsstufe der WCAG',
  AG: 'Aktiengesellschaft',
  'Angular SSR': 'Angular mit Server-Side Rendering',
  CSS3: 'Cascading Style Sheets, Version 3',
  CSS: 'Cascading Style Sheets',
  DDG: 'Digitale-Dienste-Gesetz',
  DSGVO: 'Datenschutz-Grundverordnung',
  FC: 'Fußballclub',
  FIFA: 'Fußball-Videospielreihe, benannt nach dem Weltfußballverband',
  GmbH: 'Gesellschaft mit beschränkter Haftung',
  HTML5: 'Hypertext Markup Language, Version 5',
  HTML: 'Hypertext Markup Language',
  KI: 'Künstliche Intelligenz',
  MCP: 'Model Context Protocol',
  MStV: 'Medienstaatsvertrag',
  NgRx: 'Reactive State für Angular',
  OAuth: 'Offenes Protokoll für sichere Anmeldung bei Diensten',
  PHP: 'PHP: Hypertext Preprocessor',
  RxJS: 'Reactive Extensions for JavaScript',
  SAP: 'Systeme, Anwendungen und Produkte in der Datenverarbeitung',
  SCSS: 'Sassy Cascading Style Sheets',
  SEO: 'Suchmaschinenoptimierung',
  SSR: 'Server-Side Rendering',
  WCAG: 'Web Content Accessibility Guidelines (Richtlinien für barrierefreie Webinhalte)',
};

/**
 * Wörter, die wie Abkürzungen aussehen: zwei oder mehr Großbuchstaben am Wortanfang
 * (MCP, SEO, HTML5, GmbH, NgRx, RxJS, MStV). Eigennamen wie TypeScript oder GitHub fallen nicht
 * darunter, weil nur ein Großbuchstabe am Anfang steht.
 */
export const ABBREVIATION_PATTERN: RegExp =
  /(?<![\p{L}\d])(?:[A-Z]{2,}[A-Za-z]*\d*|[A-Z][a-z][A-Z][A-Za-z]*|[A-Z][a-z]?[A-Z]{2,}[a-z]*)(?![\p{L}])/gu;

/**
 * Großgeschriebene Wörter, die keine Abkürzungen sind: Firmennamen und römische Ziffern.
 * Nur ergänzen, wenn es wirklich ein Eigenname ist.
 */
export const NOT_ABBREVIATIONS: string[] = ['CEWE', 'PRINT', 'II'];
