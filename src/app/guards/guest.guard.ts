import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * GuestGuard prevents already-authenticated users from re-entering Login or Register pages.
 */
export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    const role = authService.userRole();
    if (role === 'ADMIN') {
      return router.createUrlTree(['/admin/dashboard']);
    }
    return router.createUrlTree(['/user/dashboard']);
  }

  return true;
};
