import { Pipe, PipeTransform } from '@angular/core';
import { marked } from 'marked';
import { markAbbreviations } from '@shared/abbr';

/**
 * Wandelt Markdown aus den Inhaltsdateien in HTML um und schreibt Abkürzungen aus (<abbr>).
 * Das Ergebnis geht über `[innerHTML]`, Angular entfernt dabei Skripte und gefährliche Attribute.
 * Überschriften im Markdown beginnen bei ###; die Seite liefert h1 und h2.
 */
@Pipe({ name: 'markdown' })
export class MarkdownPipe implements PipeTransform {
  transform(value: string): string {
    return markAbbreviations(marked.parse(value, { async: false, gfm: true }));
  }
}
