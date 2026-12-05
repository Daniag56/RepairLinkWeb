import { Component, inject, OnInit } from '@angular/core';
import { CitasApi } from './citas-api';
import { CitasHoy } from './citas-hoy/citas-hoy';
import { CochesTaller } from './coches-taller/coches-taller';

@Component({
  imports: [CitasHoy, CochesTaller],
  selector: 'app-panel',
  styleUrl: './panel.css',
  templateUrl: './panel.html',
})
export class Panel implements OnInit {
  private citasApi = inject(CitasApi);
  citasHoy = 0;
  porAceptar = 0;

  ngOnInit(): void {
    this.citasApi.getCitasHoy().subscribe((data) => {
      this.citasHoy = data.length;
    });
    this.citasApi.getSolicitudes().subscribe((data) => {
      this.porAceptar = data.filter((solicitud) => solicitud.estado === 'pendiente').length;
    });
  }
}
