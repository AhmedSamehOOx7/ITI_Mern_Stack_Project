import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService, Category } from '../../../core/services/category.service';
import { Product } from '../../../core/models/product.model';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, SpinnerComponent, PaginationComponent],
  template: `
    <section class="space-y-6">
      <div class="rounded-xl bg-gradient-to-r from-violet-700 via-fuchsia-700 to-pink-700 p-8 text-white shadow-lg">
        <h1 class="text-3xl font-bold">Products Management</h1>
        <p class="text-fuchsia-100">Create, edit, and publish products</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()" class="grid gap-4 rounded-xl bg-white p-6 shadow-lg md:grid-cols-2">
        <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-fuchsia-500 focus:outline-none" placeholder="Title" formControlName="title" />
        <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-fuchsia-500 focus:outline-none" placeholder="Price" type="number" formControlName="price" />
        <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-fuchsia-500 focus:outline-none" placeholder="Stock" type="number" formControlName="stock" />
        <select class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-fuchsia-500 focus:outline-none" formControlName="category">
          <option value="">Select category</option>
          <option *ngFor="let cat of categories()" [value]="cat._id">{{ cat.name }}</option>
        </select>
        <textarea class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-fuchsia-500 focus:outline-none md:col-span-2" rows="3" placeholder="Description" formControlName="description"></textarea>
        <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-fuchsia-500 focus:outline-none md:col-span-2" placeholder="Image URLs comma-separated" formControlName="images" />
        <button class="rounded-lg bg-gradient-to-r from-violet-700 to-fuchsia-700 px-5 py-3 font-semibold text-white shadow md:col-span-2 hover:shadow-lg">
          {{ editingId() ? 'Update Product' : 'Add Product' }}
        </button>
      </form>

      <app-spinner [show]="loading()"></app-spinner>

      <div class="overflow-x-auto rounded-xl bg-white p-5 shadow-lg" *ngIf="!loading()">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b-2 border-gray-200 bg-gray-50 text-left">
              <th class="px-3 py-3 font-semibold text-gray-700">Title</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Price</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Stock</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Active</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products()" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="px-3 py-3 font-medium text-gray-900">{{ product.title }}</td>
              <td class="px-3 py-3 text-gray-700">{{ product.price | currency }}</td>
              <td class="px-3 py-3 text-gray-700">{{ product.stock }}</td>
              <td class="px-3 py-3">
                <span class="rounded-full px-2 py-1 text-xs font-semibold"
                  [class.bg-green-100]="product.isActive"
                  [class.text-green-800]="product.isActive"
                  [class.bg-gray-100]="!product.isActive"
                  [class.text-gray-700]="!product.isActive"
                >{{ product.isActive ? 'Yes' : 'No' }}</span>
              </td>
              <td class="px-3 py-3">
                <div class="flex flex-wrap gap-2">
                  <button class="rounded-lg bg-blue-50 px-3 py-1.5 text-blue-700 hover:bg-blue-100" (click)="edit(product)">Edit</button>
                  <button class="rounded-lg bg-purple-50 px-3 py-1.5 text-purple-700 hover:bg-purple-100" (click)="toggleActive(product)">Toggle Active</button>
                  <button class="rounded-lg bg-red-50 px-3 py-1.5 text-red-700 hover:bg-red-100" (click)="remove(product._id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <app-pagination [currentPage]="page()" [totalPages]="totalPages()" (pageChange)="load($event)"></app-pagination>
      </div>
    </section>
  `
})
export class AdminProductsComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly products = signal<Product[]>([]);
  public readonly categories = signal<Category[]>([]);
  public readonly editingId = signal<string | null>(null);
  public readonly page = signal(1);
  public readonly totalPages = signal(1);

  public readonly form = this.formBuilder.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    category: ['', [Validators.required]],
    images: ['']
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly productService: ProductService,
    private readonly categoryService: CategoryService,
    private readonly toastService: ToastService
  ) {}

  /**
   * Loads category options and first page of products.
   * @returns void
   */
  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response.categories)
    });
    this.load(1);
  }

  /**
   * Loads paginated product data for admin table.
   * @param page - Page number to fetch.
   * @returns void
   */
  load(page: number): void {
    this.loading.set(true);
    this.productService.getAll({ page, limit: 10 }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.products.set(response.products);
        this.page.set(response.pagination.page);
        this.totalPages.set(response.pagination.totalPages || 1);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Unable to load products.', 'error');
      }
    });
  }

  /**
   * Handles create or update product submission.
   * @returns void
   */
  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const payload = {
      title: values.title!,
      description: values.description!,
      price: Number(values.price),
      stock: Number(values.stock),
      category: values.category!,
      images: values.images ? values.images.split(',').map((item) => item.trim()) : []
    };

    const request$ = this.editingId()
      ? this.productService.update(this.editingId()!, payload)
      : this.productService.create(payload);

    request$.subscribe({
      next: () => {
        this.toastService.show(this.editingId() ? 'Product updated.' : 'Product created.', 'success');
        this.form.reset({ title: '', description: '', price: 0, stock: 0, category: '', images: '' });
        this.editingId.set(null);
        this.load(this.page());
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Save failed.', 'error');
      }
    });
  }

  /**
   * Prefills form for editing selected product.
   * @param product - Product row selected for edit.
   * @returns void
   */
  edit(product: Product): void {
    this.editingId.set(product._id);
    this.form.patchValue({
      title: product.title,
      description: product.description,
      price: product.price,
      stock: product.stock,
      category: typeof product.category === 'string' ? product.category : product.category._id,
      images: product.images.join(', ')
    });
  }

  /**
   * Toggles product active state.
   * @param product - Product to toggle.
   * @returns void
   */
  toggleActive(product: Product): void {
    this.productService.update(product._id, { isActive: !product.isActive }).subscribe({
      next: () => {
        this.toastService.show('Product status updated.', 'success');
        this.load(this.page());
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Toggle failed.', 'error');
      }
    });
  }

  /**
   * Deletes product after confirmation.
   * @param id - Product MongoDB ID.
   * @returns void
   */
  remove(id: string): void {
    if (!confirm('Delete this product?')) {
      return;
    }

    this.productService.delete(id).subscribe({
      next: () => {
        this.toastService.show('Product deleted.', 'success');
        this.load(this.page());
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Delete failed.', 'error');
      }
    });
  }
}
