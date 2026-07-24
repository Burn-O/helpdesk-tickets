import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';
import { Equipo } from '../models/equipo.model';

const API_URL = 'http://localhost:3000/equipos';

@Injectable({ providedIn: 'root' })
export class EquiposService {
  private readonly http = inject(HttpClient);

  private readonly _equipos = signal<Equipo[]>([]);
  private readonly _cargando = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly equipos = this._equipos.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly error = this._error.asReadonly();

  readonly totalEquipos = computed(() => this._equipos().length);
  readonly disponiblesCount = computed(
    () => this._equipos().filter((e) => e.estado === 'disponible').length
  );
  readonly asignadosCount = computed(
    () => this._equipos().filter((e) => e.estado === 'asignado').length
  );
  readonly enReparacionCount = computed(
    () => this._equipos().filter((e) => e.estado === 'en-reparacion').length
  );

  cargarTodos(): void {
    this._cargando.set(true);
    this._error.set(null);

    this.http
      .get<Equipo[]>(API_URL)
      .pipe(
        tap((equipos) => this._equipos.set(equipos)),
        catchError((err) => {
          this._error.set('No se pudo conectar con el mock API. ¿Corriste "npm run dev"?');
          console.error(err);
          return of([] as Equipo[]);
        })
      )
      .subscribe(() => this._cargando.set(false));
  }

  obtenerPorId(id: string): Equipo | undefined {
    return this._equipos().find((e) => e.id === id);
  }

  obtenerPorIdRemoto(id: string): Observable<Equipo> {
    return this.http.get<Equipo>(`${API_URL}/${id}`);
  }

  crear(datos: Omit<Equipo, 'id' | 'fechaAlta' | 'fechaActualizacion'>): Observable<Equipo> {
    const ahora = new Date().toISOString();
    const nuevo = { ...datos, fechaAlta: ahora, fechaActualizacion: ahora };

    return this.http
      .post<Equipo>(API_URL, nuevo)
      .pipe(tap((creado) => this._equipos.update((lista) => [...lista, creado])));
  }

  actualizar(id: string, cambios: Partial<Omit<Equipo, 'id'>>): Observable<Equipo> {
    const payload = { ...cambios, fechaActualizacion: new Date().toISOString() };

    return this.http
      .patch<Equipo>(`${API_URL}/${id}`, payload)
      .pipe(
        tap((actualizado) =>
          this._equipos.update((lista) => lista.map((e) => (e.id === id ? actualizado : e)))
        )
      );
  }
}
