import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../data-access/services/auth.service';

interface NavItem {
  ruta: string;
  etiqueta: string;
  icono: string;
  disponible: boolean;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss'
})
export class ShellComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly usuario = this.auth.usuario;

  readonly navItems: NavItem[] = [
    { ruta: '/dashboard', etiqueta: 'Dashboard', icono: 'grid', disponible: true },
    { ruta: '/tickets', etiqueta: 'Tickets', icono: 'ticket', disponible: true },
    { ruta: '/inventario', etiqueta: 'Inventario', icono: 'box', disponible: true },
    { ruta: '/operadores', etiqueta: 'Operadores', icono: 'users', disponible: false },
    { ruta: '/base-conocimiento', etiqueta: 'Base de conocimiento', icono: 'book', disponible: false }
  ];

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
