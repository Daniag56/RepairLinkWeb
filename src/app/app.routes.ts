import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth-guard';

export const routes: Routes = [
  // login, registro y recuperar contrasena solo sin sesion
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.Login),
    canActivate: [guestGuard],
  },
  {
    path: 'registro',
    loadComponent: () =>
      import('./auth/registro-acceso/registro-acceso').then((m) => m.RegistroAcceso),
    canActivate: [guestGuard],
  },
  {
    path: 'registro/taller',
    loadComponent: () =>
      import('./auth/registro-taller/registro-taller').then((m) => m.RegistroTaller),
  },
  {
    path: 'registro/completado',
    loadComponent: () =>
      import('./auth/registro-completado/registro-completado').then((m) => m.RegistroCompletado),
    canActivate: [authGuard],
  },
  {
    path: 'recuperar',
    loadComponent: () =>
      import('./auth/recuperar-contrasena/recuperar-contrasena').then(
        (m) => m.RecuperarContrasena,
      ),
    canActivate: [guestGuard],
  },
  {
    path: 'recuperar/correo',
    loadComponent: () =>
      import('./auth/revisa-correo/revisa-correo').then((m) => m.RevisaCorreo),
    canActivate: [guestGuard],
  },
  {
    path: 'recuperar/nueva',
    loadComponent: () =>
      import('./auth/nueva-contrasena/nueva-contrasena').then((m) => m.NuevaContrasena),
    canActivate: [guestGuard],
  },
  {
    path: 'estilos',
    loadComponent: () => import('./guia-estilos/guia-estilos').then((m) => m.GuiaEstilos),
  },
  {
    // paginas del panel dentro del Shell, solo con sesion
    path: '',
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'panel' },
      {
        path: 'panel',
        loadComponent: () => import('./panel/panel').then((m) => m.Panel),
      },
      {
        path: 'agenda',
        loadComponent: () => import('./agenda/agenda').then((m) => m.Agenda),
      },
      {
        path: 'agenda/solicitudes',
        loadComponent: () =>
          import('./panel/solicitudes/solicitudes').then((m) => m.Solicitudes),
      },
      {
        path: 'coches',
        loadComponent: () => import('./coches/coches').then((m) => m.Coches),
      },
      {
        path: 'coches/aceptar',
        loadComponent: () =>
          import('./panel/aceptar-coche/aceptar-coche').then((m) => m.AceptarCoche),
      },
      {
        path: 'coches/presupuesto',
        loadComponent: () =>
          import('./coches/nuevo-presupuesto/nuevo-presupuesto').then((m) => m.NuevoPresupuesto),
      },
      // detalle de un coche por su id
      {
        path: 'coches/:id',
        loadComponent: () =>
          import('./coches/detalle-reparacion/detalle-reparacion').then(
            (m) => m.DetalleReparacion,
          ),
      },
      {
        path: 'clientes',
        loadComponent: () => import('./clientes/clientes').then((m) => m.Clientes),
      },
      {
        path: 'clientes/ficha',
        loadComponent: () =>
          import('./clientes/ficha-cliente/ficha-cliente').then((m) => m.FichaCliente),
      },
      {
        path: 'mensajes',
        loadComponent: () => import('./mensajes/mensajes').then((m) => m.Mensajes),
      },
      {
        path: 'perfil',
        loadComponent: () => import('./perfil/perfil').then((m) => m.Perfil),
      },
      {
        path: 'ajustes/promociones/nueva',
        loadComponent: () =>
          import('./ajustes/nueva-promocion/nueva-promocion').then((m) => m.NuevaPromocion),
      },
      {
        // pestanas de ajustes como rutas hijas
        path: 'ajustes',
        loadComponent: () => import('./ajustes/ajustes').then((m) => m.Ajustes),
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'horario' },
          {
            path: 'horario',
            loadComponent: () => import('./ajustes/horario/horario').then((m) => m.Horario),
          },
          {
            path: 'festivos',
            loadComponent: () => import('./ajustes/festivos/festivos').then((m) => m.Festivos),
          },
          {
            path: 'vacaciones',
            loadComponent: () =>
              import('./ajustes/vacaciones/vacaciones').then((m) => m.Vacaciones),
          },
          {
            path: 'promociones',
            loadComponent: () =>
              import('./ajustes/promociones/promociones').then((m) => m.Promociones),
          },
        ],
      },
    ],
  },
  // rutas que no existen van al panel
  { path: '**', redirectTo: 'panel' },
];
