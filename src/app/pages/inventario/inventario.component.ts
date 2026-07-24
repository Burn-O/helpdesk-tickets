import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ESTADOS_EQUIPO, Equipo, EstadoEquipo } from '../../data-access/models/equipo.model';
import { EquiposService } from '../../data-access/services/equipos.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [],
  templateUrl: './inventario.component.html',
  styleUrl: './inventario.component.scss'
})
export class InventarioComponent implements OnInit {
  private readonly equiposService = inject(EquiposService);
  private readonly router = inject(Router);

  readonly cargando = this.equiposService.cargando;
  readonly error = this.equiposService.error;

  readonly total = this.equiposService.totalEquipos;
  readonly disponibles = this.equiposService.disponiblesCount;
  readonly asignados = this.equiposService.asignadosCount;
  readonly enReparacion = this.equiposService.enReparacionCount;

  readonly estados = ESTADOS_EQUIPO;
  readonly filtro = signal<EstadoEquipo | 'todos'>('todos');

  readonly equiposFiltrados = computed<Equipo[]>(() => {
    const filtro = this.filtro();
    const equipos = this.equiposService.equipos();
    const filtrados = filtro === 'todos' ? equipos : equipos.filter((e) => e.estado === filtro);
    return [...filtrados].sort((a, b) => a.tipo.localeCompare(b.tipo));
  });

  ngOnInit() {
    this.equiposService.cargarTodos();
  }

  cambiarFiltro(estado: EstadoEquipo | 'todos') {
    this.filtro.set(estado);
  }

  nuevoEquipo() {
    this.router.navigate(['/inventario', 'nuevo']);
  }

  abrirEquipo(id: string) {
    this.router.navigate(['/inventario', id]);
  }
}
