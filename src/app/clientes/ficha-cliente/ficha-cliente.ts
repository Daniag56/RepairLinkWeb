import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClientesApi } from '../clientes-api';
import { ClienteFicha } from '../cliente';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-ficha-cliente',
  styleUrl: './ficha-cliente.css',
  templateUrl: './ficha-cliente.html',
})
export class FichaCliente implements OnInit {
  private route = inject(ActivatedRoute);
  private clientesApi = inject(ClientesApi);

  cliente = signal<ClienteFicha | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.error.set('El identificador del cliente no es válido.');
      this.cargando.set(false);
      return;
    }

    this.clientesApi.getClienteById(id).subscribe({
      next: (datos) => {
        this.cliente.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se ha podido cargar el cliente.');
        this.cargando.set(false);
      },
    });
  }
}

