import { Component, inject, OnInit } from '@angular/core';
import { SinResultados } from '../../compartido/sin-resultados/sin-resultados';
import { CitasApi } from '../citas-api';
import { Solicitud } from '../solicitud';

@Component({
  imports: [SinResultados],
  selector: 'app-solicitudes',
  styleUrl: './solicitudes.css',
  templateUrl: './solicitudes.html',
})
export class Solicitudes implements OnInit {
  private citasApi = inject(CitasApi);
  solicitudes: Solicitud[] = [];
  // nombres de los dias en el orden de getDay(), que empieza en domingo
  dias = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

  ngOnInit(): void {
    this.citasApi.getSolicitudes().subscribe((data) => {
      this.solicitudes = data;
    });
  }

  get pendientes(): number {
    return this.solicitudes.filter((solicitud) => solicitud.estado === 'pendiente').length;
  }
}
