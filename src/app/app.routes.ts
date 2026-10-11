import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./features/home/pages/home/home')
        .then((m) => m.Home)
  },

  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/pages/about/about')
        .then((m) => m.About)
  },

  {
    path: 'trainers',
    loadComponent: () =>
      import('./features/trainers/pages/trainers/trainers')
        .then((m) => m.Trainers)
  },

  {
    path: 'facilities',
    loadComponent: () =>
      import('./features/facilities/pages/facilities/facilities')
        .then((m) => m.Facilities)
  },

  {
    path: 'membership-plans',
    loadComponent: () =>
      import('./features/membership/pages/membership-plans/membership-plans')
        .then((m) => m.MembershipPlans)
  },

  {
    path: 'gallery',
    loadComponent: () =>
      import('./features/gallery/pages/gallery/gallery')
        .then((m) => m.Gallery)
  },

  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/pages/contact/contact')
        .then((m) => m.Contact)
  },
  
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then((m) => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/pages/register/register')
        .then((m) => m.Register)
  },
  
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/member/pages/dashboard/dashboard')
        .then((m) => m.Dashboard)
  },
  {
    path: '**',
    redirectTo: ''
  }

];