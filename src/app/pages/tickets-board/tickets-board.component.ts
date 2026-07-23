import { Component, OnInit, computed, inject } from '@angular/core';
import { CdkDragDrop, DragDropModule, transferArrayItem } from '@angular/cdk/drag-drop';
import { Router } from '@angular/router';
import { COLUMNAS_TABLERO, EstadoTicket, Ticket } from '../../data-access/models/ticket.model';
import { TicketsService } from '../../data-access/services/tickets.service';

interface Columna {
  estado: EstadoTicket;
  titulo: string;
  tickets: Ticket[];
}

@Component({
  selector: 'app-tickets-board',
  standalone: true,
  imports: [DragDropModule],
  templateUrl: './tickets-board.component.html',
  styleUrl: './tickets-board.component.scss'
})
export class TicketsBoardComponent implements OnInit {
  private readonly ticketsService = inject(TicketsService);
  private readonly router = inject(Router);

  cargando = this.ticketsService.cargando;
  error = this.ticketsService.error;

  columnas = computed<Columna[]>(() => {
    const tickets = this.ticketsService.tickets();
    return COLUMNAS_TABLERO.map((c) => ({
      ...c,
      tickets: tickets.filter((t) => t.estado === c.estado)
    }));
  });

  connectedListsIds = COLUMNAS_TABLERO.map((c) => c.estado);

  ngOnInit() {
    this.ticketsService.cargarTodos();
  }

  onDrop(event: CdkDragDrop<Ticket[]>, estadoDestino: EstadoTicket) {
    if (event.previousContainer === event.container) return;

    const ticket = event.previousContainer.data[event.previousIndex];
    transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    this.ticketsService.cambiarEstado(ticket.id, estadoDestino);
  }

  abrirDetalle(id: string) {
    this.router.navigate(['/tickets', id]);
  }

  nuevoTicket() {
    this.router.navigate(['/tickets/nuevo']);
  }

  reintentar() {
    this.ticketsService.cargarTodos();
  }

  // iniciales del operador para el avatar circular de la tarjeta
  iniciales(nombre: string | null): string {
    if (!nombre) return '?';
    return nombre
      .split(' ')
      .map((p) => p.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}
