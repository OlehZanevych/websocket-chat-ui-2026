import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { AuthStorageService } from '../services/auth-storage.service';
import { Router } from '@angular/router';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const authStorage = inject(AuthStorageService);
  const router = inject(Router);

  const token = authStorage.getToken();
  const authReq = token ? req.clone({ setHeaders: { 'Authorization': `Bearer ${token}` } }) : req;

  return next(authReq).pipe(
    tap(event => {
      if (event instanceof HttpResponse) {
        const authHeader = event.headers.get('Authorization');
        if (authHeader) {
          authStorage.setToken(authHeader);
        }
      }
    }),
    catchError(err => {
      if (err.status === 401) {
        authStorage.clear();
        router.navigate(['/sign-in']);
      }
      return throwError(() => err);
    })
  );
};
