import { Injectable,inject } from '@angular/core';
import { HttpInterceptor,HttpRequest,HttpHandler,HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
// on stocke le token dans le localStorage pour l'utiliser dans les requêtes HTTP

export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Récupérer le token depuis le localStorage

    const token = localStorage.getItem('token');

    if (token) {

      const authReq = req.clone({
       setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(authReq);
    } 

      return next.handle(req);
    
  }
}

