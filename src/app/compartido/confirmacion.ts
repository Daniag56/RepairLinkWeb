import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class Confirmacion {
  // ventana de confirmacion del navegador
  preguntar(mensaje : string): boolean{
    return confirm(mensaje);
  }
}
