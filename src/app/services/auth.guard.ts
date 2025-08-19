import { CanActivateFn,Router } from '@angular/router';
import { inject } from '@angular/core';

// pour proteger les routes
// on utilise un guard qui va vérifier si l'utilisateur est authentifié

export const authGuard: CanActivateFn = (route, state) => {
  
  const router = inject(Router);
  const token = localStorage.getItem('token');
  if (token) {
    return true;
  }

  // si l'utilisateur n'est pas authentifié, on le redirige vers la page de login
  router.navigate(['/login']);
  return false;
};
