import { Pipe, PipeTransform } from '@angular/core';
import { marked } from 'marked';

/**
 * Wandelt Markdown aus den Inhaltsdateien in HTML um. Das Ergebnis geht über `[innerHTML]`,
 * Angular entfernt dabei Skripte und gefährliche Attribute.
 */
@Pipe({ name: 'markdown' })
export class MarkdownPipe implements PipeTransform {
  transform(value: string): string {
    return marked.parse(value, { async: false, gfm: true });
  }
}
