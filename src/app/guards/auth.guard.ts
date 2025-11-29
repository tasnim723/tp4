// src/app/guards/auth.guard.ts

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    // Vérifier le rôle si spécifié dans les données de la route
    const requiredRole = route.data['role'];

    if (requiredRole && !authService.hasRole(requiredRole)) {
      // Rediriger si l'utilisateur n'a pas le bon rôle
      router.navigate(['/unauthorized']);
      return false;
    }

    return true;
  }

  // Rediriger vers la page de connexion
  router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
  return false;
};
