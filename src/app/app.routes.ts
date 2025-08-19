import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
        {
            path: '',
            redirectTo: 'tournois',
            pathMatch: 'full'
        },
        {
            path:'login',
            loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
        },
         {
        path: 'tournois',
        loadComponent: () => import('./features/tournois/tournoi-list/tournoi-list.component').then(m => m.TournoiListComponent),
        canActivate: [authGuard]
      },
      {
        path: 'tournois/:id',
        loadComponent: () => import('./features/tournois/tournoi-details/tournoi-details.component').then(m => m.TournoiDetailsComponent),
        canActivate: [authGuard]
      },
      {
        path: 'nouveau',
        loadComponent: () => import('./features/tournois/tournoi-creation/tournoi-creation.component').then(m => m.TournoiCreationComponent),
        canActivate: [authGuard]
      },
      {
        path: 'membres',
        loadComponent: () => import('./features/utilisateur/membre/membre.component').then(m => m.MembreListComponent),
        canActivate: [authGuard]
      },
      {
        path: 'membre-profil',
        loadComponent: () => import('./features/utilisateur/profil-membre/profil-membre.component').then(m => m.ProfilMembreComponent),
        canActivate: [authGuard]
      },
      {
        path: 'creation-membre',
        loadComponent: () => import('./features/utilisateur/creation-membre/creation-membre.component').then(m => m.CreationMembreComponent),
        canActivate: [authGuard]
      },
    ]}];
