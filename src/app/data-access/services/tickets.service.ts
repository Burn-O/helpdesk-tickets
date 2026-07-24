import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';
import {
  COLUMNAS_TABLERO,
  EstadoTicket,
  NIVELES_INCIDENCIA,
  NivelIncidencia,
  Ticket
} from '../models/ticket.model';

const API_URL = 'http://localhost:3000/tickets';

export interface DistribucionNivel {
  nivel: NivelIncidencia;
  titulo: string;
  cantidad: number;
}

@Injectable({ providedIn: 'root' })
export class TicketsService {
  private readonly http = inject(HttpClient);

  private readonly _tickets = signal<Ticket[]>([]);
  private readonly _cargando = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly tickets = this._tickets.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly error = this._error.asReadonly();

  // --- KPIs ---

  readonly totalTickets = computed(() => this._tickets().length);

  readonly abiertosCount = computed(
    () => this._tickets().filter((t) => t.estado === 'abierto').length
  );

  readonly criticosActivosCount = computed(
    () =>
      this._tickets().filter((t) => t.nivel === 'critica' && t.estado !== 'cerrado').length
  );

  readonly sinAsignarCount = computed(
    () => this._tickets().filter((t) => !t.operadorAsignado && t.estado !== 'cerrado').length
  );

  readonly tasaResolucion = computed(() => {
    const total = this._tickets().length;
    if (total === 0) return 0;
    const resueltos = this._tickets().filter(
      (t) => t.estado === 'resuelto' || t.estado === 'cerrado'
    ).length;
    return Math.round((resueltos / total) * 100);
  });

  readonly distribucionPorNivel = computed<DistribucionNivel[]>(() => {
    const tickets = this._tickets();
    return NIVELES_INCIDENCIA.map((n) => ({
      nivel: n.nivel,
      titulo: n.titulo,
      cantidad: tickets.filter((t) => t.nivel === n.nivel).length
    }));
  });

  cargarTodos(): void {
    this._cargando.set(true);
    this._error.set(null);

    this.http
      .get<Ticket[]>(API_URL)
      .pipe(
        tap((tickets) => this._tickets.set(tickets)),
        catchError((err) => {
          this._error.set('No se pudo conectar con el mock API. ¿Corriste "npm run mock-api"?');
          console.error(err);
          return of([] as Ticket[]);
        })
      )
      .subscribe(() => this._cargando.set(false));
  }

  obtenerPorId(id: string): Ticket | undefined {
    return this._tickets().find((t) => t.id === id);
  }

  obtenerPorIdRemoto(id: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${API_URL}/${id}`);
  }

  crear(
    datos: Omit<Ticket, 'id' | 'estado' | 'fechaCreacion' | 'fechaActualizacion'>
  ): Observable<Ticket> {
    const ahora = new Date().toISOString();
    const nuevo = { ...datos, estado: 'abierto' as EstadoTicket, fechaCreacion: ahora, fechaActualizacion: ahora };

    return this.http
      .post<Ticket>(API_URL, nuevo)
      .pipe(tap((creado) => this._tickets.update((lista) => [...lista, creado])));
  }

  actualizar(id: string, cambios: Partial<Omit<Ticket, 'id'>>): Observable<Ticket> {
    const payload = { ...cambios, fechaActualizacion: new Date().toISOString() };

    return this.http
      .patch<Ticket>(`${API_URL}/${id}`, payload)
      .pipe(
        tap((actualizado) =>
          this._tickets.update((lista) => lista.map((t) => (t.id === id ? actualizado : t)))
        )
      );
  }

  cambiarEstado(id: string, estado: EstadoTicket): void {
    const anterior = this._tickets();
    this._tickets.update((lista) => lista.map((t) => (t.id === id ? { ...t, estado } : t)));

    this.actualizar(id, { estado }).subscribe({
      error: (err) => {
        console.error('No se pudo actualizar el estado, revirtiendo', err);
        this._tickets.set(anterior);
      }
    });
  }
}

export { COLUMNAS_TABLERO };
