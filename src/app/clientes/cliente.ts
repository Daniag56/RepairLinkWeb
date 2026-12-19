import type { CocheCliente } from './coche-cliente';

//Los datos que tiene un cliente
export interface Cliente {
  id: number;
  email: string;
  name: string;
  apellido1: string;
  apellido2: string | null;
  telefono: string | null;
  role: string;
  createdAt: string;
}

// Los datos que tiene un cliente junto con sus coches
export interface ClienteFicha extends Cliente {
  coches: CocheCliente[];
}