import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { SpinnerComponent } from '../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-login',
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
        <h1 class="text-center text-2xl font-bold text-gray-900">Sign In</h1>
        <p class="mt-2 text-center text-sm text-gray-600">Enter your account details</p>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="mt-6 space-y-4">
          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="email"
              formControlName="email"
              placeholder="you@example.com"
            />
            <p class="mt-1 text-xs text-red-600" *ngIf="form.controls.email.touched && form.controls.email.invalid">
              Please enter a valid email.
            </p>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-gray-700">Password</label>
            <input
              class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none ring-violet-300 transition focus:ring-2"
              type="password"
              formControlName="password"
              placeholder="••••••••"
            />
            <p class="mt-1 text-xs text-red-600" *ngIf="form.controls.password.touched && form.controls.password.invalid">
              Password is required.
            </p>
          </div>

          <button
            type="submit"
            class="w-full rounded-lg bg-violet-600 px-4 py-2.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
            [disabled]="loading() || form.invalid"
          >
            {{ loading() ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <app-spinner [show]="loading()"></app-spinner>

        <p class="mt-5 text-center text-sm text-gray-600">
          Don’t have an account?
          <a routerLink="/auth/register" class="font-semibold text-violet-700 hover:underline">Sign up</a>
        </p>
      </div>
    </section>
  `
})
export class LoginComponent {
  public readonly loading = signal(false);

  public readonly form = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly toastService: ToastService,
    private readonly router: Router
  ) {}

  /**
   * Submits login form and routes based on user role.
   * @returns void
   */
  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    this.authService.login(this.form.getRawValue() as { email: string; password: string }).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.toastService.show('Welcome back!', 'success');
        this.router.navigate([response.user.role === 'admin' ? '/admin/dashboard' : '/']);
      },
      error: (error) => {
        this.loading.set(false);
        const message = error?.error?.message || 'Login failed.';
        if (String(message).toLowerCase().includes('incorrect email or password')) {
          void Swal.fire({
            icon: 'error',
            title: 'Incorrect Email or Password',
            text: 'Please check your credentials and try again.',
            confirmButtonText: 'Try Again',
            confirmButtonColor: '#7c3aed'
          });
          return;
        }

        void Swal.fire({
          icon: 'error',
          title: 'Login failed',
          text: message,
          confirmButtonColor: '#7c3aed'
        });
      }
    });
  }
}
