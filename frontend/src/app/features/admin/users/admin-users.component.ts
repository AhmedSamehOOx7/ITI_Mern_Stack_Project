import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { User } from '../../../core/models/user.model';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { ToastService } from '../../../core/services/toast.service';

interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, DatePipe, SpinnerComponent],
  template: `
    <section class="space-y-6">
      <div class="rounded-xl bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 p-8 text-white shadow-lg">
        <h1 class="text-3xl font-bold">Users Management</h1>
        <p class="text-cyan-100">Manage users with quick order access</p>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <!-- Users Table -->
      <div class="overflow-x-auto rounded-xl bg-white p-5 shadow-lg" *ngIf="!loading() && users().length > 0">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b-2 border-gray-200 bg-gray-50 text-left">
              <th class="px-3 py-3 font-semibold text-gray-700">Name</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Email</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Role</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Created</th>
              <th class="px-3 py-3 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users()" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="px-3 py-3 font-medium text-gray-900">{{ user.name }}</td>
              <td class="px-3 py-3 text-gray-700">{{ user.email }}</td>
              <td class="px-3 py-3">
                <span class="rounded-full px-2 py-1 text-xs font-semibold"
                  [class.bg-purple-100]="user.role === 'admin'"
                  [class.text-purple-800]="user.role === 'admin'"
                  [class.bg-slate-100]="user.role !== 'admin'"
                  [class.text-slate-700]="user.role !== 'admin'"
                >{{ user.role | titlecase }}</span>
              </td>
              <td class="px-3 py-3 text-gray-600">{{ user.createdAt | date : 'shortDate' }}</td>
              <td class="px-3 py-3">
                <div class="flex flex-wrap gap-2">
                  <button class="rounded-lg bg-indigo-50 px-3 py-1.5 text-indigo-700 transition hover:bg-indigo-100" (click)="goToUserOrders(user.id)" *ngIf="user.role !== 'admin'">User Orders</button>
                  <button class="rounded-lg bg-red-50 px-3 py-1.5 text-red-700 transition hover:bg-red-100" (click)="remove(user.id)" *ngIf="user.role !== 'admin'">Delete</button>
                  <span class="rounded-lg bg-purple-50 px-3 py-1.5 text-purple-700" *ngIf="user.role === 'admin'">Primary Admin</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `
})
export class AdminUsersComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly users = signal<User[]>([]);

  constructor(
    private readonly http: HttpClient,
    private readonly toastService: ToastService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.http.get<UsersResponse>(`${environment.apiUrl}/admin/users?page=1&limit=50`).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.users.set(
          response.users.map((user) => ({
            ...user,
            id: (user as unknown as { _id?: string })._id || user.id
          }))
        );
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Failed to load users.', 'error');
      }
    });
  }

  goToUserOrders(userId: string): void {
    this.router.navigate(['/admin/orders'], { queryParams: { userId } });
  }

  remove(id: string): void {
    if (!confirm('Delete this user?')) {
      return;
    }

    this.http.delete(`${environment.apiUrl}/admin/users/${id}`).subscribe({
      next: () => {
        this.toastService.show('User deleted.', 'success');
        this.load();
      },
      error: (error) => {
        this.toastService.show(error?.error?.message || 'Delete failed.', 'error');
      }
    });
  }
}
