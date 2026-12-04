import { Injectable, signal } from '@angular/core';
import { DatosAcceso } from './usuario';

@Injectable({ providedIn: 'root' })
export class Registro {
  datosAcceso = signal<DatosAcceso | null>(null);
}
