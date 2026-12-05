import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Cita } from './cita';
import { Solicitud } from './solicitud';

// citas y solicitudes de prueba hasta que haya endpoint
@Injectable({
  providedIn: 'root',
})
export class CitasApi {
  // dia de hoy fijo para los datos de prueba
  private hoy = new Date('2026-10-08');

  private citas: Cita[] = [
    { id: 1, fecha: new Date('2026-10-05'), hora: '09:00', cliente: 'Carlos Méndez', vehiculo: 'Peugeot 208', matricula: '1596 MXC', motivo: 'Neumáticos', estado: 'confirmada', clienteNuevo: false },
    { id: 2, fecha: new Date('2026-10-05'), hora: '16:00', cliente: 'Laura Gómez', vehiculo: 'Renault Clio 3', matricula: '4821 KLM', motivo: 'Frenos', estado: 'confirmada', clienteNuevo: false },
    { id: 3, fecha: new Date('2026-10-06'), hora: '10:00', cliente: 'Pedro Gil', vehiculo: 'Opel Corsa', matricula: '6612 LKP', motivo: 'Revisión', estado: 'confirmada', clienteNuevo: false },
    { id: 4, fecha: new Date('2026-10-07'), hora: '11:00', cliente: 'Sofía Navarro', vehiculo: 'Seat Ibiza', matricula: '8842 JHM', motivo: 'Diagnóstico', estado: 'confirmada', clienteNuevo: false },
    { id: 5, fecha: new Date('2026-10-07'), hora: '17:00', cliente: 'Andrés Molina', vehiculo: 'Kia Ceed', matricula: '5521 KTR', motivo: 'Embrague', estado: 'confirmada', clienteNuevo: false },
    { id: 6, fecha: new Date('2026-10-08'), hora: '09:00', cliente: 'Carlos Méndez', vehiculo: 'Peugeot 208', matricula: '1596 MXC', motivo: 'Neumáticos', estado: 'en_taller', clienteNuevo: false },
    { id: 7, fecha: new Date('2026-10-08'), hora: '16:30', cliente: 'Marta López', vehiculo: 'SEAT León', matricula: '7730 HPT', motivo: 'Frenos', estado: 'pendiente', clienteNuevo: true },
    { id: 8, fecha: new Date('2026-10-08'), hora: '18:00', cliente: 'Javier Ortega', vehiculo: 'Ford Focus', matricula: '2245 JTR', motivo: 'Aceite', estado: 'confirmada', clienteNuevo: false },
    { id: 9, fecha: new Date('2026-10-09'), hora: '12:00', cliente: 'Lucía Prieto', vehiculo: 'Citroën C3', matricula: '9034 KBN', motivo: 'ITV', estado: 'confirmada', clienteNuevo: false },
    { id: 10, fecha: new Date('2026-10-10'), hora: '11:00', cliente: 'Ana Ruiz', vehiculo: 'Toyota Yaris', matricula: '4417 LDF', motivo: 'Revisión', estado: 'confirmada', clienteNuevo: false },
  ];

  private solicitudes: Solicitud[] = [
    { id: 1, fecha: new Date('2026-10-08'), hora: '10:30', cliente: 'Laura Gómez', vehiculo: 'Renault Clio 3', matricula: '4821 KLM', motivo: 'Revisión', comentario: 'Chirrían los frenos al parar', estado: 'pendiente', clienteNuevo: false },
    { id: 2, fecha: new Date('2026-10-09'), hora: '09:00', cliente: 'Andrés Molina', vehiculo: 'Kia Ceed', matricula: '5521 KTR', motivo: 'Cambio de aceite', estado: 'pendiente', clienteNuevo: true },
    { id: 3, fecha: new Date('2026-10-12'), hora: '16:30', cliente: 'Sofía Navarro', vehiculo: 'Seat Ibiza', matricula: '8842 JHM', motivo: 'Neumáticos', comentario: 'Pinchazo en la rueda trasera', estado: 'pendiente', clienteNuevo: true },
  ];

  // devuelven los datos como observable con of()
  getCitas(): Observable<Cita[]> {
    return of(this.citas);
  }

  // citas de hoy, las fechas se comparan con getTime()
  getCitasHoy(): Observable<Cita[]> {
    return of(this.citas.filter((cita) => cita.fecha.getTime() === this.hoy.getTime()));
  }

  // primera cita pendiente de hoy, la usa aceptar coche
  getSiguientePendiente(): Observable<Cita | undefined> {
    return of(
      this.citas.find(
        (cita) => cita.fecha.getTime() === this.hoy.getTime() && cita.estado === 'pendiente',
      ),
    );
  }

  getSolicitudes(): Observable<Solicitud[]> {
    return of(this.solicitudes);
  }
}
