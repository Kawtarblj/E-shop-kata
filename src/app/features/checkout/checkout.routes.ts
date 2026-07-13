import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const CHECKOUT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/checkout').then(m => m.Checkout),
    canActivate: [authGuard]
  }
];