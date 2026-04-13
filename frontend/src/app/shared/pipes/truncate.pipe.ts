import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  /**
   * Truncates long text and appends ellipsis.
   * @param value - Input string.
   * @param limit - Maximum string length.
   * @returns Truncated string.
   */
  transform(value: string | null | undefined, limit = 60): string {
    if (!value) {
      return '';
    }

    if (value.length <= limit) {
      return value;
    }

    return `${value.slice(0, limit)}...`;
  }
}
