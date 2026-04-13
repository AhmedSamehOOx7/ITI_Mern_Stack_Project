import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, TruncatePipe, NgIf],
  template: `
    <article class="bg-white rounded-lg shadow hover:shadow-md transition p-4 flex flex-col gap-3">
      <img
        [src]="product.images[0] || fallbackImage"
        [alt]="product.title"
        class="w-full h-44 object-cover rounded"
      />
      <h3 class="font-semibold text-lg text-gray-800">{{ product.title }}</h3>
      <p class="text-gray-600 text-sm">{{ product.description | truncate : 90 }}</p>
      <div class="flex justify-between items-center">
        <span class="text-accent font-bold">{{ product.price | currency }}</span>
        <span class="text-yellow-500 text-sm">★ {{ product.averageRating || 0 }}</span>
      </div>
      <div class="flex gap-2 mt-auto">
        <a [routerLink]="['/products', product._id]" class="flex-1 text-center border border-gray-300 rounded px-3 py-2">
          Details
        </a>
        <button
          class="flex-1 bg-accent text-white rounded px-3 py-2 disabled:opacity-60"
          [disabled]="product.stock === 0"
          (click)="addToCart.emit(product)"
        >
          {{ product.stock === 0 ? 'Out of stock' : 'Add to cart' }}
        </button>
      </div>
    </article>
  `
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  public readonly fallbackImage = 'https://placehold.co/600x400?text=Product';
}
