import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../services/auth.service';

/**
 * Guard that allows navigation only for authenticated users.
 * @returns True when user is logged in; otherwise redirects to login and returns false.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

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
  return false;
};
