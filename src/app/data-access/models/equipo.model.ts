export const TIPOS_EQUIPO = ['Notebook', 'Monitor', 'Teléfono', 'Impresora', 'Tablet', 'Otro'] as const;
export type TipoEquipo = (typeof TIPOS_EQUIPO)[number];

export type EstadoEquipo = 'disponible' | 'asignado' | 'en-reparacion' | 'de-baja';

export const ESTADOS_EQUIPO: { estado: EstadoEquipo; titulo: string }[] = [
  { estado: 'disponible', titulo: 'Disponible' },
  { estado: 'asignado', titulo: 'Asignado' },
  { estado: 'en-reparacion', titulo: 'En reparación' },
  { estado: 'de-baja', titulo: 'De baja' }
];

export interface Equipo {
  id: string;
  tipo: TipoEquipo;
  marca: string;
  modelo: string;
  numeroSerie: string;
  estado: EstadoEquipo;
  asignadoA: string | null;
  ubicacion: string;
  fechaAlta: string;
  fechaActualizacion: string;
  notas?: string;
}
