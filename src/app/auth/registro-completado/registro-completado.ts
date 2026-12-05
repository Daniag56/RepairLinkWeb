import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../auth';
import { PanelMarca } from '../panel-marca/panel-marca';

@Component({
  imports: [PanelMarca, RouterLink],
  selector: 'app-registro-completado',
  styleUrl: './registro-completado.css',
  templateUrl: './registro-completado.html',
})
export class RegistroCompletado {
  private auth = inject(Auth);

  email = this.auth.getUsuario()?.email ?? '';
}
