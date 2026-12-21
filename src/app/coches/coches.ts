import { Component, inject, OnInit, ChangeDetectorRef  } from '@angular/core';
import { SinResultados } from '../compartido/sin-resultados/sin-resultados';
import { CocheApi } from './coche-api';
import { Coche } from './coche';
import { FilaCoche } from './fila-coche/fila-coche';
import { Router } from '@angular/router';

@Component({
  imports: [SinResultados, FilaCoche],
  selector: 'app-coches',
  styleUrl: './coches.css',
  templateUrl: './coches.html',
})
export class Coches implements OnInit {
  private cocheApi = inject(CocheApi);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  coches: Coche[] = [];
  cargando = true;
  error = false;

ngOnInit(): void {
  this.cocheApi.getCoches().subscribe({
    next: (data) => {
      console.log('RESPUESTA API:', data);
      console.log('NÚMERO DE COCHES:', data.length);

      this.coches = data;
      this.cdr.detectChanges();
      console.log('COCHES ASIGNADOS:', this.coches);

      this.cargando = false;
    },
    error: (err) => {
      console.error('ERROR AL CARGAR COCHES:', err);
      this.error = true;
      this.cargando = false;
    },
  });
}

  get listos(): number {
    return this.coches.filter(coche =>
      coche.citas.some(cita => cita.servicio?.estado === 'COMPLETADO')
    ).length;
  }

  onSeleccionarCoche(coche: Coche): void {
    this.router.navigate(['/coches', coche.id]);
  }
}
