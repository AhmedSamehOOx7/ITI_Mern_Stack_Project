import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, ReactiveFormsModule, FormsModule, SpinnerComponent, RouterLink],
  template: `
    <div *ngIf="loading()" class="flex min-h-[45vh] items-center justify-center">
      <app-spinner [show]="true"></app-spinner>
    </div>

    <section *ngIf="!loading() && product() as item" class="space-y-8">
      <!-- Breadcrumb -->
      <div class="text-sm text-gray-600">
        <a routerLink="/" class="text-blue-600 hover:underline">Products</a>
        <span class="mx-2">/</span>
        <span>{{ item.title }}</span>
      </div>

      <!-- Main Product Section -->
      <div class="grid md:grid-cols-2 gap-8 bg-white rounded-xl shadow-lg p-8">
        <!-- Image Gallery -->
        <div class="flex flex-col gap-4">
          <div class="bg-gray-100 rounded-lg overflow-hidden h-96 flex items-center justify-center">
            <img [src]="item.images[0] || fallbackImage" [alt]="item.title" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
          <div class="flex gap-2">
            <img *ngFor="let img of item.images.slice(0, 3)" [src]="img || fallbackImage" [alt]="item.title" class="h-20 w-20 object-cover rounded-lg cursor-pointer hover:opacity-70 border-2 border-gray-200" />
          </div>
        </div>

        <!-- Product Info -->
        <div class="space-y-6">
          <div>
            <h1 class="text-4xl font-bold text-gray-900 mb-2">{{ item.title }}</h1>
            <div class="flex items-center gap-2">
              <span class="text-yellow-500 text-lg font-semibold">★ {{ item.averageRating | number: '1.1-1' }} / 5</span>
              <span class="text-gray-600 text-sm">({{ item.ratings.length }} reviews)</span>
            </div>
          </div>

          <p class="text-gray-600 text-lg leading-relaxed">{{ item.description }}</p>

          <!-- Price & Stock -->
          <div class="border-t-2 border-b-2 border-gray-200 py-4 space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-gray-700 font-semibold">Price:</span>
              <span class="text-4xl font-bold text-blue-600">{{ item.price | currency }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-700 font-semibold">Stock:</span>
              <span [class]="'text-lg font-semibold ' + (item.stock > 0 ? 'text-green-600' : 'text-red-600')">
                {{ item.stock > 0 ? item.stock + ' Available' : 'Out of Stock' }}
              </span>
            </div>
          </div>

          <!-- Add to Cart -->
          <div class="flex gap-4 items-center bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <div class="flex items-center border-2 border-gray-300 rounded-lg">
              <button 
                class="px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
                (click)="decrementQuantity()" 
                [disabled]="quantity <= 1"
              >-</button>
              <input 
                type="number" 
                [value]="quantity" 
                (input)="onQuantityInput($event, item.stock)"
                class="w-16 text-center py-2 border-l-2 border-r-2 border-gray-300 focus:outline-none" 
              />
              <button 
                class="px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
                (click)="incrementQuantity(item.stock)"
                [disabled]="quantity >= item.stock"
              >+</button>
            </div>
            <button 
              [disabled]="item.stock === 0 || addingToCart()"
              class="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              (click)="addToCart(item)"
            >
              {{ addingToCart() ? 'Adding...' : item.stock === 0 ? 'Out of Stock' : 'Add to Cart' }}
            </button>
          </div>

          <!-- Category Badge -->
          <div class="space-y-2">
            <span class="text-sm font-semibold text-gray-700">Category:</span>
            <span class="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
              {{ getCategoryName(item.category) }}
            </span>
          </div>
        </div>
      </div>

      <!-- Reviews Section -->
      <div class="bg-white rounded-xl shadow-lg p-8 space-y-6">
        <h2 class="text-3xl font-bold text-gray-900">Customer Reviews</h2>

        <!-- Reviews List -->
        <div class="space-y-4" *ngIf="item.ratings.length > 0; else noReviews">
          <article *ngFor="let entry of item.ratings" class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
            <div class="flex justify-between items-start mb-2">
              <div>
                <p class="font-semibold text-gray-900">{{ getReviewerName(entry.user) }}</p>
                <p class="text-sm text-gray-600">Verified Purchase</p>
              </div>
              <span class="text-yellow-500 font-semibold">★ {{ entry.rating }}/5</span>
            </div>
            <p class="text-gray-700">{{ entry.review }}</p>
          </article>
        </div>

        <!-- No Reviews -->
        <ng-template #noReviews>
          <p class="text-center text-gray-600 py-8">No reviews yet. Be the first to review this product!</p>
        </ng-template>

        <!-- Write Review Form -->
        <form *ngIf="authService.isLoggedIn()" [formGroup]="reviewForm" (ngSubmit)="submitReview()" class="border-t pt-6 space-y-4">
          <h3 class="font-bold text-lg text-gray-900">Write a Review</h3>
          
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
            <select formControlName="rating" class="w-full border-2 border-gray-200 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none">
              <option [ngValue]="null">Select rating</option>
              <option *ngFor="let star of [1, 2, 3, 4, 5]" [ngValue]="star">★ {{ star }} Star{{ star > 1 ? 's' : '' }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Your Review</label>
            <textarea 
              formControlName="review" 
              rows="4" 
              placeholder="Share your experience with this product..."
              class="w-full border-2 border-gray-200 rounded-lg px-4 py-2 focus:border-blue-500 focus:outline-none"
            ></textarea>
          </div>

          <button 
            type="submit"
            [disabled]="reviewForm.invalid || submittingReview()"
            class="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ submittingReview() ? 'Submitting...' : 'Submit Review' }}
          </button>
        </form>

        <!-- Login Prompt -->
        <div *ngIf="!authService.isLoggedIn()" class="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
          <p class="text-gray-700">
            <a routerLink="/auth/login" class="text-blue-600 font-semibold hover:underline">Sign in</a>
            to write a review
          </p>
        </div>
      </div>
    </section>
  `
})
export class ProductDetailComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly addingToCart = signal(false);
  public readonly submittingReview = signal(false);
  public readonly product = signal<Product | null>(null);
  public quantity = 1;
  public readonly fallbackImage = 'https://placehold.co/600x400?text=Product';

  public readonly reviewForm = this.formBuilder.group({
    rating: [null as number | null, [Validators.required]],
    review: ['', [Validators.required, Validators.minLength(3)]]
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    public readonly authService: AuthService,
    private readonly toastService: ToastService,
    private readonly formBuilder: FormBuilder
  ) {}

  /**
   * Loads product details from route ID.
   * @returns void
   */
  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const productId = params.get('id');
      if (!productId) {
        return;
      }

      this.quantity = 1;
      this.loadProduct(productId);
    });
  }

  /**
   * Fetches one product by ID and stores it in component state.
   * @param id - Product MongoDB ID.
   * @returns void
   */
  loadProduct(id: string): void {
    this.loading.set(true);
    this.productService
      .getById(id)
      .pipe(
        finalize(() => {
          this.loading.set(false);
        })
      )
      .subscribe({
      next: (response) => {
        this.product.set(response.product);
        this.quantity = response.product.stock > 0 ? 1 : 0;
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Unable to load product.', 'error');
      }
      });
  }

  /**
   * Adds current product with selected quantity to cart.
   * @param product - Product object currently viewed.
   * @returns void
   */
  addToCart(product: Product): void {
    if (this.addingToCart()) {
      return;
    }

    const safeQuantity = Math.max(1, Math.min(this.quantity, product.stock));
    this.addingToCart.set(true);

    this.cartService
      .addItem(product._id, safeQuantity)
      .pipe(
        finalize(() => {
          this.addingToCart.set(false);
        })
      )
      .subscribe({
        next: () => {
          this.toastService.show('Item added to cart.', 'success');
        },
        error: (error) => {
          this.toastService.show(error?.error?.message || 'Failed to add product.', 'error');
        }
      });
  }

  /**
   * Submits product review from logged-in user.
   * @returns void
   */
  submitReview(): void {
    if (!this.product() || this.submittingReview()) {
      return;
    }

    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      this.toastService.show('Please select rating and write a review.', 'error');
      return;
    }

    const payload = this.reviewForm.getRawValue();
    const rating = Number(payload.rating);
    const reviewText = payload.review?.trim() ?? '';

    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || reviewText.length < 3) {
      this.toastService.show('Please provide a valid rating and review.', 'error');
      return;
    }

    this.submittingReview.set(true);
    this.productService
      .addReview(this.product()!._id, { rating, review: reviewText })
      .pipe(
        finalize(() => {
          this.submittingReview.set(false);
        })
      )
      .subscribe({
        next: () => {
          this.toastService.show('Review submitted.', 'success');
          this.reviewForm.reset({ rating: null, review: '' });
          this.loadProduct(this.product()!._id);
        },
        error: (error) => {
          const validationError = error?.error?.errors?.[0]?.message;
          this.toastService.show(validationError || error?.error?.message || 'Failed to submit review.', 'error');
        }
      });
  }

  /**
   * Maps review user object/string to visible reviewer name.
   * @param user - Review user field from API.
   * @returns Reviewer display name.
   */
  getReviewerName(user: string | { _id: string; name: string } | null | undefined): string {
    if (!user) {
      return 'Customer';
    }

    return typeof user === 'string' ? 'Customer' : user.name;
  }

  /**
   * Decreases quantity by one and keeps minimum at 1.
   * @returns void
   */
  decrementQuantity(): void {
    this.quantity = Math.max(1, this.quantity - 1);
  }

  /**
   * Increases quantity by one and keeps it under stock limit.
   * @param stock - Maximum stock available for selected product.
   * @returns void
   */
  incrementQuantity(stock: number): void {
    this.quantity = Math.min(stock, this.quantity + 1);
  }

  /**
   * Updates quantity from input change with safe bounds.
   * @param event - Input change event from quantity field.
   * @param stock - Maximum stock available for selected product.
   * @returns void
   */
  onQuantityInput(event: Event, stock: number): void {
    const target = event.target as HTMLInputElement;
    const parsedValue = Number(target.value);
    const safeValue = Number.isFinite(parsedValue) ? parsedValue : 1;
    this.quantity = Math.max(1, Math.min(safeValue, stock));
  }

  /**
   * Maps category field to display name for string/object payloads.
   * @param category - Category value from product payload.
   * @returns Human-readable category name.
   */
  getCategoryName(category: string | { _id: string; name: string; description?: string } | undefined): string {
    if (!category) {
      return 'Uncategorized';
    }

    return typeof category === 'string' ? category : category.name;
  }
}
