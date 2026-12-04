/**
 * Eventos disponibles en el sistema de invitaciones.
 *
 * Para añadir un evento nuevo:
 *  1. Agrega su configuración a EVENTOS.
 *  2. Crea su plantilla en components/plantillas/ y regístrala en
 *     components/plantillas/index.tsx con el mismo `plantilla`.
 *  3. Coloca sus imágenes en public/images/<id-del-evento>/.
 */

export type TipoPlantilla = 'graduacion' | 'baby-shower';

export interface Evento {
  /** Identificador que se guarda en cada invitado (campo `evento` en Firestore). */
  id: string;
  /** Nombre que aparece en el panel. */
  nombre: string;
  /** Descripción corta para la portada y el panel. */
  descripcion: string;
  /** Fecha y hora de inicio del evento (ISO 8601 con zona horaria). */
  fecha: string;
  plantilla: TipoPlantilla;
  /** Color principal usado en el panel para identificar el evento. */
  color: string;
  /** Si es true, el panel pide la hora de llegada de cada invitado. */
  pedirHora: boolean;
  /** Si es true, el apellido del invitado es obligatorio. */
  apellidoObligatorio: boolean;
}

export const EVENTOS: Evento[] = [
  {
    id: 'graduacion-noemi',
    nombre: 'Graduación de Noemí',
    descripcion: 'Promoción 2025 · Sistemas Informáticos',
    fecha: '2025-12-12T14:30:00-04:00',
    plantilla: 'graduacion',
    color: '#c9a961',
    pedirHora: false,
    apellidoObligatorio: true,
  },
  {
    id: 'baby-shower-emma',
    nombre: 'Baby Shower de Emma Sylvana',
    descripcion: 'Av. Dehene y América · Oruro',
    fecha: '2025-03-15T18:00:00-04:00',
    plantilla: 'baby-shower',
    color: '#ff4081',
    pedirHora: true,
    apellidoObligatorio: false,
  },
];

/**
 * Evento al que pertenecen los invitados guardados antes de que existiera
 * el campo `evento` (las invitaciones originales de la graduación).
 */
export const EVENTO_POR_DEFECTO = EVENTOS[0].id;

export function obtenerEvento(id?: string | null): Evento | undefined {
  return EVENTOS.find((e) => e.id === (id || EVENTO_POR_DEFECTO));
}

export interface Invitado {
  id: string;
  nombre: string;
  apellido: string;
  mensaje?: string;
  /** Hora de llegada personalizada (solo en eventos con `pedirHora`). */
  hora?: string;
  /** Id del evento. Si falta, el invitado pertenece a EVENTO_POR_DEFECTO. */
  evento?: string;
  createdAt?: unknown;
}

export function eventoDeInvitado(invitado: Pick<Invitado, 'evento'>): string {
  return invitado.evento || EVENTO_POR_DEFECTO;
}

/** Nombre completo del invitado para mostrar en la invitación. */
export function nombreCompleto(invitado: Pick<Invitado, 'nombre' | 'apellido'>): string {
  return [invitado.nombre, invitado.apellido].filter(Boolean).join(' ').trim();
}
