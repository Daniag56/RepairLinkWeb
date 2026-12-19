import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { Auth } from '../auth';
import { PanelMarca } from '../panel-marca/panel-marca';
import { Registro } from '../registro';

@Component({
  imports: [PanelMarca, RouterLink, ReactiveFormsModule],
  selector: 'app-registro-taller',
  styleUrl: './registro-taller.css',
  templateUrl: './registro-taller.html',
})
export class RegistroTaller implements OnInit {
  private auth = inject(Auth);
  private registro = inject(Registro);
  private router = inject(Router);
  private builder = inject(FormBuilder);

  enviando = signal(false);
  error = signal('');

  serviciosPosibles = ['Mecánica', 'Frenos', 'Neumáticos', 'Aceite', 'ITV', 'Eléctrico', 'Chapa y pintura'];

  tallerForm = this.builder.nonNullable.group({
    nombreTaller: ['', Validators.required],
    cif: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9]{9}$/)]],
    direccionTaller: ['', Validators.required],
    horarioTaller: ['', Validators.required],
    // servicios elegidos, al menos uno
    servicios: [[] as string[], Validators.required],
  });

  // sin datos del paso 1 vuelve al paso 1
  ngOnInit(): void {
    if (!this.registro.datosAcceso()) {
      this.router.navigate(['/registro']);
    }
  }

  // marca o desmarca un servicio
  cambiarServicio(servicio: string): void {
    const servicios = this.tallerForm.controls.servicios;
    if (servicios.value.includes(servicio)) {
      servicios.setValue(servicios.value.filter((s) => s !== servicio));
    } else {
      servicios.setValue([...servicios.value, servicio]);
    }
    servicios.markAsTouched();
  }

  crear(): void {
    const acceso = this.registro.datosAcceso();
    if (this.tallerForm.invalid || !acceso) {
      return;
    }
    this.enviando.set(true);
    this.error.set('');

    const { nombreTaller, cif, direccionTaller, horarioTaller, servicios } = this.tallerForm.getRawValue();
    const taller = {
      nombreTaller,
      cif: cif.toUpperCase(),
      // los servicios se mandan en un texto
      tipoTaller: servicios.join(', '),
      direccionTaller,
      horarioTaller,
    };

    // si la cuenta ya se creo antes solo crea el taller
    const cuentaCreada = this.auth.getUsuario()?.email === acceso.email;
    const peticion = cuentaCreada
      ? this.registro.crearTaller(taller)
      // crea la cuenta y despues el taller
      : this.auth.register(acceso).pipe(switchMap(() => this.registro.crearTaller(taller)));

    peticion.subscribe({
      next: () => {
        this.registro.datosAcceso.set(null);
        this.router.navigate(['/registro/completado']);
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        // con cuenta creada el 409 es por el cif
        const yaHayCuenta = this.auth.getUsuario()?.email === acceso.email;
        if (err.status === HttpStatusCode.Conflict && yaHayCuenta) {
          this.error.set('Ya hay un taller registrado con ese CIF.');
        } else if (err.status === HttpStatusCode.Conflict) {
          this.error.set('Ese correo ya está registrado. Vuelve atrás y usa otro.');
        } else if (err.status === HttpStatusCode.BadRequest) {
          this.error.set('Faltan datos o alguno no es válido. Revisa los dos pasos.');
        } else {
          this.error.set('No se ha podido conectar con el servidor. Espera un minuto y prueba otra vez.');
        }
      },
    });
  }
}
