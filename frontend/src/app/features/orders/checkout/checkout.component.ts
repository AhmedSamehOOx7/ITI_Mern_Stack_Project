import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';
import { ToastService } from '../../../core/services/toast.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, SpinnerComponent],
  template: `
    <section class="space-y-6">
      <div class="rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white shadow-lg">
        <h1 class="text-4xl font-bold">Checkout</h1>
        <p class="text-blue-100">Complete your order securely</p>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <div class="grid gap-8 lg:grid-cols-3" *ngIf="!loading()">
        <form [formGroup]="form" (ngSubmit)="placeOrder()" class="lg:col-span-2 space-y-5 rounded-xl bg-white p-6 shadow-lg">
          <h2 class="text-xl font-bold text-gray-900">Shipping Address</h2>

          <div class="grid gap-4 md:grid-cols-2">
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" placeholder="Full Name" formControlName="fullName" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" placeholder="Phone" formControlName="phone" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none md:col-span-2" placeholder="Address Line 1" formControlName="addressLine1" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none md:col-span-2" placeholder="Address Line 2" formControlName="addressLine2" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" placeholder="City" formControlName="city" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" placeholder="State" formControlName="state" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" placeholder="Postal Code" formControlName="postalCode" />
            <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" placeholder="Country" formControlName="country" />
          </div>

          <div>
            <label class="mb-2 block text-sm font-semibold text-gray-700">Payment Method</label>
            <select class="w-full rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-blue-500 focus:outline-none" formControlName="paymentMethod">
              <option value="cod">Cash on Delivery</option>
              <option value="card">Card</option>
              <option value="upi">UPI</option>
              <option value="netbanking">Net Banking</option>
            </select>
          </div>

          <button class="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 font-bold text-white shadow-md transition hover:scale-[1.01] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50" [disabled]="form.invalid || cartService.cart().items.length === 0">
            Place Order
          </button>
        </form>

        <aside class="h-fit rounded-xl bg-white p-6 shadow-lg">
          <h2 class="mb-4 text-xl font-bold text-gray-900">Order Summary</h2>
          <div class="space-y-3 text-sm">
            <div *ngFor="let item of cartService.cart().items" class="flex justify-between gap-3 border-b border-gray-100 pb-2">
              <span class="text-gray-700">{{ item.product.title }} × {{ item.quantity }}</span>
              <span class="font-semibold text-gray-900">{{ item.product.price * item.quantity | currency }}</span>
            </div>
          </div>
          <div class="mt-4 flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total</span>
            <span class="text-blue-600">{{ total() | currency }}</span>
          </div>
        </aside>
      </div>
    </section>
  `
})
export class CheckoutComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly total = computed(() => this.cartService.cart().totalPrice || 0);

  public readonly form = this.formBuilder.group({
    fullName: ['', [Validators.required]],
    addressLine1: ['', [Validators.required]],
    addressLine2: [''],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    postalCode: ['', [Validators.required]],
    country: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    paymentMethod: ['cod', [Validators.required]]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    public readonly cartService: CartService,
    private readonly orderService: OrderService,
    private readonly toastService: ToastService,
    private readonly router: Router
  ) {}

  /**
   * Loads cart before checkout screen renders.
   * @returns void
   */
  ngOnInit(): void {
    this.loading.set(true);
    this.cartService.getCart().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Failed to load checkout cart.', 'error');
      }
    });
  }

  /**
   * Creates order from form and cart then redirects to my orders.
   * @returns void
   */
  placeOrder(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    this.loading.set(true);

    this.orderService
      .createOrder({
        shippingAddress: {
          fullName: values.fullName!,
          addressLine1: values.addressLine1!,
          addressLine2: values.addressLine2 || '',
          city: values.city!,
          state: values.state!,
          postalCode: values.postalCode!,
          country: values.country!,
          phone: values.phone!
        },
        paymentMethod: values.paymentMethod as 'cod' | 'card' | 'upi' | 'netbanking'
      })
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.toastService.show('Order placed successfully.', 'success');
          this.router.navigate(['/my-orders']);
        },
        error: (error) => {
          this.loading.set(false);
          this.toastService.show(error?.error?.message || 'Unable to place order.', 'error');
        }
      });
  }
}
