import { Component, computed, inject, OnInit, signal } from '@angular/core';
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

  coches = signal<Coche[]>([]);
  cargando = signal(true);
  error = signal(false);

  listos = computed(() =>
    this.coches().filter(coche =>
      coche.citas.some(cita => cita.servicio?.estado === 'COMPLETADO')
    ).length
  );

  ngOnInit(): void {
    this.cocheApi.getCoches().subscribe({
      next: data => {
        this.coches.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }

  onSeleccionarCoche(coche: Coche): void {
    this.router.navigate(['/coches', coche.id]);
  }
}
