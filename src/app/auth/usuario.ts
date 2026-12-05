export interface Usuario {
  id: number;
  email: string;
  name: string;
  role: string;
  createdAt: string;
}

// respuesta de la api en login y register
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

// datos que se mandan a POST /api/talleres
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
