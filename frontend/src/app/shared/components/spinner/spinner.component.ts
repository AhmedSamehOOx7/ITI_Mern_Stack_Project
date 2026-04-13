import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [NgIf],
  template: `
    <div *ngIf="show" class="flex justify-center items-center py-8">
      <div class="h-10 w-10 border-4 border-gray-300 border-t-accent rounded-full animate-spin"></div>
    </div>
  `
})
export class SpinnerComponent {
  @Input() show = false;
}
