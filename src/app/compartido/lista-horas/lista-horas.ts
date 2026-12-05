import { Component, input } from '@angular/core';
import { Cita } from '../../panel/cita';

interface HoraCita {
  hora: string;
  ocupada: boolean;
  cliente?: string;
  motivo?: string;
}

@Component({
  imports: [],
  selector: 'app-lista-horas',
  styleUrl: './lista-horas.css',
  templateUrl: './lista-horas.html',
})
export class ListaHoras {
  fecha = input.required<Date>();
  // citas que le pasa la agenda
  citas = input<Cita[]>([]);

  private horasDelDia = ['09:00', '10:00', '11:00', '12:00', '13:00', '16:00', '17:00', '18:00'];

  // horas del dia marcando las que tienen cita
  get horas(): HoraCita[] {
    return this.horasDelDia.map((hora) => {
      const cita = this.citas().find(
        (cita) =>
          cita.fecha.toDateString() === this.fecha().toDateString() &&
          cita.hora.slice(0, 2) === hora.slice(0, 2),
      );
      if (cita) {
        return { hora, ocupada: true, cliente: cita.cliente, motivo: cita.motivo };
      }
      return { hora, ocupada: false };
    });
  }

  get fechaFormateada(): string {
    return this.fecha().toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
