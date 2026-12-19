import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cliente, ClienteFicha } from './cliente';

// @Injectable: indica que esta clase puede funcionar como servicio de Angular.
// - providedIn: 'root': Angular ofrece este servicio desde la aplicación y puede reutilizarlo.
@Injectable({ providedIn: 'root', })

export class ClientesApi {
    //- HttpClient: permite enviar peticiones HTTP al backend.
    // - inject(HttpClient): obtiene el cliente HTTP que Angular ya tiene configurado.
  private http = inject(HttpClient);
// Esta es la url base de la API para los clientes, que se obtiene del archivo de entorno.
  private url = `${environment.apiUrl}/users`;

  //- Observable<Cliente[]>: indica que recibiremos una respuesta asíncrona con una lista de clientes.
  getClientes(): Observable<Cliente[]> {
    // - getClientes(): realiza una petición GET a /api/users/clientes.
    return this.http.get<Cliente[]>(`${this.url}/clientes`);
  }

  // Esta función obtiene los detalles de un cliente específico por su ID.
  getClienteById(id: number): Observable<ClienteFicha> {
  return this.http.get<ClienteFicha>(`${this.url}/clientes/${id}`);
}
}
