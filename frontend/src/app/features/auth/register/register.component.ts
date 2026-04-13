import { Component, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink, SpinnerComponent],
  styles: [
    `
      .auth-fade {
        animation: authFade 0.5s ease;
      }

      .auth-card {
        animation: cardRise 0.45s ease;
      }

      @keyframes authFade {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes cardRise {
        from { opacity: 0; transform: translateY(14px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `
  ],
  template: `
    <section class="auth-fade flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div class="auth-card w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 class="text-center text-2xl font-bold text-gray-900">Sign Up</h1>
        <p class="mt-2 text-center text-sm text-gray-600">Create your account</p>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="mt-6 space-y-4">
          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="text"
              placeholder="John Doe"
              formControlName="name"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="email"
              placeholder="you@example.com"
              formControlName="email"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="password"
              placeholder="••••••••"
              formControlName="password"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Confirm Password</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="password"
              placeholder="••••••••"
              formControlName="confirmPassword"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Account Type</label>
            <select
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              formControlName="role"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div *ngIf="isAdminRole()">
            <label class="mb-1 block text-sm font-medium text-gray-700">Admin Invite Code</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="text"
              placeholder="Enter admin code"
              formControlName="adminCode"
            />
          </div>

          <p class="text-xs text-red-600" *ngIf="form.controls.confirmPassword.touched && passwordMismatch()">
            Passwords do not match.
          </p>
          <p class="text-xs text-red-600" *ngIf="adminCodeInvalid()">
            Admin code is required for admin signup.
          </p>

          <button
            type="submit"
            class="w-full rounded-lg bg-violet-600 px-4 py-2.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="loading() || form.invalid || passwordMismatch() || adminCodeInvalid()"
          >
            {{ loading() ? 'Creating Account...' : 'Create Account' }}
          </button>
        </form>

        <app-spinner [show]="loading()"></app-spinner>

        <p class="mt-5 text-center text-sm text-gray-600">
          Already registered?
          <a routerLink="/auth/login" class="font-semibold text-violet-700 hover:underline">Login</a>
        </p>
      </div>
    </section>
  `
})
export class RegisterComponent {
  public readonly loading = signal(false);

  public readonly form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
    role: ['user' as 'user' | 'admin', [Validators.required]],
    adminCode: ['']
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly toastService: ToastService,
    private readonly router: Router
  ) {}

  /**
   * Checks if password and confirm password differ.
   * @returns True if passwords mismatch.
   */
  passwordMismatch(): boolean {
    const { password, confirmPassword } = this.form.getRawValue();
    return !!password && !!confirmPassword && password !== confirmPassword;
  }

  /**
   * Returns true when selected role is admin.
   * @returns boolean
   */
  isAdminRole(): boolean {
    return this.form.controls.role.value === 'admin';
  }

  /**
   * Returns true when admin role is selected and code is missing.
   * @returns boolean
   */
  adminCodeInvalid(): boolean {
    return this.isAdminRole() && !this.form.controls.adminCode.value?.trim();
  }

  /**
   * Submits register form and redirects to login on success.
   * @returns void
   */
  onSubmit(): void {
    if (this.form.invalid || this.passwordMismatch() || this.adminCodeInvalid()) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    const { name, email, password, role, adminCode } = this.form.getRawValue();

    this.authService
      .register({
        name: name!,
        email: email!,
        password: password!,
        role: (role as 'user' | 'admin') || 'user',
        adminCode: this.isAdminRole() ? adminCode?.trim() || undefined : undefined
      })
      .subscribe({
      next: () => {
        this.loading.set(false);
        this.toastService.show('Account created successfully. Please login.', 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        this.loading.set(false);
        this.toastService.show(error?.error?.message || 'Registration failed.', 'error');
      }
      });
  }
}
