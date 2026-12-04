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
