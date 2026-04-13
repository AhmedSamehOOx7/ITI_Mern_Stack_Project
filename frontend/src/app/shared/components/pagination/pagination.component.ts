import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <div class="flex flex-wrap gap-2 justify-center mt-6" *ngIf="totalPages > 1">
      <button
        *ngFor="let page of pages"
        (click)="pageChange.emit(page)"
        class="px-3 py-1 rounded border"
        [class.bg-accent]="page === currentPage"
        [class.text-white]="page === currentPage"
      >
        {{ page }}
      </button>
    </div>
  `
})
export class PaginationComponent {
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Output() pageChange = new EventEmitter<number>();

  /**
   * Builds array of page numbers from 1 to total pages.
   * @returns List of page numbers.
   */
  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, idx) => idx + 1);
  }
}
