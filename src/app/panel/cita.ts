export type EstadoCita = 'confirmada' | 'pendiente' | 'en_taller';

export interface Cita {
  id: number;
  fecha: Date;
  hora: string;
  cliente: string;
  vehiculo: string;
  matricula: string;
  motivo: string;
  estado: EstadoCita;
  clienteNuevo: boolean;
}

// texto y clase de la celda de cada estado de cita
export const ESTADOS_CITA: Record<EstadoCita, { texto: string; celda: string }> = {
  confirmada: { texto: 'Por llegar', celda: 'cita-confirmada' },
  pendiente: { texto: 'Pendiente', celda: 'cita-pendiente' },
  en_taller: { texto: 'En taller', celda: 'cita-en-taller' },
};
