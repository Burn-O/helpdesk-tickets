import { Observable, delay, from, map, of, switchMap, throwError } from 'rxjs';

// Reemplaza al mock API (json-server): antes vivía en un proceso aparte
// (`npm run mock-api`) que no existe en un deploy estático como Vercel. Esta
// clase simula la misma semántica —CRUD con latencia de red— pero persiste
// todo en localStorage, sembrado una única vez desde /db.json (que sigue
// viviendo en `public/` con la misma forma que usaba json-server).
//
// Cada visitante arranca con los mismos datos de ejemplo y sus cambios
// quedan solo en su propio navegador.

interface ConId {
  id: string;
}

const LATENCIA_MS = 260;

function generarId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export class LocalCollection<T extends ConId> {
  constructor(
    private readonly storageKey: string,
    private readonly seedUrl: string,
    private readonly seedKey: string
  ) {}

  private leer(): T[] | null {
    const crudo = localStorage.getItem(this.storageKey);
    if (!crudo) return null;
    try {
      return JSON.parse(crudo) as T[];
    } catch {
      return null;
    }
  }

  private escribir(items: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  private asegurarSemilla(): Observable<T[]> {
    const existentes = this.leer();
    if (existentes) return of(existentes);

    return from(
      fetch(this.seedUrl).then((res) => res.json() as Promise<Record<string, T[]>>)
    ).pipe(
      map((data) => {
        const semilla = data[this.seedKey] ?? [];
        this.escribir(semilla);
        return semilla;
      })
    );
  }

  getAll(): Observable<T[]> {
    return this.asegurarSemilla().pipe(delay(LATENCIA_MS));
  }

  getById(id: string): Observable<T> {
    return this.asegurarSemilla().pipe(
      delay(LATENCIA_MS),
      switchMap((items) => {
        const item = items.find((i) => i.id === id);
        return item ? of(item) : throwError(() => new Error(`No se encontró el registro ${id}`));
      })
    );
  }

  create(datos: Omit<T, 'id'>): Observable<T> {
    return this.asegurarSemilla().pipe(
      delay(LATENCIA_MS),
      map((items) => {
        const nuevo = { ...datos, id: generarId() } as T;
        this.escribir([...items, nuevo]);
        return nuevo;
      })
    );
  }

  update(id: string, cambios: Partial<Omit<T, 'id'>>): Observable<T> {
    return this.asegurarSemilla().pipe(
      delay(LATENCIA_MS),
      switchMap((items) => {
        const idx = items.findIndex((i) => i.id === id);
        if (idx === -1) return throwError(() => new Error(`No se encontró el registro ${id}`));

        const actualizado = { ...items[idx], ...cambios } as T;
        const copia = [...items];
        copia[idx] = actualizado;
        this.escribir(copia);
        return of(actualizado);
      })
    );
  }

  remove(id: string): Observable<void> {
    return this.asegurarSemilla().pipe(
      delay(LATENCIA_MS),
      map((items) => {
        this.escribir(items.filter((i) => i.id !== id));
      })
    );
  }
}
