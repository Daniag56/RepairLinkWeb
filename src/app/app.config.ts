import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { AppErrorHandler } from './app-error-handler';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // registra el interceptor del token
    provideHttpClient(withInterceptors([authInterceptor])),
    // usa nuestro manejador de errores
    { provide: ErrorHandler, useClass: AppErrorHandler },
  ],
};
