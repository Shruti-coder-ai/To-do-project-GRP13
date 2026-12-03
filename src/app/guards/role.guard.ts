import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

/**
 * RoleGuard restricts routes to specific user roles ('USER' or 'ADMIN').
 */
export const roleGuard = (expectedRole: UserRole): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      return router.createUrlTree(['/login']);
    }

    const currentRole = authService.userRole();

    if (currentRole === expectedRole) {
      return true;
    }

    // Role mismatch: redirect to the appropriate dashboard
    if (currentRole === 'ADMIN') {
      return router.createUrlTree(['/admin/dashboard']);
    }

    return router.createUrlTree(['/user/dashboard']);
  };
};
