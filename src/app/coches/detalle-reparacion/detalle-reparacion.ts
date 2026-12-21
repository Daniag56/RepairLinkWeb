import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SinResultados } from '../../compartido/sin-resultados/sin-resultados';
import { CocheApi } from '../coche-api';
import { Coche, EstadoServicio, ESTADOS_SERVICIO } from '../coche';

@Component({
  imports: [DatePipe, SinResultados, RouterLink, ReactiveFormsModule],
  selector: 'app-detalle-reparacion',
  styleUrl: './detalle-reparacion.css',
  templateUrl: './detalle-reparacion.html',
})
export class DetalleReparacion implements OnInit {
  private route = inject(ActivatedRoute);
  private cocheApi = inject(CocheApi);
  private builder = inject(FormBuilder);

  coche = signal<Coche | undefined>(undefined);
  estadosServicio = ESTADOS_SERVICIO;
  cargando = signal(true);
  guardando = signal(false);
  error = signal(false);

  estadoForm = this.builder.nonNullable.group({
    estado: this.builder.nonNullable.control<EstadoServicio>(
      'PENDIENTE',
      Validators.required
    ),
    descripcion: ['', Validators.required],
  });

  servicioActual = computed(() => this.coche()?.citas[0]?.servicio ?? null);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.cargando.set(true);
      this.cocheApi.getCoche(Number(params['id'])).subscribe({
        next: data => {
          this.coche.set(data);
          this.cargando.set(false);

          const servicio = this.servicioActual();
          if (servicio) {
            this.estadoForm.controls.estado.setValue(servicio.estado);
          }
        },
        error: () => {
          this.error.set(true);
          this.cargando.set(false);
        },
      });
    });
  }

  guardarEstado(): void {
    const servicio = this.servicioActual();

    if (!servicio || this.estadoForm.invalid || this.guardando()) {
      return;
    }

    const { estado, descripcion } = this.estadoForm.getRawValue();

    this.guardando.set(true);
    this.error.set(false);

    this.cocheApi.updateServicioEstado(
      servicio.id,
      estado,
      descripcion
    ).subscribe({
      next: () => {
        this.cocheApi.getCoche(this.coche()!.id).subscribe({
          next: data => {
            this.coche.set(data);
            this.guardando.set(false);
            this.estadoForm.controls.descripcion.setValue('');

            const servicioActualizado = this.servicioActual();
            if (servicioActualizado) {
              this.estadoForm.controls.estado.setValue(
                servicioActualizado.estado
              );
            }
          },
          error: () => {
            this.guardando.set(false);
            this.error.set(true);
          },
        });
      },
      error: () => {
        this.guardando.set(false);
        this.error.set(true);
      },
    });
  }
}
