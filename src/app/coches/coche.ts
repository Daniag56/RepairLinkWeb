export type EstadoServicio =
  | 'PENDIENTE'
  | 'EN_REVISION'
  | 'EN_REPARACION'
  | 'ESPERANDO_REPUESTOS'
  | 'COMPLETADO'
  | 'CANCELADO';

export interface HistorialServicio {
  id: number;
  estado: EstadoServicio;
  descripcion: string;
  fecha: string;
}

export interface Servicio {
  id: number;
  estado: EstadoServicio;
  fechaInicio: string;
  fechaFin: string | null;
  historial: HistorialServicio[];
}

export interface Cita {
  id: number;
  fecha: string;
  hora: string;
  motivo: string;
  estado: string;
  servicio: Servicio | null;
}

export interface Coche {
  id: number;
  marca: string;
  modelo: string;
  matricula: string;
  trabajo: string | null;
  fechaEntrada: string;
  citas: Cita[];
}

export const ESTADOS_SERVICIO: Record<
  EstadoServicio,
  { texto: string; badge: string }
> = {
  PENDIENTE: { texto: 'Pendiente', badge: 'badge-azul' },
  EN_REVISION: { texto: 'En revisión', badge: 'badge-azul' },
  EN_REPARACION: { texto: 'En reparación', badge: 'badge-naranja' },
  ESPERANDO_REPUESTOS: { texto: 'Esperando repuestos', badge: 'badge-naranja' },
  COMPLETADO: { texto: 'Completado', badge: 'badge-verde' },
  CANCELADO: { texto: 'Cancelado', badge: 'badge-naranja' },
};
