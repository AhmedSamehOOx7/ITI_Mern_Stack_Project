import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';
import { RouterLink } from '@angular/router';
import { ToastService } from '../../../core/services/toast.service';

interface DashboardResponse {
  stats: {
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
  };
  recentOrders: Array<{
    _id: string;
    createdAt: string;
    totalPrice: number;
    status: string;
    user?: { name: string };
  }>;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, SpinnerComponent, RouterLink],
  template: `
    <section class="space-y-6">
      <!-- Header -->
      <div class="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl shadow-lg p-8 text-white">
        <h1 class="text-4xl font-bold">Admin Dashboard</h1>
        <p class="text-blue-100">Welcome back! Here's your store overview</p>
      </div>

      <app-spinner [show]="loading()"></app-spinner>

      <!-- Stats Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" *ngIf="!loading() && data()">
        <!-- Total Users Card -->
        <article class="bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <p class="text-gray-600 font-semibold">Total Users</p>
            <div class="bg-blue-100 p-3 rounded-lg">
              <svg class="h-6 w-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM9 12a6 6 0 1112 0v.006H9V12zm0 0h.01M3 20a6 6 0 0112 0v.006H3V20zm0 0h.01"></path>
              </svg>
            </div>
          </div>
          <p class="text-4xl font-bold text-gray-900">{{ data()!.stats.totalUsers }}</p>
          <p class="text-sm text-gray-600 mt-2">Active customers</p>
        </article>

        <!-- Total Products Card -->
        <article class="bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <p class="text-gray-600 font-semibold">Total Products</p>
            <div class="bg-purple-100 p-3 rounded-lg">
              <svg class="h-6 w-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 6H6.28l-.31-1.243A1 1 0 005 4H3z"></path>
              </svg>
            </div>
          </div>
          <p class="text-4xl font-bold text-gray-900">{{ data()!.stats.totalProducts }}</p>
          <p class="text-sm text-gray-600 mt-2">In catalog</p>
        </article>

        <!-- Total Orders Card -->
        <article class="bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <p class="text-gray-600 font-semibold">Total Orders</p>
            <div class="bg-green-100 p-3 rounded-lg">
              <svg class="h-6 w-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
              </svg>
            </div>
          </div>
          <p class="text-4xl font-bold text-gray-900">{{ data()!.stats.totalOrders }}</p>
          <p class="text-sm text-gray-600 mt-2">Completed</p>
        </article>

        <!-- Revenue Card -->
        <article class="bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 p-6">
          <div class="flex items-center justify-between mb-4">
            <p class="text-gray-600 font-semibold">Total Revenue</p>
            <div class="bg-pink-100 p-3 rounded-lg">
              <svg class="h-6 w-6 text-pink-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.16 2.75a.75.75 0 00-.75.75v2.5H4.5a.75.75 0 000 1.5h.75v2.5H4.5a.75.75 0 000 1.5h.75v2.5H4.5a.75.75 0 000 1.5h.75v2.5a.75.75 0 001.5 0v-.75h2.5v.75a.75.75 0 001.5 0v-.75h2.5v.75a.75.75 0 001.5 0v-2.5h.75a.75.75 0 000-1.5h-.75v-2.5h.75a.75.75 0 000-1.5h-.75v-2.5h.75a.75.75 0 000-1.5h-.75v-2.5a.75.75 0 00-1.5 0v.75h-2.5v-.75a.75.75 0 00-1.5 0v.75h-2.5v-.75a.75.75 0 00-.75-.75zM7.5 7.25h5v5h-5v-5z"></path>
              </svg>
            </div>
          </div>
          <p class="text-4xl font-bold text-gray-900">{{ data()!.stats.totalRevenue | currency }}</p>
          <p class="text-sm text-gray-600 mt-2">All time</p>
        </article>
      </div>

      <!-- Recent Orders Table -->
      <div class="bg-white rounded-xl shadow-lg p-6" *ngIf="!loading() && data()">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b-2 border-gray-200 bg-gray-50">
                <th class="text-left py-4 px-4 font-semibold text-gray-700">Order ID</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-700">Customer</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-700">Date</th>
                <th class="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                <th class="text-right py-4 px-4 font-semibold text-gray-700">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let order of data()!.recentOrders" class="border-b border-gray-200 hover:bg-gray-50 transition">
                <td class="py-4 px-4 text-sm font-mono text-gray-900">{{ order._id.slice(0, 8) }}...</td>
                <td class="py-4 px-4 text-gray-900 font-medium">{{ order.user?.name || 'N/A' }}</td>
                <td class="py-4 px-4 text-gray-600 text-sm">{{ order.createdAt | date : 'short' }}</td>
                <td class="py-4 px-4">
                  <span [class]="'px-3 py-1 rounded-full text-xs font-semibold ' + (order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : order.status === 'processing' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800')">
                    {{ order.status | titlecase }}
                  </span>
                </td>
                <td class="py-4 px-4 text-right text-gray-900 font-bold">{{ order.totalPrice | currency }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" *ngIf="!loading() && data()">
        <a routerLink="/admin/products" class="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 px-6 py-4 font-bold text-center flex items-center justify-center gap-2">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 6H6.28l-.31-1.243A1 1 0 005 4H3z"></path>
          </svg>
          Manage Products
        </a>

        <a routerLink="/admin/categories" class="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 px-6 py-4 font-bold text-center flex items-center justify-center gap-2">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM15 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2h-2zM5 13a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM15 13a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2z"></path>
          </svg>
          Manage Categories
        </a>

        <a routerLink="/admin/orders" class="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 px-6 py-4 font-bold text-center flex items-center justify-center gap-2">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
          </svg>
          Manage Orders
        </a>

        <a routerLink="/admin/users" class="bg-gradient-to-br from-pink-600 to-pink-700 text-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 px-6 py-4 font-bold text-center flex items-center justify-center gap-2">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM9 12a6 6 0 1112 0v.006H9V12zm0 0h.01M3 20a6 6 0 0112 0v.006H3V20zm0 0h.01"></path>
          </svg>
          Manage Users
        </a>
      </div>
    </section>
  `
})
export class AdminDashboardComponent implements OnInit {
  public readonly loading = signal(false);
  public readonly data = signal<DashboardResponse | null>(null);

  constructor(private readonly http: HttpClient, private readonly toastService: ToastService) {}

  /**
   * Loads admin dashboard metrics.
   * @returns void
   */
  ngOnInit(): void {
    this.loading.set(true);
    this.http.get<DashboardResponse>(`${environment.apiUrl}/admin/dashboard`).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.data.set(response);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Failed to load dashboard.', 'error');
      }
    });
  }
}
