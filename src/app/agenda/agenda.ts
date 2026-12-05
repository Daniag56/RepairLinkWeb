import { Component, inject, OnInit } from '@angular/core';
import { CalendarioMensual } from '../compartido/calendario-mensual/calendario-mensual';
import { ListaHoras } from '../compartido/lista-horas/lista-horas';
import { Cita, ESTADOS_CITA } from '../panel/cita';
import { CitasApi } from '../panel/citas-api';
import { Solicitud } from '../panel/solicitud';

@Component({
  imports: [CalendarioMensual, ListaHoras],
  selector: 'app-agenda',
  styleUrl: './agenda.css',
  templateUrl: './agenda.html',
})
export class Agenda implements OnInit {
  private citasApi = inject(CitasApi);
  fechaSeleccionada = new Date();
  citas: Cita[] = [];
  solicitudes: Solicitud[] = [];
  estados = ESTADOS_CITA;

  // semana fija de los datos de prueba
  hoy = new Date('2026-10-08');
  dias = [
    new Date('2026-10-05'),
    new Date('2026-10-06'),
    new Date('2026-10-07'),
    new Date('2026-10-08'),
    new Date('2026-10-09'),
    new Date('2026-10-10'),
  ];
  nombresDias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  // horas de la cuadricula, de 14 a 16 cerrado
  horas = ['09:00', '10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'];

  ngOnInit(): void {
    this.citasApi.getCitas().subscribe((data) => {
      this.citas = data;
    });
    this.citasApi.getSolicitudes().subscribe((data) => {
      this.solicitudes = data;
    });
  }

  get pendientes(): number {
    return this.solicitudes.filter((solicitud) => solicitud.estado === 'pendiente').length;
  }

  seleccionarDia(fecha: Date): void {
    this.fechaSeleccionada = fecha;
  }

  // compara solo el dia, sin la hora
  esHoy(dia: Date): boolean {
    return dia.toDateString() === this.hoy.toDateString();
  }

  // cita de esa celda, mira solo la hora en punto (16:30 va en la fila de las 16)
  citaEn(dia: Date, hora: string): Cita | undefined {
    return this.citas.find(
      (cita) =>
        cita.fecha.toDateString() === dia.toDateString() &&
        cita.hora.slice(0, 2) === hora.slice(0, 2),
    );
  }

  // solicitud pendiente de esa celda
  solicitudEn(dia: Date, hora: string): Solicitud | undefined {
    return this.solicitudes.find(
      (solicitud) =>
        solicitud.estado === 'pendiente' &&
        solicitud.fecha.toDateString() === dia.toDateString() &&
        solicitud.hora.slice(0, 2) === hora.slice(0, 2),
    );
  }

  // sabado por la tarde cerrado (getDay() 6 es sabado)
  cerrado(dia: Date, hora: string): boolean {
    return dia.getDay() === 6 && hora >= '16:00';
  }
}
