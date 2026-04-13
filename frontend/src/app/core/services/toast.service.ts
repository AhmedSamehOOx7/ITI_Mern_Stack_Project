import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  public readonly messages = signal<ToastMessage[]>([]);

  /**
   * Adds a toast message and auto-removes it after timeout.
   * @param message - Text shown in the toast.
   * @param type - Message style type.
   * @returns void
   */
  show(message: string, type: ToastType = 'success'): void {
    const entry: ToastMessage = { id: Date.now(), message, type };
    this.messages.update((current) => [...current, entry]);

    setTimeout(() => {
      this.remove(entry.id);
    }, 3000);
  }

  /**
   * Removes toast by ID.
   * @param id - Toast unique identifier.
   * @returns void
   */
  remove(id: number): void {
    this.messages.update((current) => current.filter((msg) => msg.id !== id));
  }
}
