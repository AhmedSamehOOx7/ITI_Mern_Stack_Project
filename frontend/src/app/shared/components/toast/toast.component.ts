import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="fixed top-4 right-4 z-50 flex flex-col gap-2">
      <div
        *ngFor="let msg of toastService.messages()"
        class="px-4 py-3 rounded shadow text-white min-w-[220px]"
        [class.bg-green-600]="msg.type === 'success'"
        [class.bg-red-600]="msg.type === 'error'"
      >
        {{ msg.message }}
      </div>
    </div>
  `
})
export class ToastComponent {
  constructor(public readonly toastService: ToastService) {}
}
