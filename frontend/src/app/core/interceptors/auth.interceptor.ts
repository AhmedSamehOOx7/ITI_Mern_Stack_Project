import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../services/auth.service';

/**
 * Adds Authorization header to outgoing HTTP requests and retries once on expired token.
 * @param req - Original HTTP request.
 * @param next - Next HTTP handler.
 * @returns Observable for HTTP event stream.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  // Skip retry logic only for refresh endpoint to prevent infinite loops
  const isRefreshEndpoint = req.url.includes('/auth/refresh');

  if (isRefreshEndpoint) {
    return next(req);
  }

  const authorizedRequest = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authorizedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401) {
        return throwError(() => error);
      }

      // Only retry once: check if we already attempted refresh
      const isRetry = req.headers.has('X-Retry-Auth');
      if (isRetry) {
        authService.clearSession();
        if (!Swal.isVisible()) {
          void Swal.fire({
            icon: 'warning',
            title: 'Authentication Required',
            text: 'Please login first.',
            confirmButtonText: 'Go to Login',
            confirmButtonColor: '#7c3aed'
          });
        }
        router.navigate(['/auth/login']);
        return throwError(() => error);
      }

      return authService.refreshToken().pipe(
        switchMap((response) => {
          const retryRequest = req.clone({
            setHeaders: { Authorization: `Bearer ${response.token}`, 'X-Retry-Auth': 'true' }
          });
          return next(retryRequest);
        }),
        catchError((refreshError) => {
          authService.clearSession();
          if (!Swal.isVisible()) {
            void Swal.fire({
              icon: 'warning',
              title: 'Authentication Required',
              text: 'Please login first.',
              confirmButtonText: 'Go to Login',
              confirmButtonColor: '#7c3aed'
            });
          }
          router.navigate(['/auth/login']);
          return throwError(() => refreshError);
        })
      );
    })
  );
};
