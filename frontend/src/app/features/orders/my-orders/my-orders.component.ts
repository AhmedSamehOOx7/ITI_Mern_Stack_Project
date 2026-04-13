import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, SpinnerComponent],
  template: `
    <section class="space-y-6">
      <div class="rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-8 text-white shadow-lg">
        <h1 class="text-4xl font-bold">My Orders</h1>
        <p class="text-indigo-100">Track your purchases and order status</p>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <div class="space-y-4" *ngIf="!loading()">
        <article *ngFor="let order of orders()" class="rounded-xl bg-white p-6 shadow-md transition hover:shadow-lg">
          <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p class="text-sm text-gray-600"><span class="font-semibold text-gray-900">Order ID:</span> {{ order._id }}</p>
            <p class="text-sm text-gray-600"><span class="font-semibold text-gray-900">Date:</span> {{ order.createdAt | date : 'medium' }}</p>
          </div>

          <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span class="rounded-full px-3 py-1 text-xs font-semibold"
              [class.bg-yellow-100]="order.status === 'pending'"
              [class.text-yellow-800]="order.status === 'pending'"
              [class.bg-blue-100]="order.status === 'processing'"
              [class.text-blue-800]="order.status === 'processing'"
              [class.bg-purple-100]="order.status === 'shipped'"
              [class.text-purple-800]="order.status === 'shipped'"
              [class.bg-green-100]="order.status === 'delivered'"
              [class.text-green-800]="order.status === 'delivered'"
              [class.bg-red-100]="order.status === 'cancelled'"
              [class.text-red-800]="order.status === 'cancelled'"
            >
              {{ order.status | titlecase }}
            </span>
            <p class="text-xl font-bold text-blue-600">{{ order.totalPrice | currency }}</p>
          </div>

          <ul class="list-inside list-disc space-y-1 text-sm text-gray-700">
            <li *ngFor="let item of order.items">{{ item.product.title }} × {{ item.quantity }}</li>
          </ul>

          <button
            *ngIf="order.status === 'pending'"
            class="mt-4 rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-700 transition hover:bg-red-100"
            (click)="cancel(order._id)"
          >
            Cancel Order
          </button>
        </article>

        <div class="rounded-xl bg-white p-10 text-center shadow" *ngIf="orders().length === 0">
          <p class="text-lg text-gray-600">You have no orders yet.</p>
        </div>
      </div>
    </section>
  `
})
export class MyOrdersComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly orders = signal<Order[]>([]);

  constructor(private readonly orderService: OrderService, private readonly toastService: ToastService) {}

  /**
   * Loads current user's orders.
   * @returns void
   */
  ngOnInit(): void {
    this.fetchOrders();
  }

  /**
   * Calls API to fetch all user orders.
   * @returns void
   */
  fetchOrders(): void {
    this.loading.set(true);
    this.orderService.getMyOrders().subscribe({
      next: (response) => {
        this.loading.set(false);
        this.orders.set(response.orders);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Unable to load orders.', 'error');
      }
    });
  }

  /**
   * Cancels pending order and refreshes order list.
   * @param orderId - Order MongoDB ID.
   * @returns void
   */
  cancel(orderId: string): void {
    this.orderService.cancelOrder(orderId).subscribe({
      next: () => {
        this.toastService.show('Order cancelled.', 'success');
        this.fetchOrders();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Unable to cancel order.', 'error');
      }
    });
  }
}
