import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      const message = error.error?.error || 'Error en el servidor';
      console.error('HTTP Error:', message);
      return throwError(() => new Error(message));
    }),
  );
};
