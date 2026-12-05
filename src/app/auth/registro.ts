import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DatosAcceso, DatosTaller, Taller } from './usuario';

@Injectable({ providedIn: 'root' })
export class Registro {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/talleres`;

  // datos del paso 1 guardados hasta acabar el paso 2
  datosAcceso = signal<DatosAcceso | null>(null);

  // crea el taller del usuario con sesion
  crearTaller(datos: DatosTaller): Observable<Taller> {
    return this.http.post<Taller>(this.url, datos);
  }
}
