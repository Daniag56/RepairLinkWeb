import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { DatosAcceso, Respuesta, Usuario } from './usuario';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Auth {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/auth`;

  // hace login y guarda el token y el usuario en localStorage, solo si el rol es TALLER
  login(email: string, password: string): Observable<Respuesta> {
    return this.http.post<Respuesta>(`${this.url}/login`, {email,password})
    .pipe(
      tap((respuesta) => {
        if (respuesta.user.role === 'TALLER'){
          localStorage.setItem('token',respuesta.token);
          localStorage.setItem('usuario',JSON.stringify(respuesta.user))
        }
      })
    )
  }

  // crea la cuenta con rol TALLER y guarda la sesion igual que login
  register(datos: DatosAcceso): Observable<Respuesta> {
    return this.http.post<Respuesta>(`${this.url}/register`, { ...datos, role: 'TALLER' })
    .pipe(
      tap((respuesta) => {
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('usuario', JSON.stringify(respuesta.user));
      })
    )
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }

  getToken(): string | null{
    return localStorage.getItem('token')
  }

  // usuario guardado en localStorage
  getUsuario(): Usuario | null{
    const datos = localStorage.getItem('usuario');
    return datos ? JSON.parse(datos) : null;
  }

  // mira si hay token guardado
  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }
}
