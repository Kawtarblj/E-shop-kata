import { Routes } from '@angular/router';
import { authGuard, redirectLoggedInGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },

  {
    path: 'products',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/products/product.routes').then((m) => m.PRODUCT_ROUTES),
  },

  {
    path: 'cart',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/cart/cart.routes').then((m) => m.CART_ROUTES),
  },

  {
  path: 'checkout',
  loadChildren: () =>
    import('./features/checkout/checkout.routes').then((m) => m.CHECKOUT_ROUTES),
},

  {
    path: 'auth',
    canActivate: [redirectLoggedInGuard],
    loadChildren: () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
 path: 'profile',
 loadComponent: () =>
   import('./features/profile/profile')
   .then(m => m.Profile)
},{
 path: 'profile/edit',
 loadComponent: () =>
   import('./features/profile/edit-profile/edit-profile')
   .then(m => m.EditProfile)
},
{
 path: 'profile/change-password',
 loadComponent: () =>
   import('./features/profile/change-password/change-password')
   .then(m => m.ChangePassword)
},
 {
    path: '**',
    redirectTo: 'auth',
  }
];