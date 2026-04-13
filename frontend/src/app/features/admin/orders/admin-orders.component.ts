import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';
import { User } from '../../../core/models/user.model';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { environment } from '../../../../environments/environment';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { ToastService } from '../../../core/services/toast.service';

interface UsersResponse {
  users: User[];
}

interface AdminOrderItem {
  productId: string;
  quantity: number;
}

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CurrencyPipe, DatePipe, SpinnerComponent],
  template: `
    <section class="space-y-6">
      <div class="rounded-xl bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-500 p-8 text-white shadow-lg">
        <h1 class="text-3xl font-bold">Orders Management</h1>
        <p class="text-amber-100">Track and update all customer orders</p>
      </div>

      <div class="rounded-xl bg-white p-6 shadow-lg">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-xl font-bold text-gray-900">Create Order For User</h2>
          <button class="rounded-lg bg-amber-100 px-3 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-200" (click)="addItemRow()">
            + Add Item
          </button>
        </div>

        <form [formGroup]="createOrderForm" (ngSubmit)="createOrder()" class="space-y-4">
          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">User</label>
              <select formControlName="userId" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none">
                <option value="">Select user</option>
                <option *ngFor="let user of users()" [value]="user.id">{{ user.name }} ({{ user.email }})</option>
              </select>
            </div>

            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Payment Method</label>
              <select formControlName="paymentMethod" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none">
                <option value="cod">Cash on Delivery</option>
                <option value="card">Card</option>
                <option value="upi">UPI</option>
                <option value="netbanking">Net Banking</option>
              </select>
            </div>
          </div>

          <div class="space-y-2 rounded-lg border border-gray-200 p-4">
            <h3 class="text-sm font-bold text-gray-800">Order Items</h3>
            <div *ngFor="let item of createItems; let index = index" class="grid gap-3 md:grid-cols-[1fr_120px_auto]">
              <select
                [(ngModel)]="item.productId"
                [ngModelOptions]="{ standalone: true }"
                class="rounded-lg border border-gray-300 px-3 py-2 focus:border-amber-500 focus:outline-none"
              >
                <option value="">Select product</option>
                <option *ngFor="let product of products()" [value]="product._id">{{ product.title }} (Stock: {{ product.stock }})</option>
              </select>

              <input
                type="number"
                min="1"
                [(ngModel)]="item.quantity"
                [ngModelOptions]="{ standalone: true }"
                class="rounded-lg border border-gray-300 px-3 py-2 focus:border-amber-500 focus:outline-none"
              />

              <button
                type="button"
                class="rounded-lg bg-red-50 px-3 py-2 text-red-700 transition hover:bg-red-100"
                (click)="removeItemRow(index)"
                [disabled]="createItems.length === 1"
              >
                Remove
              </button>
            </div>
          </div>

          <div class="grid gap-4 md:grid-cols-2">
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Full Name</label>
              <input formControlName="fullName" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Phone</label>
              <input formControlName="phone" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Address Line 1</label>
              <input formControlName="addressLine1" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Address Line 2</label>
              <input formControlName="addressLine2" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">City</label>
              <input formControlName="city" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">State</label>
              <input formControlName="state" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Postal Code</label>
              <input formControlName="postalCode" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
            <div>
              <label class="mb-1 block text-sm font-semibold text-gray-700">Country</label>
              <input formControlName="country" class="w-full rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" />
            </div>
          </div>

          <button
            type="submit"
            class="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            [disabled]="createLoading()"
          >
            {{ createLoading() ? 'Creating...' : 'Create Order' }}
          </button>
        </form>
      </div>

      <div class="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow">
        <label class="text-sm font-semibold text-gray-700">Status Filter</label>
        <select [(ngModel)]="statusFilter" class="rounded-lg border-2 border-gray-200 px-3 py-2 focus:border-amber-500 focus:outline-none" (change)="load()">
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <span *ngIf="userIdFilter" class="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          Filtered by selected user
        </span>

        <button *ngIf="userIdFilter" class="rounded-lg bg-gray-100 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-200" (click)="clearUserFilter()">
          Clear User Filter
        </button>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <div class="overflow-x-auto rounded-xl bg-white p-5 shadow-lg" *ngIf="!loading()">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b-2 border-gray-200 bg-gray-50 text-left">
              <th class="px-3 py-3 font-semibold text-gray-700">Order ID</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Date</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Status</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Total</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Update</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let order of orders()" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="px-3 py-3 font-mono text-xs text-gray-900">{{ order._id }}</td>
              <td class="px-3 py-3 text-gray-600">{{ order.createdAt | date : 'short' }}</td>
              <td class="px-3 py-3">
                <span class="rounded-full px-2 py-1 text-xs font-semibold"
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
                >{{ order.status | titlecase }}</span>
              </td>
              <td class="px-3 py-3 font-semibold text-gray-900">{{ order.totalPrice | currency }}</td>
              <td class="px-3 py-3">
                <select [ngModel]="order.status" (ngModelChange)="updateStatus(order._id, $event)" class="rounded-lg border border-gray-300 px-2 py-1.5 focus:border-amber-500 focus:outline-none">
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class AdminOrdersComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly createLoading = signal(false);
  public readonly orders = signal<Order[]>([]);
  public readonly users = signal<User[]>([]);
  public readonly products = signal<Product[]>([]);
  public statusFilter = '';
  public userIdFilter = '';
  public createItems: AdminOrderItem[] = [{ productId: '', quantity: 1 }];

  public readonly createOrderForm = this.formBuilder.group({
    userId: ['', [Validators.required]],
    paymentMethod: ['cod' as 'cod' | 'card' | 'upi' | 'netbanking', [Validators.required]],
    fullName: ['', [Validators.required]],
    addressLine1: ['', [Validators.required]],
    addressLine2: [''],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    postalCode: ['', [Validators.required]],
    country: ['', [Validators.required]],
    phone: ['', [Validators.required]]
  });

  constructor(
    private readonly http: HttpClient,
    private readonly formBuilder: FormBuilder,
    private readonly orderService: OrderService,
    private readonly productService: ProductService,
    private readonly toastService: ToastService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  /**
   * Loads orders list for admin panel.
   * @returns void
   */
  ngOnInit(): void {
    this.userIdFilter = this.route.snapshot.queryParamMap.get('userId') || '';
    this.loadUsers();
    this.loadProducts();
    this.load();

    if (this.userIdFilter) {
      this.createOrderForm.patchValue({ userId: this.userIdFilter });
    }

    this.createOrderForm.controls.userId.valueChanges.subscribe((selectedUserId) => {
      if (!selectedUserId) {
        return;
      }

      const selectedUser = this.users().find((user) => user.id === selectedUserId);
      if (selectedUser) {
        this.createOrderForm.patchValue({ fullName: selectedUser.name });
      }
    });
  }

  loadUsers(): void {
    this.http.get<UsersResponse>(`${environment.apiUrl}/admin/users?page=1&limit=200`).subscribe({
      next: (response) => {
        this.users.set(
          response.users
            .filter((user) => user.role !== 'admin')
            .map((user) => ({
              ...user,
              id: (user as unknown as { _id?: string })._id || user.id
            }))
        );
      },
      error: () => {
        this.toastService.show('Failed to load users list.', 'error');
      }
    });
  }

  loadProducts(): void {
    this.productService.getAll({ page: 1, limit: 200 }).subscribe({
      next: (response) => {
        this.products.set(response.products);
      },
      error: () => {
        this.toastService.show('Failed to load products list.', 'error');
      }
    });
  }

  /**
   * Fetches admin orders using current status filter.
   * @returns void
   */
  load(): void {
    this.loading.set(true);
    this.orderService.getAllForAdmin(this.statusFilter || undefined, this.userIdFilter || undefined).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.orders.set(response.orders);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Failed to load orders.', 'error');
      }
    });
  }

  clearUserFilter(): void {
    this.userIdFilter = '';
    this.router.navigate([], { queryParams: { userId: null }, queryParamsHandling: 'merge' });
    this.load();
  }

  addItemRow(): void {
    this.createItems = [...this.createItems, { productId: '', quantity: 1 }];
  }

  removeItemRow(index: number): void {
    if (this.createItems.length === 1) {
      return;
    }

    this.createItems = this.createItems.filter((_, itemIndex) => itemIndex !== index);
  }

  createOrder(): void {
    if (this.createOrderForm.invalid) {
      this.createOrderForm.markAllAsTouched();
      this.toastService.show('Please complete required order fields.', 'error');
      return;
    }

    const items = this.createItems
      .map((item) => ({
        productId: item.productId,
        quantity: Number(item.quantity)
      }))
      .filter((item) => item.productId && Number.isInteger(item.quantity) && item.quantity > 0);

    if (items.length === 0 || items.length !== this.createItems.length) {
      this.toastService.show('Please select valid products and quantities.', 'error');
      return;
    }

    const payload = this.createOrderForm.getRawValue();

    this.createLoading.set(true);
    this.orderService
      .createForUser({
        userId: payload.userId!,
        items,
        shippingAddress: {
          fullName: payload.fullName!,
          addressLine1: payload.addressLine1!,
          addressLine2: payload.addressLine2 || '',
          city: payload.city!,
          state: payload.state!,
          postalCode: payload.postalCode!,
          country: payload.country!,
          phone: payload.phone!
        },
        paymentMethod: payload.paymentMethod!
      })
      .subscribe({
        next: () => {
          this.createLoading.set(false);
          this.toastService.show('Order created successfully.', 'success');
          this.createItems = [{ productId: '', quantity: 1 }];
          this.createOrderForm.patchValue({ addressLine2: '' });
          this.load();
        },
        error: (error) => {
          this.createLoading.set(false);
          this.toastService.show(error?.error?.message || 'Failed to create order.', 'error');
        }
      });
  }

  /**
   * Updates status for selected order.
   * @param orderId - Order MongoDB ID.
   * @param status - New order status.
   * @returns void
   */
  updateStatus(orderId: string, status: Order['status']): void {
    this.orderService.updateStatus(orderId, status).subscribe({
      next: () => {
        this.toastService.show('Order status updated.', 'success');
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Status update failed.', 'error');
      }
    });
  }
}
