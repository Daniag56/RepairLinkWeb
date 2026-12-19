import { Component, inject, signal, OnInit } from '@angular/core';
import { Buscador } from '../compartido/buscador/buscador';
import { Paginador } from '../compartido/paginador/paginador';
import { ClientesApi } from './clientes-api';
import { Cliente } from './cliente';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Buscador, Paginador, RouterLink],
  selector: 'app-clientes',
  styleUrl: './clientes.css',
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {

  // Obtenemos el servicio que realiza las peticiones al backend.
  private clientesApi = inject(ClientesApi);

  // signal guarda los clientes y permite que Angular detecte sus cambios.
  clientes = signal<Cliente[]>([]);

  // Indica si todavía estamos esperando la respuesta del servidor.
  cargando = signal(true);

  // Guarda un mensaje si ocurre algún error.
  error = signal('');

  // ngOnInit se ejecuta cuando Angular inicializa el componente.
  ngOnInit(): void {
    this.clientesApi.getClientes().subscribe({
      next: (datos) => {
        this.clientes.set(datos);
        this.cargando.set(false);
      },
      error: (error) => {
        console.error('Error al cargar clientes:', error);
        this.error.set('No se pudieron cargar los clientes.');
        this.cargando.set(false);
      },
    });
  }
}
