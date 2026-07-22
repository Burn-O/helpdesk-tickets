import { Component, OnInit, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NivelIncidencia } from '../../data-access/models/ticket.model';
import { TicketsService } from '../../data-access/services/tickets.service';

const COLOR_POR_NIVEL: Record<NivelIncidencia, string> = {
  baja: '#0ca30c',
  media: '#fab219',
  alta: '#ec835a',
  critica: '#d03b3b'
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly ticketsService = inject(TicketsService);
  private readonly router = inject(Router);

  readonly abiertos = this.ticketsService.abiertosCount;
  readonly criticosActivos = this.ticketsService.criticosActivosCount;
  readonly tasaResolucion = this.ticketsService.tasaResolucion;
  readonly sinAsignar = this.ticketsService.sinAsignarCount;

  readonly distribucion = computed(() => {
    const datos = this.ticketsService.distribucionPorNivel();
    const max = Math.max(1, ...datos.map((d) => d.cantidad));
    return datos.map((d) => ({
      ...d,
      color: COLOR_POR_NIVEL[d.nivel],
      porcentajeAncho: Math.round((d.cantidad / max) * 100)
    }));
  });

  ngOnInit() {
    this.ticketsService.cargarTodos();
  }

  irATickets() {
    this.router.navigate(['/tickets']);
  }
}
