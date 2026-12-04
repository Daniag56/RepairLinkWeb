import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PanelMarca } from '../panel-marca/panel-marca';
import { Registro } from '../registro';

@Component({
  imports: [PanelMarca, RouterLink, ReactiveFormsModule],
  selector: 'app-registro-taller',
  styleUrl: './registro-taller.css',
  templateUrl: './registro-taller.html',
})
export class RegistroTaller implements OnInit {
  private registro = inject(Registro);
  private router = inject(Router);
  private builder = inject(FormBuilder);

  serviciosPosibles = ['Mecánica', 'Frenos', 'Neumáticos', 'Aceite', 'ITV', 'Eléctrico', 'Chapa y pintura'];

  tallerForm = this.builder.nonNullable.group({
    nombreTaller: ['', Validators.required],
    cif: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9]{9}$/)]],
    direccionTaller: ['', Validators.required],
    horarioTaller: ['', Validators.required],
    servicios: [[] as string[], Validators.required],
  });

  ngOnInit(): void {
    if (!this.registro.datosAcceso()) {
      this.router.navigate(['/registro']);
    }
  }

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
    if (this.tallerForm.invalid) {
      return;
    }
  }
}
