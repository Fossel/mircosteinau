/**
 * Markiert Inhalte, die Mirco noch selbst ergänzen muss. Auf der Seite erscheinen sie gelb
 * gestrichelt, und `npm run placeholders` listet alle offenen Stellen auf.
 */
export const PLACEHOLDER_PREFIX: string = '[Platzhalter: ';

export function placeholder(hint: string): string {
  return `${PLACEHOLDER_PREFIX}${hint}]`;
}

export function isPlaceholder(value: string): boolean {
  return value.startsWith(PLACEHOLDER_PREFIX);
}
