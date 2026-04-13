import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService, Category } from '../../../core/services/category.service';
import { ToastService } from '../../../core/services/toast.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SpinnerComponent],
  template: `
    <section class="space-y-6">
      <div class="rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-8 text-white shadow-lg">
        <h1 class="text-3xl font-bold">Categories Management</h1>
        <p class="text-cyan-100">Create and organize product categories</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="save()" class="grid gap-4 rounded-xl bg-white p-6 shadow-lg md:grid-cols-2">
        <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-emerald-500 focus:outline-none" placeholder="Name" formControlName="name" />
        <input class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-emerald-500 focus:outline-none" placeholder="Image URL" formControlName="image" />
        <textarea class="rounded-lg border-2 border-gray-200 px-4 py-3 focus:border-emerald-500 focus:outline-none md:col-span-2" rows="3" placeholder="Description" formControlName="description"></textarea>
        <button class="rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 font-semibold text-white shadow md:col-span-2 hover:shadow-lg">
          {{ editingId() ? 'Update Category' : 'Add Category' }}
        </button>
      </form>

      <app-spinner [show]="loading()"></app-spinner>

      <div class="overflow-x-auto rounded-xl bg-white p-5 shadow-lg" *ngIf="!loading()">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b-2 border-gray-200 bg-gray-50 text-left">
              <th class="px-3 py-3 font-semibold text-gray-700">Name</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Description</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let category of categories()" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="px-3 py-3 font-medium text-gray-900">{{ category.name }}</td>
              <td class="px-3 py-3 text-gray-700">{{ category.description }}</td>
              <td class="px-3 py-3">
                <div class="flex gap-2">
                  <button class="rounded-lg bg-blue-50 px-3 py-1.5 text-blue-700 hover:bg-blue-100" (click)="edit(category)">Edit</button>
                  <button class="rounded-lg bg-red-50 px-3 py-1.5 text-red-700 hover:bg-red-100" (click)="remove(category._id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class AdminCategoriesComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly categories = signal<Category[]>([]);
  public readonly editingId = signal<string | null>(null);

  public readonly form = this.formBuilder.group({
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    image: ['', [Validators.required]]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly categoryService: CategoryService,
    private readonly toastService: ToastService
  ) {}

  /**
   * Loads category data for admin table.
   * @returns void
   */
  ngOnInit(): void {
    this.load();
  }

  /**
   * Fetches all categories.
   * @returns void
   */
  load(): void {
    this.loading.set(true);
    this.categoryService.getAll().subscribe({
      next: (response) => {
        this.loading.set(false);
        this.categories.set(response.categories);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Failed to load categories.', 'error');
      }
    });
  }

  /**
   * Creates or updates category record.
   * @returns void
   */
  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const payload = {
      name: values.name || '',
      description: values.description || '',
      image: values.image || ''
    };
    const request$ = this.editingId()
      ? this.categoryService.update(this.editingId()!, payload)
      : this.categoryService.create(payload);

    request$.subscribe({
      next: () => {
        this.toastService.show(this.editingId() ? 'Category updated.' : 'Category created.', 'success');
        this.editingId.set(null);
        this.form.reset({ name: '', description: '', image: '' });
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Save failed.', 'error');
      }
    });
  }

  /**
   * Prefills category form for edit mode.
   * @param category - Category to edit.
   * @returns void
   */
  edit(category: Category): void {
    this.editingId.set(category._id);
    this.form.patchValue({
      name: category.name,
      description: category.description,
      image: category.image
    });
  }

  /**
   * Deletes category after confirmation.
   * @param id - Category MongoDB ID.
   * @returns void
   */
  remove(id: string): void {
    if (!confirm('Delete this category?')) {
      return;
    }

    this.categoryService.delete(id).subscribe({
      next: () => {
        this.toastService.show('Category deleted.', 'success');
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Delete failed.', 'error');
      }
    });
  }
}
