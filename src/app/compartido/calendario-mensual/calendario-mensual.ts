import { Component, output } from '@angular/core';

interface DiaCalendario {
  fecha: Date;
  numero: number;
  esMesActual: boolean;
  estado: 'libre' | 'pocas' | 'completo';
}

@Component({
  imports: [],
  selector: 'app-calendario-mensual',
  styleUrl: './calendario-mensual.css',
  templateUrl: './calendario-mensual.html',
})
export class CalendarioMensual {
  mesActual = new Date();
  dias: DiaCalendario[] = [];
  fechaSeleccionada: Date | null = null;

  // avisa a la agenda del dia elegido
  diaSeleccionado = output<Date>();

  // la semana empieza en lunes
  diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  constructor() {
    this.actualizarCalendario();
  }

  get nombreMes(): string {
    return this.mesActual.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric',
    });
  }

  // pasa al dia 1 del mes anterior
  mesAnterior(): void {
    this.mesActual = new Date(
      this.mesActual.getFullYear(),
      this.mesActual.getMonth() - 1,
      1,
    );
    this.fechaSeleccionada = null;
    this.actualizarCalendario();
  }

  mesSiguiente(): void {
    this.mesActual = new Date(
      this.mesActual.getFullYear(),
      this.mesActual.getMonth() + 1,
      1,
    );
    this.fechaSeleccionada = null;
    this.actualizarCalendario();
  }

  // solo se eligen dias del mes actual
  seleccionarDia(dia: DiaCalendario): void {
    if (!dia.esMesActual) {
      return;
    }

    this.fechaSeleccionada = dia.fecha;
    this.diaSeleccionado.emit(dia.fecha);
  }

  // compara la fecha sin la hora
  esSeleccionado(dia: DiaCalendario): boolean {
    return (
      this.fechaSeleccionada !== null &&
      dia.fecha.getFullYear() === this.fechaSeleccionada.getFullYear() &&
      dia.fecha.getMonth() === this.fechaSeleccionada.getMonth() &&
      dia.fecha.getDate() === this.fechaSeleccionada.getDate()
    );
  }

  private actualizarCalendario(): void {
    const primerDia = new Date(
      this.mesActual.getFullYear(),
      this.mesActual.getMonth(),
      1,
    );

    // dias del mes anterior antes del dia 1, con el lunes como 0
    const desplazamiento = (primerDia.getDay() + 6) % 7;

    const inicio = new Date(
      primerDia.getFullYear(),
      primerDia.getMonth(),
      1 - desplazamiento,
    );

    // 42 casillas, 6 semanas
    this.dias = Array.from({ length: 42 }, (_, indice) => {
      const fecha = new Date(
        inicio.getFullYear(),
        inicio.getMonth(),
        inicio.getDate() + indice,
      );

      return {
        fecha,
        numero: fecha.getDate(),
        esMesActual: fecha.getMonth() === this.mesActual.getMonth(),
        estado: this.obtenerEstado(fecha),
      };
    });
  }

  // estado inventado segun el dia, falta sacarlo de las citas
  private obtenerEstado(fecha: Date): 'libre' | 'pocas' | 'completo' {
    const dia = fecha.getDate();

    if ([3, 8, 14, 21, 27].includes(dia)) {
      return 'completo';
    }

    if ([5, 10, 16, 23, 29].includes(dia)) {
      return 'pocas';
    }

    return 'libre';
  }
}
