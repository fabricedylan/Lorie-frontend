import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('accessToken');

    let authReq = req;

    // 🚀 AMÉLIORATION : On envoie le token SYSTEMATIQUEMENT s'il existe.
    // Cela évite les erreurs 403 où le backend attend une identité pour valider le contexte.
    if (token) {
      authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Token expiré ou invalide -> On nettoie et on redirige
          localStorage.removeItem('accessToken');
          this.router.navigate(['/login']);
        } else if (error.status === 403) {
          // Accès interdit : l'utilisateur est authentifié mais n'a pas les droits 
          // (ou son compte est 'enabled: false')
          console.error('❌ Accès interdit (403) sur :', req.url);
          // Optionnel : redirection vers une page d'erreur ou simple log
        }
        return throwError(() => error);
      })
    );
  }
}