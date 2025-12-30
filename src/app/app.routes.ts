import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'citas',
    loadComponent: () =>
      import('./gestion-citas/gestion-citas.page').then(m => m.GestionCitasPage),
  },
  {
    path: 'config',
    loadComponent: () =>
      import('./configuraciones/configuraciones.page').then(m => m.ConfiguracionesPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];