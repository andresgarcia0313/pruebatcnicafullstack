import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'breeds', pathMatch: 'full' },
  {
    path: 'breeds',
    loadComponent: () =>
      import('./features/breeds/pages/breed-explorer/breed-explorer.component')
        .then((m) => m.BreedExplorerComponent),
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/breeds/pages/breed-search/breed-search.component')
        .then((m) => m.BreedSearchComponent),
  },
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/pages/login/login.component')
        .then((m) => m.LoginComponent),
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./features/auth/pages/register/register.component')
        .then((m) => m.RegisterComponent),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/pages/user-profile/user-profile.component')
        .then((m) => m.UserProfileComponent),
  },
  { path: '**', redirectTo: 'breeds' },
];
