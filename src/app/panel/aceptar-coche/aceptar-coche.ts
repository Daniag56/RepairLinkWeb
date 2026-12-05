import { Component, inject, OnInit } from '@angular/core';
import { SinResultados } from '../../compartido/sin-resultados/sin-resultados';
import { Cita } from '../cita';
import { CitasApi } from '../citas-api';

@Component({
  imports: [SinResultados],
  selector: 'app-aceptar-coche',
  styleUrl: './aceptar-coche.css',
  templateUrl: './aceptar-coche.html',
})
export class AceptarCoche implements OnInit {
  private citasApi = inject(CitasApi);
  cita: Cita | undefined;

  ngOnInit(): void {
    this.citasApi.getSiguientePendiente().subscribe((data) => {
      this.cita = data;
    });
  }

  // iniciales del cliente (Marta Lopez -> ML)
  get iniciales(): string {
    if (!this.cita) {
      return '';
    }
    return this.cita.cliente
      .split(' ')
      .map((palabra) => palabra[0])
      .join('');
  }
}
