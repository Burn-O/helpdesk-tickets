import { Routes } from '@angular/router';
import { authGuard } from './data-access/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./ui/shell/shell.component').then((m) => m.ShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent)
      },
      {
        path: 'tickets',
        loadComponent: () =>
          import('./pages/tickets-board/tickets-board.component').then(
            (m) => m.TicketsBoardComponent
          )
      },
      {
        path: 'tickets/:id',
        loadComponent: () =>
          import('./pages/ticket-form/ticket-form.component').then((m) => m.TicketFormComponent)
      },
      {
        path: 'inventario',
        loadComponent: () =>
          import('./pages/inventario/inventario.component').then((m) => m.InventarioComponent)
      },
      {
        path: 'inventario/:id',
        loadComponent: () =>
          import('./pages/equipo-form/equipo-form.component').then((m) => m.EquipoFormComponent)
      },
      {
        path: 'operadores',
        data: { titulo: 'Operadores' },
        loadComponent: () =>
          import('./ui/coming-soon/coming-soon.component').then((m) => m.ComingSoonComponent)
      },
      {
        path: 'base-conocimiento',
        data: { titulo: 'Base de conocimiento' },
        loadComponent: () =>
          import('./ui/coming-soon/coming-soon.component').then((m) => m.ComingSoonComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
