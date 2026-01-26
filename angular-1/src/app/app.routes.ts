import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home'),
  },
  {
    path: 'css-lesson',
    canActivate: [authGuard],
    loadComponent: () => import('./features/css-lesson/css-lesson'),
  },
  {
    path: 'cdk',
    canMatch: [() => false],
    loadComponent: () => import('./features/cdk/cdk'),
  },
  {
    path: 'forms',
    loadComponent: () => import('./features/forms/forms'),
  },
  {
    path: 'patterns-example',
    loadComponent: () => import('./features/patterns-example/patterns-example'),
  },
  {
    path: 'search-controll',
    loadComponent: () => import('./features/search-control/search-control'),
  },
  {
    path: 'rxjs',
    loadComponent: () => import('./features/rxjs/rxjs'),
  },
  {
    path: 'checkbox',
    loadComponent: () => import('./features/checkbox/checkbox'),
  },
  {
    path: 'observables',
    loadComponent: () => import('./features/observables/observables'),
  },
  {
    path: 'structural-directives',
    loadComponent: () => import('./features/structural-directives/structural-directives'),
  },
  {
    path: 'template-outlet',
    loadComponent: () => import('./features/template-outlet/template-outlet'),
  },
];
