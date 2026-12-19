import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Coche, EstadoServicio } from './coche';

@Injectable({ providedIn: 'root' })
export class CocheApi {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/coches`;
  private serviciosUrl = `${environment.apiUrl}/servicios`;

  getCoches(): Observable<Coche[]> {
    return this.http.get<Coche[]>(`${this.url}/taller`);
  }

  getCoche(id: number): Observable<Coche | undefined> {
    return this.getCoches().pipe(
      map(coches => coches.find(coche => coche.id === id))
    );
  }

  updateServicioEstado(
    servicioId: number,
    estado: EstadoServicio,
    descripcion: string
  ): Observable<unknown> {
    return this.http.patch(
      `${this.serviciosUrl}/${servicioId}/estado`,
      { estado, descripcion }
    );
  }
}
