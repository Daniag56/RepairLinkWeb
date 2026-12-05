export interface Usuario {
  id: number;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

export interface Respuesta{
  user: Usuario;
  token: string;
}

export interface DatosAcceso {
  name: string;
  apellido1: string;
  apellido2?: string;
  email: string;
  telefono: string;
  password: string;
}

export interface DatosTaller {
  nombreTaller: string;
  cif: string;
  tipoTaller: string;
  direccionTaller: string;
  horarioTaller: string;
}

export interface Taller extends DatosTaller {
  id: number;
  puntosTaller: number;
  userId: number;
}
