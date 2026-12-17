export type EstadoReparacion =
  | 'EN_REVISION'
  | 'ESPERANDO_PRESUPUESTO'
  | 'PIEZAS_EN_CAMINO'
  | 'EN_REPARACION'
  | 'LISTO';

export interface Coche{
  id: number;
  marca: string;
  modelo: string;
  matricula: string;
  cliente: string;
  trabajo: string;
  estado: EstadoReparacion;
  fechaEntrada: Date;
}

// texto y color de la etiqueta de cada estado
export const ESTADOS_REPARACION: Record<EstadoReparacion, {texto: string;
badge: string}> = {
  EN_REVISION: {texto: 'En revisión', badge: 'badge-azul'},
  ESPERANDO_PRESUPUESTO: {texto: 'Esperando presupuesto', badge: 'badge-naranja'},
  PIEZAS_EN_CAMINO: {texto: 'Piezas en camino', badge: 'badge-naranja'},
  EN_REPARACION: {texto: 'En reparación', badge: 'badge-naranja'},
  LISTO: {texto: 'Listo', badge: 'badge-verde'},

}

