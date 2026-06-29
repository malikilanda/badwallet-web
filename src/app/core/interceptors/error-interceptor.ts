import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError(error => {
      let message = 'Une erreur est survenue';
      if (error.status === 400) message = 'Requête invalide';
      if (error.status === 404) message = 'Ressource non trouvée';
      if (error.status === 500) message = error.error?.message || 'Erreur serveur';
      console.error('HTTP Error:', message, error);
      return throwError(() => ({ ...error, userMessage: message }));
    })
  );
};