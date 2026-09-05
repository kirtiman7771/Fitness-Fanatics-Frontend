import { Routes } from '@angular/router';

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
    path: '**',
    redirectTo: ''
  }

];