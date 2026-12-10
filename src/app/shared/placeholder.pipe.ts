import { Pipe, PipeTransform } from '@angular/core';
import { isPlaceholder } from '../../content/placeholder';

/** `[class.placeholder]="text | isPlaceholder"` hebt noch offene Inhalte sichtbar hervor. */
@Pipe({ name: 'isPlaceholder' })
export class IsPlaceholderPipe implements PipeTransform {
  transform(value: string): boolean {
    return isPlaceholder(value);
  }
}
