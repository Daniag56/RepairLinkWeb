import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from './auth';

// mete el token en la cabecera Authorization de cada peticion
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Auth).getToken();
  if (!token) {
    return next(req);
  }
  // clona la peticion con la cabecera nueva
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
