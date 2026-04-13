import { Component, computed, effect } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf],
  template: `
    <header class="sticky top-0 z-50 border-b border-fuchsia-300/25 bg-gradient-to-r from-violet-950 via-fuchsia-900 to-cyan-900 text-white shadow-2xl backdrop-blur-md">
      <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
        <a routerLink="/" class="group flex items-center gap-2 text-2xl font-black tracking-tight">
          <span class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-400 to-cyan-400 text-sm text-slate-900 shadow-lg transition group-hover:scale-105">S</span>
          <span>Shop<span class="text-cyan-300">Hub</span></span>
        </a>

        <nav class="flex flex-wrap items-center gap-2 text-sm md:gap-3 md:text-base">
          <a routerLink="/" class="rounded-xl px-3 py-2 text-fuchsia-100 transition hover:bg-white/15 hover:text-white">Products</a>

          <a routerLink="/contact" class="rounded-xl px-3 py-2 text-fuchsia-100 transition hover:bg-white/15 hover:text-white">Contact Us</a>

          <a *ngIf="authService.isLoggedIn()" routerLink="/my-orders" class="rounded-xl px-3 py-2 text-fuchsia-100 transition hover:bg-white/15 hover:text-white">My Orders</a>

          <a *ngIf="authService.isAdmin()" routerLink="/admin/dashboard" class="rounded-xl bg-violet-300/20 px-3 py-2 text-violet-100 transition hover:bg-violet-300/35">
            Admin Dashboard
          </a>

          <a *ngIf="authService.isAdmin()" routerLink="/admin/users" class="rounded-xl bg-cyan-300/20 px-3 py-2 text-cyan-100 transition hover:bg-cyan-300/35">
            Manage Users
          </a>

          <a *ngIf="!authService.isLoggedIn()" routerLink="/auth/login" class="rounded-xl px-3 py-2 text-fuchsia-100 transition hover:bg-white/15 hover:text-white">Login</a>

          <a *ngIf="!authService.isLoggedIn()" routerLink="/auth/register" class="rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-500 px-4 py-2 font-semibold text-slate-900 shadow-md transition hover:brightness-110">
            Register
          </a>

          <button *ngIf="authService.isLoggedIn()" (click)="onLogout()" class="rounded-xl bg-rose-500/90 px-4 py-2 font-semibold text-white shadow-md transition hover:bg-rose-500">
            Logout
          </button>

          <a
            *ngIf="authService.isLoggedIn()"
            routerLink="/cart"
            aria-label="Open cart"
            class="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/40 bg-cyan-300/15 text-cyan-100 shadow-md transition hover:scale-105 hover:bg-cyan-300/30 hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5" aria-hidden="true">
              <circle cx="9" cy="20" r="1"></circle>
              <circle cx="18" cy="20" r="1"></circle>
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 7H7"></path>
            </svg>

            <span
              *ngIf="cartCount() > 0"
              class="absolute -right-1.5 -top-1.5 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-300 px-1.5 text-[11px] font-black text-slate-900"
            >
              {{ cartCount() }}
            </span>
          </a>
        </nav>
      </div>
    </header>
  `
})
export class NavbarComponent {
  public readonly cartCount = computed(() =>
    this.cartService
      .cart()
      .items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
  );

  constructor(
    public readonly authService: AuthService,
    private readonly cartService: CartService,
    private readonly toastService: ToastService,
    private readonly router: Router
  ) {
    effect(() => {
      if (this.authService.isAuthenticated()) {
        this.cartService.getCart().subscribe({
          error: () => {
            this.cartService.localCartSync({ items: [], totalPrice: 0 });
          }
        });
        return;
      }

      this.cartService.localCartSync({ items: [], totalPrice: 0 });
    });
  }

  /**
   * Logs out active user and navigates to login page.
   * @returns void
   */
  onLogout(): void {
    const isAdmin = this.authService.isAdmin();

    this.authService.logout().subscribe({
      next: () => {
        this.toastService.show('Logged out successfully.', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: () => {
        if (isAdmin) {
          this.authService.clearSession();
          this.toastService.show('Admin logged out locally.', 'success');
          this.router.navigate(['/auth/login']);
          return;
        }

        this.toastService.show('Logout failed. Please try again to remove your account.', 'error');
      }
    });
  }
}
