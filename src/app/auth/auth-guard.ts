import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';
import { inject } from '@angular/core';

// sin sesion manda al login
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if(auth.isAuthenticated()) {
    return true;
  }
  return router.parseUrl('/login');
};

// con sesion manda al panel
export const guestGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  if(!auth.isAuthenticated()) {
    return true;
  }
  return router.parseUrl('/panel');
}
