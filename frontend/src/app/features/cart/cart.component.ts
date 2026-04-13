import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';
import { SpinnerComponent } from '../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, SpinnerComponent],
  template: `
    <section class="space-y-6">
      <div class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
        <h1 class="text-4xl font-bold">Shopping Cart</h1>
        <p class="text-blue-100">{{ cartService.cart().items.length }} item{{ cartService.cart().items.length !== 1 ? 's' : '' }} in your cart</p>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <div class="grid lg:grid-cols-3 gap-8" *ngIf="!loading()">
        <!-- Cart Items -->
        <div class="lg:col-span-2">
          <div class="space-y-4">
            <div *ngIf="cartService.cart().items.length === 0" class="bg-white rounded-xl shadow-lg p-12 text-center">
              <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <p class="text-gray-600 text-lg">Your cart is empty</p>
              <a routerLink="/" class="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                Continue Shopping
              </a>
            </div>

            <article *ngFor="let item of cartService.cart().items" class="bg-white rounded-xl shadow-md hover:shadow-lg transition p-6">
              <div class="flex gap-6">
                <!-- Product Image -->
                <div class="hidden sm:block flex-shrink-0">
                  <img
                    [src]="item.product.images[0] || fallbackImage"
                    class="h-32 w-32 object-cover rounded-lg"
                    [alt]="item.product.title"
                  />
                </div>

                <!-- Product Info -->
                <div class="flex-1">
                  <div class="flex justify-between items-start mb-2">
                    <div>
                      <h3 class="text-lg font-bold text-gray-900">{{ item.product.title }}</h3>
                      <p class="text-gray-600 text-sm">SKU: {{ item.product._id.slice(0, 8) }}</p>
                    </div>
                    <button class="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition" (click)="remove(item.product._id)">
                      <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                      </svg>
                    </button>
                  </div>

                  <div class="grid sm:grid-cols-2 gap-4 items-end mt-4">
                    <!-- Quantity -->
                    <div class="flex items-center border-2 border-gray-200 rounded-lg w-fit">
                      <button class="px-3 py-2 text-gray-600 hover:bg-gray-100 transition" (click)="changeQty(item.product._id, item.quantity - 1)" [disabled]="item.quantity <= 1">-</button>
                      <span class="px-4 py-2 font-semibold">{{ item.quantity }}</span>
                      <button class="px-3 py-2 text-gray-600 hover:bg-gray-100 transition" (click)="changeQty(item.product._id, item.quantity + 1)">+</button>
                    </div>

                    <!-- Price -->
                    <div class="text-right">
                      <p class="text-gray-600 text-sm">{{ item.product.price | currency }}</p>
                      <p class="text-xl font-bold text-blue-600">{{ (item.product.price * item.quantity) | currency }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- Order Summary Sidebar -->
        <aside class="lg:col-span-1">
          <div class="bg-white rounded-xl shadow-lg p-6 sticky top-20 space-y-6">
            <h2 class="text-2xl font-bold text-gray-900">Order Summary</h2>

            <div class="space-y-3 border-b pb-4">
              <div class="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>{{ subtotal() | currency }}</span>
              </div>
              <div class="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span class="text-green-600 font-semibold">Free</span>
              </div>
              <div class="flex justify-between text-gray-700">
                <span>Tax (10%)</span>
                <span>{{ (subtotal() * 0.1) | currency }}</span>
              </div>
            </div>

            <div class="flex justify-between items-center text-2xl font-bold pt-4">
              <span class="text-gray-900">Total</span>
              <span class="text-blue-600">{{ (subtotal() * 1.1) | currency }}</span>
            </div>

            <a
              routerLink="/checkout"
              class="block w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50"
              [class.pointer-events-none]="cartService.cart().items.length === 0"
              [class.opacity-50]="cartService.cart().items.length === 0"
            >
              Proceed to Checkout
            </a>

            <a
              routerLink="/"
              class="block w-full text-center border-2 border-blue-600 text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-50 transition"
            >
              Continue Shopping
            </a>
          </div>
        </aside>
      </div>
    </section>
  `
})
export class CartComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly fallbackImage = 'https://placehold.co/300x300?text=Product';
  public readonly subtotal = computed(() => this.cartService.cart().totalPrice || 0);

  constructor(public readonly cartService: CartService, private readonly toastService: ToastService) {}

  /**
   * Loads cart data on component init.
   * @returns void
   */
  ngOnInit(): void {
    this.fetchCart();
  }

  /**
   * Requests latest cart from backend.
   * @returns void
   */
  fetchCart(): void {
    this.loading.set(true);
    this.cartService.getCart().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Failed to load cart.', 'error');
      }
    });
  }

  /**
   * Updates quantity for selected cart product.
   * @param productId - Product MongoDB ID.
   * @param quantity - New quantity value.
   * @returns void
   */
  changeQty(productId: string, quantity: number): void {
    if (quantity < 1) {
      return;
    }

    this.cartService.updateQty(productId, quantity).subscribe({
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Unable to update quantity.', 'error');
      }
    });
  }

  /**
   * Removes cart item by product ID.
   * @param productId - Product MongoDB ID.
   * @returns void
   */
  remove(productId: string): void {
    this.cartService.removeItem(productId).subscribe({
      next: () => {
        this.toastService.show('Item removed from cart.', 'success');
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Unable to remove item.', 'error');
      }
    });
  }
}
