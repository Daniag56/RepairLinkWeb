import { Component, inject, OnInit } from '@angular/core';
import { SinResultados } from '../../compartido/sin-resultados/sin-resultados';
import { Tarjeta } from '../../compartido/tarjeta/tarjeta';
import { TarjetaCita } from '../../compartido/tarjeta-cita/tarjeta-cita';
import { Cita, ESTADOS_CITA } from '../cita';
import { CitasApi } from '../citas-api';

@Component({
  imports: [Tarjeta, TarjetaCita, SinResultados],
  selector: 'app-citas-hoy',
  styleUrl: './citas-hoy.css',
  templateUrl: './citas-hoy.html',
})
export class CitasHoy implements OnInit {
  private citasApi = inject(CitasApi);
  citas: Cita[] = [];
  estados = ESTADOS_CITA;

  ngOnInit(): void {
    this.citasApi.getCitasHoy().subscribe((data) => {
      this.citas = data;
    });
  }
}
