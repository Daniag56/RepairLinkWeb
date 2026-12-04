export type EstadoSolicitud = 'pendiente' | 'aceptada' | 'rechazada';

export interface Solicitud {
  id: number;
  fecha: Date;
  hora: string;
  cliente: string;
  vehiculo: string;
  matricula: string;
  motivo: string;
  comentario?: string;
  estado: EstadoSolicitud;
  clienteNuevo: boolean;
}
