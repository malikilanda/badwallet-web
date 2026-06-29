import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const requiredRole = route.data?.['role'];
  const currentRole = localStorage.getItem('role');

  if (!currentRole) {
    router.navigate(['/']);
    return false;
  }

  if (requiredRole && currentRole !== requiredRole) {
    router.navigate(['/']);
    return false;
  }

  return true;
};