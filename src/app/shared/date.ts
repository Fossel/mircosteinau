const FORMAT: Intl.DateTimeFormat = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "2026-12-10" → "10. Dezember 2026" (unabhängig von der Zeitzone des Browsers). */
export function formatGermanDate(isoDate: string): string {
  return FORMAT.format(new Date(`${isoDate}T00:00:00Z`));
}
