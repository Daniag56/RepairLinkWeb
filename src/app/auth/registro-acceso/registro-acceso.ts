import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PanelMarca } from '../panel-marca/panel-marca';
import { Registro } from '../registro';

// error contrasenasDistintas si las dos claves no coinciden
export const contrasenasIguales: ValidatorFn = (grupo) => {
  const password = grupo.get('password')?.value;
  const repetir = grupo.get('repetir')?.value;
  return password === repetir ? null : { contrasenasDistintas: true };
};

@Component({
  imports: [PanelMarca, RouterLink, ReactiveFormsModule],
  selector: 'app-registro-acceso',
  styleUrl: './registro-acceso.css',
  templateUrl: './registro-acceso.html',
})
export class RegistroAcceso implements OnInit {
  private registro = inject(Registro);
  private router = inject(Router);
  private builder = inject(FormBuilder);

  accesoForm = this.builder.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      apellido1: ['', [Validators.required, Validators.minLength(2)]],
      apellido2: [''],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.minLength(9)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      repetir: ['', Validators.required],
      condiciones: [false, Validators.requiredTrue],
    },
    { validators: contrasenasIguales },
  );

  // al volver del paso 2 rellena el formulario con lo que habia
  ngOnInit(): void {
    const datos = this.registro.datosAcceso();
    if (datos) {
      this.accesoForm.patchValue({ ...datos, repetir: datos.password, condiciones: true });
    }
  }

  continuar(): void {
    if (this.accesoForm.invalid) {
      return;
    }
    const { name, apellido1, apellido2, email, telefono, password } = this.accesoForm.getRawValue();
    this.registro.datosAcceso.set({
      name,
      apellido1,
      // si esta vacio no se manda
      apellido2: apellido2 || undefined,
      email,
      telefono,
      password,
    });
    this.router.navigate(['/registro/taller']);
  }
}
