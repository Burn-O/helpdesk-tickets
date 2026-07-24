import { Component, OnInit, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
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
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly ticketsService = inject(TicketsService);
  private readonly router = inject(Router);

  readonly total = this.ticketsService.totalTickets;
  readonly abiertos = this.ticketsService.abiertosCount;
  readonly criticosActivos = this.ticketsService.criticosActivosCount;
  readonly tasaResolucion = this.ticketsService.tasaResolucion;
  readonly sinAsignar = this.ticketsService.sinAsignarCount;

  // segmentos acumulados para dibujar la dona con conic-gradient
  readonly distribucion = computed(() => {
    const datos = this.ticketsService.distribucionPorNivel();
    const total = Math.max(1, datos.reduce((acc, d) => acc + d.cantidad, 0));
    let acumulado = 0;

    return datos.map((d) => {
      const pct = (d.cantidad / total) * 100;
      const desde = acumulado;
      acumulado += pct;
      return { ...d, color: COLOR_POR_NIVEL[d.nivel], desde, hasta: acumulado };
    });
  });

  readonly donaSeveridad = computed(() => {
    const segmentos = this.distribucion().filter((d) => d.cantidad > 0);
    if (segmentos.length === 0) return '#e7e9f2';
    const stops = segmentos.map((s) => `${s.color} ${s.desde}% ${s.hasta}%`);
    return `conic-gradient(${stops.join(', ')})`;
  });

  readonly anilloResolucion = computed(() => {
    const pct = this.tasaResolucion();
    return `conic-gradient(#4f46e5 0% ${pct}%, #e7e9f2 ${pct}% 100%)`;
  });

  readonly recientes = computed(() =>
    [...this.ticketsService.tickets()]
      .sort((a, b) => new Date(b.fechaActualizacion).getTime() - new Date(a.fechaActualizacion).getTime())
      .slice(0, 5)
  );

  ngOnInit() {
    this.ticketsService.cargarTodos();
  }

  irATickets() {
    this.router.navigate(['/tickets']);
  }

  abrirTicket(id: string) {
    this.router.navigate(['/tickets', id]);
  }
}
