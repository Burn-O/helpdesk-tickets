import { Injectable, computed, signal } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';
import { Equipo } from '../models/equipo.model';
import { LocalCollection } from './local-collection';

// persistencia en el navegador, sembrada desde /db.json — ver LocalCollection
const coleccion = new LocalCollection<Equipo>('helpdesk.equipos', '/db.json', 'equipos');

@Injectable({ providedIn: 'root' })
export class EquiposService {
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

    coleccion
      .getAll()
      .pipe(
        tap((equipos) => this._equipos.set(equipos)),
        catchError((err) => {
          this._error.set('No se pudieron cargar los datos guardados en este navegador.');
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
    return coleccion.getById(id);
  }

  crear(datos: Omit<Equipo, 'id' | 'fechaAlta' | 'fechaActualizacion'>): Observable<Equipo> {
    const ahora = new Date().toISOString();
    const nuevo = { ...datos, fechaAlta: ahora, fechaActualizacion: ahora };

    return coleccion
      .create(nuevo)
      .pipe(tap((creado) => this._equipos.update((lista) => [...lista, creado])));
  }

  actualizar(id: string, cambios: Partial<Omit<Equipo, 'id'>>): Observable<Equipo> {
    const payload = { ...cambios, fechaActualizacion: new Date().toISOString() };

    return coleccion
      .update(id, payload)
      .pipe(
        tap((actualizado) =>
          this._equipos.update((lista) => lista.map((e) => (e.id === id ? actualizado : e)))
        )
      );
  }
}
