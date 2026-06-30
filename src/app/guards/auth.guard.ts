import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { DataService } from '../services/data.service';

export const authGuard: CanActivateFn = (route, state) => {
  const dataService = inject(DataService);
  const router = inject(Router);

  const sesion = dataService.obtenerSesion();

  if (sesion && sesion.logueado) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};