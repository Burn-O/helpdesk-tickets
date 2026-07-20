export type NivelIncidencia = 'baja' | 'media' | 'alta' | 'critica';
export type EstadoTicket = 'abierto' | 'en-progreso' | 'resuelto' | 'cerrado';

export const CATEGORIAS_TICKET = ['Hardware', 'Software', 'Red', 'Accesos', 'Otro'] as const;
export type CategoriaTicket = (typeof CATEGORIAS_TICKET)[number];

// equipo de soporte (en un caso real vendría de un servicio de RRHH)
export const OPERADORES = [
  'Sofía Medina',
  'Martín Aguilar',
  'Rocío Fernández',
  'Emiliano Castro'
] as const;
export type Operador = (typeof OPERADORES)[number];

export interface Ticket {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: CategoriaTicket;
  nivel: NivelIncidencia;
  estado: EstadoTicket;
  solicitante: string;
  operadorAsignado: Operador | null;
  fechaCreacion: string;
  fechaActualizacion: string;
  notas?: string;
}

export interface ColumnaTablero {
  estado: EstadoTicket;
  titulo: string;
}

export const COLUMNAS_TABLERO: ColumnaTablero[] = [
  { estado: 'abierto', titulo: 'Abierto' },
  { estado: 'en-progreso', titulo: 'En progreso' },
  { estado: 'resuelto', titulo: 'Resuelto' },
  { estado: 'cerrado', titulo: 'Cerrado' }
];

export const NIVELES_INCIDENCIA: { nivel: NivelIncidencia; titulo: string }[] = [
  { nivel: 'baja', titulo: 'Baja' },
  { nivel: 'media', titulo: 'Media' },
  { nivel: 'alta', titulo: 'Alta' },
  { nivel: 'critica', titulo: 'Crítica' }
];
