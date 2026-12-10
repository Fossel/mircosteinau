import { Pipe, PipeTransform } from '@angular/core';
import { glossary } from '../../content/glossary';

const TERMS: string[] = Object.keys(glossary).sort((a: string, b: string) => b.length - a.length);
const ESCAPED: string[] = TERMS.map((term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
/** Längste Begriffe zuerst, damit „Angular SSR“ vor „SSR“ greift. Nicht innerhalb von Wörtern. */
const TERM_PATTERN: RegExp = new RegExp(
  `(?<![\\p{L}\\d])(${ESCAPED.join('|')})(?![\\p{L}\\d])`,
  'gu',
);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Umschließt bekannte Abkürzungen in bereits sicherem HTML bzw. Markdown mit <abbr title>. */
export function markAbbreviations(safeText: string): string {
  return safeText.replace(
    TERM_PATTERN,
    (term: string) => `<abbr title="${escapeHtml(glossary[term])}">${term}</abbr>`,
  );
}

/**
 * Text → HTML mit ausgeschriebenen Abkürzungen (WCAG 3.1.4). Verwendung:
 * `<span [innerHTML]="text | abbr"></span>`. Der Text wird vorher HTML-escaped.
 */
@Pipe({ name: 'abbr' })
export class AbbrPipe implements PipeTransform {
  transform(value: string): string {
    return markAbbreviations(escapeHtml(value));
  }
}
