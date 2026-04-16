import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from './auth'; // ton service auth.ts

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    // 1. Vérifier d'abord si l'utilisateur est connecté
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    // 2. Récupérer le chemin de la route demandée
    // On vérifie si "admin" fait partie de l'URL demandée
    const isTargetingAdmin = route.pathFromRoot.some(r => r.routeConfig?.path === 'admin');

    if (isTargetingAdmin) {
      // 3. Vérifier si l'utilisateur a les droits d'administration
      if (this.authService.isAdmin()) {
        return true; // C'est un admin, il peut passer
      } else {
        // C'est un utilisateur classique qui tente de forcer l'URL /admin
        alert("Accès refusé : Espace réservé à l'administration.");
        this.router.navigate(['/dashboard']); // On le renvoie sur son dashboard client
        return false;
      }
    }

    // Si ce n'est pas une route admin et qu'il est connecté, on laisse passer
    return true;
  }
}