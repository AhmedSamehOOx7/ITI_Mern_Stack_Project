import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService, Category } from '../../../core/services/category.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { ProductSliderComponent } from '../../../shared/components/product-slider/product-slider.component';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent, ProductSliderComponent, SpinnerComponent, PaginationComponent],
  styles: [
    `
      .page-enter {
        animation: pageEnter 0.5s ease;
      }

      @keyframes pageEnter {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `
  ],
  template: `
    <section class="page-enter space-y-6">
      <!-- Hero Section -->
      <div class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
        <h1 class="text-4xl font-bold mb-2">Our Products</h1>
        <p class="text-blue-100">Discover our premium collection of curated items</p>
      </div>

      <app-product-slider
        *ngIf="!loading() && products().length > 0"
        [products]="products()"
        (addToCart)="onAddToCart($event)"
      ></app-product-slider>

      <!-- Filters & Search -->
      <div class="bg-white rounded-xl shadow-md p-6 backdrop-blur-md">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Search</label>
            <input
              type="text"
              [(ngModel)]="search"
              placeholder="Search products..."
              class="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none transition"
              (keyup.enter)="loadProducts(1)"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Category</label>
            <select [(ngModel)]="category" class="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none transition" (change)="loadProducts(1)">
              <option value="">All Categories</option>
              <option *ngFor="let item of categories()" [value]="item._id">{{ item.name }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
            <select [(ngModel)]="sort" class="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none transition" (change)="loadProducts(1)">
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="top_rated">Top Rated</option>
            </select>
          </div>

          <div class="flex items-end">
            <button class="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg px-6 py-3 hover:shadow-lg hover:scale-105 transition-all duration-200" (click)="loadProducts(1)">
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <!-- Products Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" *ngIf="!loading() && products().length > 0">
        <app-product-card
          *ngFor="let product of products()"
          [product]="product"
          (addToCart)="onAddToCart($event)"
        ></app-product-card>
      </div>

      <!-- Empty State -->
      <div class="text-center py-12" *ngIf="!loading() && products().length === 0">
        <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
        </svg>
        <p class="text-lg text-gray-600">No products found. Try adjusting your filters.</p>
      </div>

      <!-- Pagination -->
      <app-pagination
        [currentPage]="page()"
        [totalPages]="totalPages()"
        (pageChange)="loadProducts($event)"
      ></app-pagination>
    </section>
  `
})
export class ProductsListComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly products = signal<Product[]>([]);
  public readonly categories = signal<Category[]>([]);
  public readonly page = signal(1);
  public readonly totalPages = signal(1);

  public search = '';
  public category = '';
  public sort = 'newest';

  constructor(
    private readonly productService: ProductService,
    private readonly categoryService: CategoryService,
    private readonly cartService: CartService,
    private readonly toastService: ToastService
  ) {}

  /**
   * Loads categories and initial product page.
   * @returns void
   */
  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts(1);
  }

  /**
   * Fetches category options for filter dropdown.
   * @returns void
   */
  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.categories.set(response.categories);
      }
    });
  }

  /**
   * Fetches product list with current filter state.
   * @param page - Pagination page number.
   * @returns void
   */
  loadProducts(page: number): void {
    this.loading.set(true);

    this.productService
      .getAll({
        page,
        limit: 8,
        search: this.search,
        category: this.category,
        sort: this.sort
      })
      .subscribe({
        next: (response) => {
          this.loading.set(false);
          this.products.set(response.products);
          this.page.set(response.pagination.page);
          this.totalPages.set(response.pagination.totalPages || 1);
        },
        error: (error) => {
          this.loading.set(false);
          this.toastService.show(error?.error?.message || 'Failed to load products.', 'error');
        }
      });
  }

  /**
   * Adds selected product to cart.
   * @param product - Product card payload.
   * @returns void
   */
  onAddToCart(product: Product): void {
    this.cartService.addItem(product._id, 1).subscribe({
      next: () => {
        this.toastService.show('Added to cart.', 'success');
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Failed to add to cart.', 'error');
      }
    });
  }
}
