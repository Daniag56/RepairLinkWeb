import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class AppErrorHandler implements ErrorHandler {
  // saca por consola los errores que no se capturan
  handleError(error: unknown): void {
    console.error('[RepairLink] Error no controlado:', error);
  }
}
